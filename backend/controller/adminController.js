const { validationResult } = require('express-validator');
const adminModel = require('../models/AdminModel');
const sendEmail = require('../utils/sendEmail');

module.exports.registerAdmin = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { fullName, email, password, PhoneNumber, role } = req.body;

        const existingAdmin = await adminModel.findOne({ email });
        if (existingAdmin) {
            return res.status(409).json({ message: 'Admin already exists with this email' });
        }

        const hashedPassword = await adminModel.hashPassword(password);

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

        const admin = await adminModel.create({
            fullName: {
                firstname: fullName.firstname,
                lastname: fullName.lastname,
            },
            email,
            password: hashedPassword,
            PhoneNumber,
            role: role || 'admin',
            otp,
            otpExpiry,
            isVerified: false,
        });

        const message = `
      Welcome to JKStore Admin Panel, ${fullName.firstname}!
      Your OTP for admin registration is: ${otp}
      This OTP is valid for 10 minutes.
    `;

        await sendEmail(email, 'JKStore Admin - Your OTP for Registration', message);

        const token = admin.generateAuthToken();
        const adminResponse = admin.toObject();
        delete adminResponse.password;
        delete adminResponse.otp;
        delete adminResponse.otpExpiry;

        return res.status(201).json({
            message: 'Admin registered successfully. Please verify your OTP.',
            token,
            admin: adminResponse,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message || 'Server error' });
    }
};

module.exports.loginAdmin = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        const admin = await adminModel.findOne({ email }).select('+password +isVerified');
        if (!admin) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        if (!admin.isActive) {
            return res.status(403).json({ message: 'Admin account is deactivated' });
        }

        const isMatch = await admin.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        if (!admin.isVerified) {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

            admin.otp = otp;
            admin.otpExpiry = otpExpiry;
            await admin.save();

            const message = `
        Welcome back to JKStore Admin Panel, ${admin.fullName?.firstname || 'Admin'}!
        Your new OTP for account verification is: ${otp}
        This OTP is valid for 10 minutes.`;

            await sendEmail(email, 'JKStore Admin - Verify Your Account (OTP)', message);

            return res.status(403).json({
                message: 'Account not verified. A new OTP has been sent to your email.',
                needsVerification: true,
            });
        }

        const token = admin.generateAuthToken();
        const adminResponse = admin.toObject();
        delete adminResponse.password;
        delete adminResponse.otp;
        delete adminResponse.otpExpiry;

        return res.status(200).json({ token, admin: adminResponse });
    } catch (error) {
        return res.status(500).json({ message: error.message || 'Server error' });
    }
};

module.exports.verifyAdminOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({ message: 'Email and OTP are required' });
        }

        const admin = await adminModel.findOne({ email }).select('+otp +otpExpiry');
        if (!admin) {
            return res.status(404).json({ message: 'Admin not found' });
        }

        if (admin.isVerified) {
            return res.status(400).json({ message: 'Admin is already verified' });
        }

        if (!admin.otp || admin.otp !== otp.toString()) {
            return res.status(400).json({ message: 'Invalid OTP' });
        }

        if (!admin.otpExpiry || admin.otpExpiry < new Date()) {
            return res.status(400).json({ message: 'OTP has expired' });
        }

        admin.isVerified = true;
        admin.otp = undefined;
        admin.otpExpiry = undefined;
        await admin.save();

        return res.status(200).json({ message: 'Admin email verified successfully' });
    } catch (error) {
        return res.status(500).json({ message: error.message || 'Server error' });
    }
};

module.exports.getAdminProfile = async (req, res) => {
    try {
        const adminId = req.admin?._id || req.user?._id;

        if (!adminId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const admin = await adminModel.findById(adminId);
        if (!admin) {
            return res.status(404).json({ message: 'Admin not found' });
        }

        return res.status(200).json({ admin });
    } catch (error) {
        return res.status(500).json({ message: error.message || 'Server error' });
    }
};
