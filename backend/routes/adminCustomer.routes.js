const express = require("express");
const router = express.Router();
const { protectAdmin } = require("../middleware/authmiddleware");
const {
  getAllCustomers,
  updateCustomer,
  toggleBlockCustomer,
  deleteCustomer,
  getCustomerById,
} = require("../controller/adminCustomer.controller");
const {
  getAllAdmins,
  updateAdmin,
  toggleBlockAdmin,
  deleteAdmin,
  getAdminById,
} = require("../controller/adminAdmin.Controller");

// Protect all admin routes in this file
router.use(protectAdmin);

// Customers
router.get("/customers", getAllCustomers);
router.get("/customers/:id", getCustomerById);
router.put("/customers/:id", updateCustomer);
router.delete("/customers/:id", deleteCustomer);
router.patch("/customers/:id/block", toggleBlockCustomer);

// Admins
router.get("/admins", getAllAdmins);
router.get("/admins/:id", getAdminById);
router.put("/admins/:id", updateAdmin);
router.delete("/admins/:id", deleteAdmin);
router.patch("/admins/:id/block", toggleBlockAdmin);

module.exports = router;
