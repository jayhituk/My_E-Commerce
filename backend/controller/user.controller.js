const { validationResult } = require('express-validator')
const userModel = require('../models/userModel')
const sendEmail = require('../utils/sendEmail')

module.exports.registerUser = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const { fullName, email, password, PhoneNumber } = req.body

    const existingUser = await userModel.findOne({ email })
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists with this email' })
    }

    const hashedPassword = await userModel.hashPassword(password)

    // Generate 6-digit OTP and set 10-minute expiry
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000)

    const user = await userModel.create({
      fullName: {
        firstname: fullName.firstname,
        lastname: fullName.lastname,
      },
      email,
      password: hashedPassword,
      PhoneNumber: PhoneNumber,
      otp,
      otpExpiry,
      isVerified: false,
    })

    const message = `
      Welcome to JKStore, ${fullName.firstname}! Thank you for registering with us.
      Your OTP for JKStore registration is: ${otp}
      This OTP is valid for 10 minutes.
    `

    await sendEmail(email, 'Welcome to JKStore - Your OTP for Registration', message)

    const token = user.generateAuthToken()
    const userResponse = user.toObject()
    delete userResponse.password
    delete userResponse.otp
    delete userResponse.otpExpiry

    return res.status(201).json({
      message: 'User registered successfully. Please verify your OTP.',
      token,
      user: userResponse,
    })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Server error' })
  }
}


module.exports.loginUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select('+password +isVerified');
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check password first before sending a new OTP
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // If not verified, generate, save, and send a fresh OTP
    if (!user.isVerified) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

      user.otp = otp;
      user.otpExpiry = otpExpiry;
      await user.save();

      const message = `
        Welcome back to JKStore, ${user.fullName?.firstname || 'User'}!
        Your new OTP for account verification is: ${otp}
        This OTP is valid for 10 minutes.
      `;

      await sendEmail(email, 'JKStore - Verify Your Account (OTP)', message);

      return res.status(403).json({
        message: 'Account not verified. A new OTP has been sent to your email.',
        needsVerification: true,
      });
    }

    const token = user.generateAuthToken();
    const userResponse = user.toObject();
    delete userResponse.password;
    delete userResponse.otp;
    delete userResponse.otpExpiry;

    return res.status(200).json({ token, user: userResponse });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};


module.exports.verifyOtp = async (req, res) => {
  try {
    const { email, phone, otp } = req.body;

    if ((!email && !phone) || !otp) {
      return res.status(400).json({ message: 'Email/phone and OTP are required' });
    }

    const query = email ? { email } : { PhoneNumber: phone };
    const user = await userModel.findOne(query).select('+otp +otpExpiry');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!user.otp || user.otp !== otp.toString()) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    if (!user.otpExpiry || user.otpExpiry < new Date()) {
      return res.status(400).json({ message: 'OTP has expired' });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    const token = user.generateAuthToken();
    const userResponse = user.toObject();
    delete userResponse.password;
    delete userResponse.otp;
    delete userResponse.otpExpiry;

    return res.status(200).json({
      message: 'Verified successfully',
      token,
      user: userResponse,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};

module.exports.sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone || phone.length < 10) {
      return res.status(400).json({ message: 'Valid WhatsApp number is required' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    let user = await userModel.findOne({ PhoneNumber: phone });
    if (!user) {
      user = await userModel.create({
        PhoneNumber: phone,
        otp,
        otpExpiry,
        isVerified: false,
      });
    } else {
      user.otp = otp;
      user.otpExpiry = otpExpiry;
      await user.save();
    }

    // Testing ke liye backend console me OTP dikhega
    console.log(`WhatsApp OTP for ${phone}: ${otp}`);

    return res.status(200).json({ message: 'OTP sent successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};

module.exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'No account found with this email' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendEmail(
      email,
      'JKStore - Password Reset OTP',
      `Your password reset OTP is: ${otp}\nThis OTP is valid for 10 minutes.`
    );

    return res.status(200).json({ message: 'Reset OTP sent to your email' });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};

module.exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
      return res.status(400).json({ message: 'Email, OTP and new password are required' });
    }

    const user = await userModel.findOne({ email }).select('+otp +otpExpiry +password');
    if (!user) {
      return res.status(404).json({ message: 'No account found with this email' });
    }

    if (
      !user.otp ||
      user.otp !== otp.toString().trim() ||
      !user.otpExpiry ||
      user.otpExpiry < new Date()
    ) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    const hashedPassword = await userModel.hashPassword(newPassword);
    user.password = hashedPassword;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    return res.status(200).json({ message: 'Password reset successful! Ab login karein.' });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};


module.exports.getProfile = async (req, res) => {
  try {
    // Assuming your auth middleware attaches the decoded user or user ID to req.user
    const userId = req.user?._id || req.user

    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    const user = await userModel.findById(userId)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    return res.status(200).json({ user })
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Server error' })
  }
}

