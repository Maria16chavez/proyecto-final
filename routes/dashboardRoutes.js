const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");
const { isAuthenticated } = require("../middleware/auth");

// Rutas del dashboard (requieren autenticación)
router.get("/", isAuthenticated, dashboardController.showDashboard);
router.get("/profile", isAuthenticated, dashboardController.showProfile);
router.post("/profile", isAuthenticated, dashboardController.updateProfile);

module.exports = router;
