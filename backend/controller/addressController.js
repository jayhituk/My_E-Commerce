const Address = require('../models/AddressModel');

// POST /addresses  (Naya address save karo)
const addAddress = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const {
      label,
      recipientName,
      recipientPhone,
      street,
      city,
      state,
      pincode,
      isDefault = false,
    } = req.body;

    // Agar yeh default hai, toh user ke baaki addresses se default hata do
    if (isDefault) {
      await Address.updateMany({ user: userId }, { isDefault: false });
    }

    // Pehla address automatically default ban jaye
    const count = await Address.countDocuments({ user: userId });

    const address = await Address.create({
      user: userId,
      label,
      recipientName,
      recipientPhone,
      street,
      city,
      state,
      pincode,
      isDefault: count === 0 ? true : isDefault,
    });

    return res.status(201).json({
      success: true,
      message: 'Address saved successfully',
      data: address,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// GET /addresses  (User ke saare saved addresses)
const getMyAddresses = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const addresses = await Address.find({ user: userId }).sort({
      isDefault: -1,
      createdAt: -1,
    });

    return res.status(200).json({ success: true, data: addresses });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /addresses/:id  (Address update karo)
const updateAddress = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;

    if (req.body.isDefault === true) {
      await Address.updateMany({ user: userId }, { isDefault: false });
    }

    const address = await Address.findOneAndUpdate(
      { _id: req.params.id, user: userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!address) {
      return res.status(404).json({ success: false, message: 'Address not found' });
    }

    return res.status(200).json({
      success: true,
      message: 'Address updated successfully',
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
    const address = await Address.findOneAndDelete({
      _id: req.params.id,
      user: userId,
    });

    if (!address) {
      return res.status(404).json({ success: false, message: 'Address not found' });
    }

    return res.status(200).json({
      success: true,
      message: 'Address deleted successfully',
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
