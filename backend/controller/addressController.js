const userModel = require("../models/userModel");

// POST /addresses  (Naya address save karo)
const addAddress = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const {
      label,
      recipientName,
      recipientPhone,
      street,
      landmark,
      city,
      state,
      pincode,
      isDefault = false,
    } = req.body;

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Pehla address automatically default ban jaye
    const shouldBeDefault = user.addresses.length === 0 ? true : isDefault;

    // Agar yeh default hai, toh baaki sab addresses se default hata do
    if (shouldBeDefault) {
      user.addresses.forEach((addr) => {
        addr.isDefault = false;
      });
    }

    user.addresses.push({
      label,
      recipientName,
      recipientPhone,
      street,
      landmark,
      city,
      state,
      pincode,
      isDefault: shouldBeDefault,
    });

    await user.save({ validateModifiedOnly: true });

    const newAddress = user.addresses[user.addresses.length - 1];

    return res.status(201).json({
      success: true,
      message: "Address saved successfully",
      data: newAddress,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// GET /addresses  (User ke saare saved addresses)
const getMyAddresses = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const user = await userModel.findById(userId).select("addresses");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Default address ko sabse upar rakho
    const sortedAddresses = [...user.addresses].sort(
      (a, b) => Number(b.isDefault) - Number(a.isDefault)
    );

    return res.status(200).json({ success: true, data: sortedAddresses });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /addresses/:id  (Address update karo)
const updateAddress = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const address = user.addresses.id(req.params.id);
    if (!address) {
      return res.status(404).json({ success: false, message: "Address not found" });
    }

    const allowedFields = [
      "label",
      "recipientName",
      "recipientPhone",
      "street",
      "landmark",
      "city",
      "state",
      "pincode",
      "isDefault",
    ];

    if (req.body.isDefault === true) {
      user.addresses.forEach((addr) => {
        addr.isDefault = false;
      });
    }

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        address[field] = req.body[field];
      }
    });

    await user.save({ validateModifiedOnly: true });

    return res.status(200).json({
      success: true,
      message: "Address updated successfully",
      data: address,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE /addresses/:id  (Address delete karo)
const deleteAddress = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const address = user.addresses.id(req.params.id);
    if (!address) {
      return res.status(404).json({ success: false, message: "Address not found" });
    }

    const wasDefault = address.isDefault;
    address.deleteOne();

    // Agar default address delete hua aur baaki addresses bache hain, toh pehle wale ko default bana do
    if (wasDefault && user.addresses.length > 0) {
      user.addresses[0].isDefault = true;
    }

    await user.save({ validateModifiedOnly: true });

    return res.status(200).json({
      success: true,
      message: "Address deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  addAddress,
  getMyAddresses,
  updateAddress,
  deleteAddress,
};
