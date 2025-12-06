require("dotenv").config();

async function testControllers() {
  try {
    console.log("🧪 Probando controladores...\n");

    // Test de modelos (indirectamente)
    const Film = require("./models/Film");
    const films = await Film.getLatest(3);
    console.log("✅ Film controller base funcionando");
    console.log(
      "📝 Películas de prueba:",
      films.map((f) => f.title)
    );

    console.log("\n🎮 Controladores listos para usar!");
  } catch (error) {
    console.error("❌ Error probando controladores:", error.message);
  }
}

testControllers();
//node test-controllers.js