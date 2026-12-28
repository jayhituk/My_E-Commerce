const express = require("express");
const router = express.Router();
const { authAdmin, requireSuperAdmin } = require("../middleware/adminMiddleware");
const {
  customerHandlers,
  adminHandlers,
} = require("../controller/adminManage.controller");

router.use(authAdmin);

// Customers (All admins)
router.get("/customers", customerHandlers.getAll);
router.get("/customers/:id", customerHandlers.getById);
router.put("/customers/:id", customerHandlers.update);
router.patch("/customers/:id/block", customerHandlers.toggleBlock);
router.delete("/customers/:id", customerHandlers.remove);

// Admins (Superadmin only for update/block/delete)
router.get("/admins", adminHandlers.getAll);
router.get("/admins/:id", adminHandlers.getById);
router.put("/admins/:id", requireSuperAdmin, adminHandlers.update);
router.patch("/admins/:id/block", requireSuperAdmin, adminHandlers.toggleBlock);
router.delete("/admins/:id", requireSuperAdmin, adminHandlers.remove);

module.exports = router;
