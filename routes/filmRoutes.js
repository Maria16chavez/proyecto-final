const express = require("express");
const router = express.Router();
const filmController = require("../controllers/filmController");

// Rutas de películas
router.get("/", filmController.showFilms);
router.get("/search", filmController.search);
router.get("/category/:category", filmController.getByCategory);
router.get("/:id", filmController.showFilm);

module.exports = router;
