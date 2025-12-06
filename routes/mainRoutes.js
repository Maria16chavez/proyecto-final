const express = require("express");
const router = express.Router();

// Rutas principales
router.get("/", (req, res) => {
  res.render("index", {
    title: "Bienvenido a Sakila Films",
    message: "🎬 Tu sistema de gestión de películas",
  });
});

// Ruta de salud del sistema
router.get("/health", async (req, res) => {
  const { testConnection } = require("../config/database");
  const dbStatus = await testConnection();

  res.json({
    status: "OK",
    database: dbStatus ? "Connected" : "Disconnected",
    session: req.sessionID ? "Active" : "Inactive",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

module.exports = router;
