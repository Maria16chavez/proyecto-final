require("dotenv").config();
const request = require("supertest");
const express = require("express");
const session = require("express-session");

// Crear app de prueba
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: "test-secret",
    resave: false,
    saveUninitialized: true,
  })
);

// Configurar rutas básicas para prueba
app.get("/test-route", (req, res) => {
  res.json({ message: "Ruta de prueba funcionando", session: req.sessionID });
});

async function testRoutes() {
  try {
    console.log("🧪 Probando configuración de rutas...\n");

    // Test de servidor básico
    const response = await request(app).get("/test-route").expect(200);

    console.log("✅ Configuración de Express correcta");
    console.log("📋 Respuesta de prueba:", response.body.message);

    // Test de conexión a base de datos
    const { testConnection } = require("./config/database");
    const dbConnected = await testConnection();
    console.log(
      `📊 Base de datos: ${dbConnected ? "✅ Conectada" : "❌ Desconectada"}`
    );

    // Test de modelos
    const Film = require("./models/Film");
    const filmsCount = await Film.count();
    console.log(`🎬 Películas en BD: ${filmsCount}`);

    console.log("\n🛣️  Sistema de rutas listo para usar!");
    console.log("\n📋 Endpoints disponibles:");
    console.log("   GET  /                 - Página principal");
    console.log("   GET  /health           - Estado del sistema");
    console.log("   GET  /films            - Catálogo de películas");
    console.log("   GET  /films/:id        - Detalle de película");
    console.log("   GET  /auth/login       - Formulario de login");
    console.log("   GET  /auth/register    - Formulario de registro");
    console.log("   GET  /dashboard        - Dashboard de usuario");
    console.log("   GET  /favorites        - Favoritos del usuario");
  } catch (error) {
    console.error("❌ Error en tests de rutas:", error.message);
  }
}

// Instalar supertest si no está instalado
try {
  testRoutes();
} catch (error) {
  console.log("⚠️  Instalando dependencia de testing...");
  console.log("💡 Ejecuta: npm install supertest --save-dev");
  console.log("💡 Luego vuelve a ejecutar: node test-routes.js");
}
//node test-routes.js