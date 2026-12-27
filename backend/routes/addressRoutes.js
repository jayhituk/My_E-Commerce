const express = require('express');
const router = express.Router();
const addressController = require('../controller/addressController');
const { protectUser } = require('../middleware/authmiddleware');

router.post('/', protectUser, addressController.addAddress);
router.get('/', protectUser, addressController.getMyAddresses);
router.put('/:id', protectUser, addressController.updateAddress);
router.delete('/:id', protectUser, addressController.deleteAddress);

module.exports = router;
