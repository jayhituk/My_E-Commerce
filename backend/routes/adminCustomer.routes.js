const express = require("express");
const router = express.Router();
const { protectAdmin } = require("../middleware/authmiddleware");
const {
  getAllCustomers,
  updateCustomer,
  toggleBlockCustomer,
  deleteCustomer,
} = require("../controller/adminCustomer.controller");

router.get("/", protectAdmin, getAllCustomers);
router.put("/:id", protectAdmin, updateCustomer);
router.patch("/:id/block", protectAdmin, toggleBlockCustomer);
router.delete("/:id", protectAdmin, deleteCustomer);

module.exports = router;
