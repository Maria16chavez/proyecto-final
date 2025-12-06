const express = require("express");
const router = express.Router();
const favoriteController = require("../controllers/favoriteController");
const { isAuthenticated } = require("../middleware/auth");

// Rutas de favoritos (requieren autenticación)
router.get("/", isAuthenticated, favoriteController.showFavorites);
router.post("/add/:filmId", isAuthenticated, favoriteController.add);
router.delete("/remove/:filmId", isAuthenticated, favoriteController.remove);

module.exports = router;
