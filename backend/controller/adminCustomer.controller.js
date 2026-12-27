const userModel = require("../models/userModel");

// GET /admin/customers?search=john
const getAllCustomers = async (req, res) => {
  try {
    const search = (req.query.search || "").trim();
    const filter = {};

    if (search) {
      const regex = new RegExp(search, "i");
      filter.$or = [
        { "fullName.firstname": regex },
        { "fullName.lastname": regex },
        { email: regex },
      ];
    }

    const customers = await userModel
      .find(filter)
      .select("-password -otp -otpExpiry -resetPasswordToken")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: customers.length,
      data: customers,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message || "Failed to fetch customers.",
    });
  }
};

// PUT /admin/customers/:id
const updateCustomer = async (req, res) => {
  try {
    const { firstname, lastname, email, PhoneNumber } = req.body;
    const customer = await userModel.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    if (email && email.trim() !== customer.email) {
      const existing = await userModel.findOne({ email: email.trim().toLowerCase() });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: "Email is already in use by another account.",
        });
      }
      customer.email = email.trim().toLowerCase();
    }

    if (firstname !== undefined || lastname !== undefined) {
      customer.fullName = {
        firstname: firstname !== undefined ? firstname.trim() : customer.fullName?.firstname || "",
        lastname: lastname !== undefined ? lastname.trim() : customer.fullName?.lastname || "",
      };
    }

    if (PhoneNumber !== undefined) {
      customer.PhoneNumber = PhoneNumber.trim();
    }

    await customer.save({ validateModifiedOnly: true });

    const safeCustomer = customer.toObject();
    delete safeCustomer.password;

    return res.status(200).json({
      success: true,
      message: "Customer updated successfully.",
      data: safeCustomer,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "Failed to update customer.",
    });
  }
};

// PATCH /admin/customers/:id/block
const toggleBlockCustomer = async (req, res) => {
  try {
    const customer = await userModel.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    customer.isBlocked = !customer.isBlocked;
    await customer.save({ validateModifiedOnly: true });

    return res.status(200).json({
      success: true,
      message: customer.isBlocked
        ? "Customer blocked successfully."
        : "Customer unblocked successfully.",
      data: { _id: customer._id, isBlocked: customer.isBlocked },
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "Failed to update block status.",
    });
  }
};

// DELETE /admin/customers/:id
const deleteCustomer = async (req, res) => {
  try {
    const deleted = await userModel.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Customer deleted successfully.",
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "Failed to delete customer.",
    });
  }
};

module.exports = {
  getAllCustomers,
  updateCustomer,
  toggleBlockCustomer,
  deleteCustomer,
};
