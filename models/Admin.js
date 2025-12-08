const { pool } = require("../config/database");

class Admin {
  // Obtener todos los usuarios con paginación
  static async getAllUsers(page = 1, limit = 10) {
    const offset = (page - 1) * limit;

    const [rows] = await pool.execute(
      `SELECT 
                user_id,
                nombre,
                email,
                fecha_registro,
                activo,
                rol
             FROM usuarios 
             ORDER BY fecha_registro DESC 
             LIMIT ? OFFSET ?`,
      [limit, offset]
    );

    // Contar total
    const [countRows] = await pool.execute(
      "SELECT COUNT(*) as total FROM usuarios"
    );
    const total = countRows[0].total;
    const totalPages = Math.ceil(total / limit);

    return {
      users: rows,
      pagination: {
        currentPage: page,
        totalPages,
        totalUsers: total,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  }

  // Buscar usuarios por email o nombre
  static async searchUsers(searchTerm, page = 1, limit = 10) {
    const offset = (page - 1) * limit;

    const [rows] = await pool.execute(
      `SELECT 
                user_id,
                nombre,
                email,
                fecha_registro,
                activo,
                rol
             FROM usuarios 
             WHERE email LIKE ? OR nombre LIKE ?
             ORDER BY fecha_registro DESC 
             LIMIT ? OFFSET ?`,
      [`%${searchTerm}%`, `%${searchTerm}%`, limit, offset]
    );

    const [countRows] = await pool.execute(
      "SELECT COUNT(*) as total FROM usuarios WHERE email LIKE ? OR nombre LIKE ?",
      [`%${searchTerm}%`, `%${searchTerm}%`]
    );

    const total = countRows[0].total;
    const totalPages = Math.ceil(total / limit);

    return {
      users: rows,
      pagination: {
        currentPage: page,
        totalPages,
        totalUsers: total,
        hasNext: page < totalPages,
        hasPrev: page > 1,
        searchTerm,
      },
    };
  }

  // Cambiar estado activo/inactivo de usuario
  static async toggleUserActive(userId) {
    // Primero obtenemos el estado actual
    const [user] = await pool.execute(
      "SELECT activo FROM usuarios WHERE user_id = ?",
      [userId]
    );

    if (user.length === 0) return false;

    const currentStatus = user[0].activo;
    const newStatus = currentStatus === 1 ? 0 : 1;

    const [result] = await pool.execute(
      "UPDATE usuarios SET activo = ? WHERE user_id = ?",
      [newStatus, userId]
    );

    return result.affectedRows > 0;
  }

  // Cambiar rol de usuario
  static async changeUserRole(userId, role) {
    const validRoles = ["usuario", "admin"];
    if (!validRoles.includes(role)) {
      throw new Error("Rol inválido");
    }

    const [result] = await pool.execute(
      "UPDATE usuarios SET rol = ? WHERE user_id = ?",
      [role, userId]
    );
    return result.affectedRows > 0;
  }

  // Obtener estadísticas de usuarios
  static async getUserStats() {
    const [stats] = await pool.execute(`
            SELECT 
                COUNT(*) as total,
                SUM(CASE WHEN activo = 1 THEN 1 ELSE 0 END) as activos,
                SUM(CASE WHEN activo = 0 THEN 1 ELSE 0 END) as inactivos,
                SUM(CASE WHEN rol = 'admin' THEN 1 ELSE 0 END) as admins,
                SUM(CASE WHEN rol = 'usuario' THEN 1 ELSE 0 END) as usuarios,
                DATE(fecha_registro) as fecha,
                COUNT(*) as registros_dia
            FROM usuarios
            GROUP BY DATE(fecha_registro)
            ORDER BY fecha DESC
            LIMIT 7
        `);

    return stats;
  }
}

module.exports = Admin;
