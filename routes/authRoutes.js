const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { validateRegister, validateLogin } = require("../middleware/validation");
const { isNotAuthenticated } = require("../middleware/auth");

// Rutas de autenticación
router.get("/register", isNotAuthenticated, authController.showRegister);
router.post(
  "/register",
  isNotAuthenticated,
  validateRegister,
  authController.register
);
router.get("/login", isNotAuthenticated, authController.showLogin);
router.post("/login", isNotAuthenticated, validateLogin, authController.login);
router.get("/logout", authController.logout);

module.exports = router;
