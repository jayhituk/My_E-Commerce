const userModel = require("../models/userModel");

const escapeRegex = (str = "") =>
  str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const sanitizeAccount = (doc) => {
  const obj = doc.toObject ? doc.toObject() : { ...doc };
  delete obj.password;
  delete obj.otp;
  delete obj.otpExpiry;
  delete obj.resetPasswordToken;
  return obj;
};

const createAccountHandlers = (Model, label, role) => {
  const roleFilter = role ? { role } : {};

  return {
    getAll: async (req, res) => {
      try {
        const search = (req.query.search || "").trim();
        const filter = { ...roleFilter };
        if (search) {
          const regex = new RegExp(escapeRegex(search), "i");
          filter.$or = [
            { "fullName.firstname": regex },
            { "fullName.lastname": regex },
            { email: regex },
          ];
        }

        const list = await Model.find(filter)
          .select("-password -otp -otpExpiry -resetPasswordToken")
          .sort({ createdAt: -1 });

        return res.status(200).json({ success: true, count: list.length, data: list });
      } catch (err) {
        return res.status(500).json({ success: false, message: err.message || `Failed to fetch ${label}s.` });
      }
    },

    getById: async (req, res) => {
      try {
        const doc = await Model.findOne({ _id: req.params.id, ...roleFilter }).select(
          "-password -otp -otpExpiry -resetPasswordToken"
        );
        if (!doc) {
          return res.status(404).json({ success: false, message: `${label} not found.` });
        }
        return res.status(200).json({ success: true, data: doc });
      } catch (err) {
        return res.status(500).json({ success: false, message: err.message || `Failed to fetch ${label}.` });
      }
    },

    update: async (req, res) => {
      try {
        const { firstname, lastname, email, PhoneNumber } = req.body;
        const doc = await Model.findOne({ _id: req.params.id, ...roleFilter });
        if (!doc) {
          return res.status(404).json({ success: false, message: `${label} not found.` });
        }

        if (email && email.trim().toLowerCase() !== doc.email?.toLowerCase()) {
          const normalizedEmail = email.trim().toLowerCase();
          const existing = await Model.findOne({ email: normalizedEmail });
          if (existing) {
            return res.status(400).json({
              success: false,
              message: "Email is already in use by another account.",
            });
          }
          doc.email = normalizedEmail;
        }

        if (firstname !== undefined || lastname !== undefined) {
          doc.fullName = {
            firstname: firstname !== undefined ? firstname.trim() : doc.fullName?.firstname || "",
            lastname: lastname !== undefined ? lastname.trim() : doc.fullName?.lastname || "",
          };
        }

        if (PhoneNumber !== undefined) {
          doc.PhoneNumber = PhoneNumber.trim();
        }

        await doc.save({ validateModifiedOnly: true });

        return res.status(200).json({
          success: true,
          message: `${label} updated successfully.`,
          data: sanitizeAccount(doc),
        });
      } catch (err) {
        return res.status(400).json({ success: false, message: err.message || `Failed to update ${label}.` });
      }
    },

    toggleBlock: async (req, res) => {
      try {
        const doc = await Model.findOne({ _id: req.params.id, ...roleFilter });
        if (!doc) {
          return res.status(404).json({ success: false, message: `${label} not found.` });
        }
        doc.isBlocked = !doc.isBlocked;
        await doc.save({ validateModifiedOnly: true });

        return res.status(200).json({
          success: true,
          message: doc.isBlocked ? `${label} blocked successfully.` : `${label} unblocked successfully.`,
          data: { _id: doc._id, isBlocked: doc.isBlocked },
        });
      } catch (err) {
        return res.status(400).json({ success: false, message: err.message || "Failed to update block status." });
      }
    },

    remove: async (req, res) => {
      try {
        const deleted = await Model.findOneAndDelete({ _id: req.params.id, ...roleFilter });
        if (!deleted) {
          return res.status(404).json({ success: false, message: `${label} not found.` });
        }
        return res.status(200).json({ success: true, message: `${label} deleted successfully.` });
      } catch (err) {
        return res.status(400).json({ success: false, message: err.message || `Failed to delete ${label}.` });
      }
    },
  };
};

module.exports = {
  customerHandlers: createAccountHandlers(userModel, "Customer", "user"),
  adminHandlers: createAccountHandlers(userModel, "Admin", "admin"),
};
