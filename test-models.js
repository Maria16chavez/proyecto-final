require("dotenv").config();
const User = require("./models/User");
const Film = require("./models/Film");

async function testModels() {
  try {
    console.log("🧪 Probando modelos...\n");

    // Test Film Model
    console.log("🎬 Probando Film Model:");
    const films = await Film.getLatest(5);
    console.log("Películas más recientes:", films.length);

    const categories = await Film.getCategories();
    console.log("Categorías disponibles:", categories.length);

    const totalFilms = await Film.count();
    console.log("Total de películas:", totalFilms);

    console.log("\n✅ Modelos funcionando correctamente!");
  } catch (error) {
    console.error("❌ Error probando modelos:", error.message);
  }
}

testModels();
//node test-models.js