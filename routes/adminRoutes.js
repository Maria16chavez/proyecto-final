const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { isAdmin } = require("../middleware/auth");

// Todas las rutas requieren ser administrador
router.use(isAdmin);

// Panel de administración
router.get("/", adminController.showDashboard);
router.get("/users/:userId", adminController.viewUserProfile);

// API para administración
router.post("/users/:userId/toggle-active", adminController.toggleUserActive);
router.post("/users/:userId/change-role", adminController.changeUserRole);

module.exports = router;
