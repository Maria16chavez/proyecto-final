const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
    // Crear nuevo usuario
    static async create(userData) {
        const { nombre, email, password } = userData;
        
        // Encriptar contraseña
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const [result] = await pool.execute(
            'INSERT INTO usuarios (nombre, email, password_hash, fecha_registro) VALUES (?, ?, ?, NOW())',
            [nombre, email, hashedPassword]
        );
        
        return result.insertId;
    }

    // Buscar usuario por email
    static async findByEmail(email) {
        const [rows] = await pool.execute(
            'SELECT * FROM usuarios WHERE email = ?',
            [email]
        );
        return rows[0];
    }

    // Buscar usuario por ID
    static async findById(id) {
        const [rows] = await pool.execute(
            'SELECT user_id, nombre, email, fecha_registro, activo, rol FROM usuarios WHERE user_id = ?',
            [id]
        );
        return rows[0];
    }

    // Verificar contraseña
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    // Actualizar usuario
    static async update(id, userData) {
        const { nombre, email } = userData;
        const [result] = await pool.execute(
            'UPDATE usuarios SET nombre = ?, email = ? WHERE user_id = ?',
            [nombre, email, id]
        );
        return result.affectedRows > 0;
    }

    // Eliminar usuario
    static async delete(id) {
        const [result] = await pool.execute(
            'DELETE FROM usuarios WHERE user_id = ?',
            [id]
        );
        return result.affectedRows > 0;
    }

    // Obtener todos los usuarios (para admin)
    static async getAll() {
        const [rows] = await pool.execute(
            'SELECT user_id, nombre, email, fecha_registro, activo, rol FROM usuarios ORDER BY fecha_registro DESC'
        );
        return rows;
    }

    // Activar/desactivar usuario
    static async setActive(id, active) {
        const [result] = await pool.execute(
            'UPDATE usuarios SET activo = ? WHERE user_id = ?',
            [active ? 1 : 0, id]
        );
        return result.affectedRows > 0;
    }

    // Actualizar contraseña
    static async updatePassword(id, newPassword) {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const [result] = await pool.execute(
            'UPDATE usuarios SET password_hash = ? WHERE user_id = ?',
            [hashedPassword, id]
        );
        return result.affectedRows > 0;
    }
}

module.exports = User;
//modificado para el 19