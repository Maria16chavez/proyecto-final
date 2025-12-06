const mysql = require("mysql2/promise");
require("dotenv").config();

console.log('🔌 Configuración de BD:', {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "sakila",
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

// Crear pool de conexiones
const pool = mysql.createPool(dbConfig);

// Función para probar la conexión modificado despues del 17
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Conectado a la base de datos Sakila MySQL');
        
        // Probar consulta a la tabla usuarios
        try {
            const [rows] = await connection.query('SELECT * FROM usuarios LIMIT 1');
            console.log('✅ Tabla usuarios accesible');
        } catch (tableError) {
            console.error('❌ Error accediendo a tabla usuarios:', tableError.message);
        }
        
        connection.release();
        return true;
    } catch (error) {
        console.error('❌ Error conectando a la base de datos:', error.message);
        console.error('Código de error:', error.code);
        return false;
    }
};

module.exports = { pool, testConnection };
