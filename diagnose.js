require("dotenv").config();
const mysql = require("mysql2/promise");

async function diagnose() {
  console.log("🔍 Diagnóstico del sistema\n");

  // 1. Verificar variables de entorno
  console.log("1. Variables de entorno:");
  console.log("   DB_HOST:", process.env.DB_HOST);
  console.log("   DB_USER:", process.env.DB_USER);
  console.log("   DB_NAME:", process.env.DB_NAME);
  console.log("   DB_PORT:", process.env.DB_PORT);

  // 2. Probar conexión a MySQL
  console.log("\n2. Probando conexión MySQL...");
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      port: process.env.DB_PORT || 3306,
    });

    console.log("   ✅ Conexión a MySQL exitosa");

    // 3. Verificar base de datos sakila
    console.log("\n3. Verificando base de datos sakila...");
    const [dbs] = await connection.query("SHOW DATABASES");
    const hasSakila = dbs.some((db) => db.Database === "sakila");
    console.log(
      "   Base de datos sakila:",
      hasSakila ? "✅ Existe" : "❌ No existe"
    );

    if (hasSakila) {
      await connection.changeUser({ database: "sakila" });

      // 4. Verificar tabla usuarios
      console.log("\n4. Verificando tabla usuarios...");
      const [tables] = await connection.query('SHOW TABLES LIKE "usuarios"');
      console.log(
        "   Tabla usuarios:",
        tables.length > 0 ? "✅ Existe" : "❌ No existe"
      );

      if (tables.length > 0) {
        // 5. Verificar estructura
        console.log("\n5. Estructura de tabla usuarios:");
        const [structure] = await connection.query("DESCRIBE usuarios");
        structure.forEach((col) => {
          console.log(
            `   - ${col.Field}: ${col.Type} ${
              col.Null === "NO" ? "NOT NULL" : ""
            }`
          );
        });

        // 6. Verificar usuarios existentes
        console.log("\n6. Usuarios existentes:");
        const [users] = await connection.query(
          "SELECT user_id, nombre, email FROM usuarios"
        );
        console.log(`   Total usuarios: ${users.length}`);
        users.forEach((user) => {
          console.log(
            `   - ID: ${user.user_id}, Nombre: ${user.nombre}, Email: ${user.email}`
          );
        });
      }
    }

    await connection.end();
  } catch (error) {
    console.error("❌ Error en diagnóstico:", error.message);
    console.error("Código de error:", error.code);
  }

  console.log("\n📋 Diagnóstico completado");
}

diagnose();
