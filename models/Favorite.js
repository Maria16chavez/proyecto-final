const { pool } = require("../config/database");

class Favorite {
  // Agregar película a favoritos
  static async add(userId, filmId) {
    try {
      const [result] = await pool.execute(
        "INSERT INTO user_favorites (user_id, film_id) VALUES (?, ?)",
        [userId, filmId]
      );
      return result.insertId;
    } catch (error) {
      // Si ya existe (duplicado), retornar el ID existente
      if (error.code === "ER_DUP_ENTRY") {
        return null;
      }
      throw error;
    }
  }

  // Eliminar de favoritos
  static async remove(userId, filmId) {
    const [result] = await pool.execute(
      "DELETE FROM user_favorites WHERE user_id = ? AND film_id = ?",
      [userId, filmId]
    );
    return result.affectedRows > 0;
  }

  // Obtener favoritos de un usuario
  static async getByUser(userId) {
    const [rows] = await pool.execute(
      `SELECT 
                f.film_id,
                f.title,
                f.description,
                f.release_year,
                f.rental_rate,
                f.rating,
                fav.added_date
            FROM user_favorites fav
            JOIN film f ON fav.film_id = f.film_id
            WHERE fav.user_id = ?
            ORDER BY fav.added_date DESC`,
      [userId]
    );
    return rows;
  }

  // Verificar si una película es favorita
  static async isFavorite(userId, filmId) {
    const [rows] = await pool.execute(
      "SELECT * FROM user_favorites WHERE user_id = ? AND film_id = ?",
      [userId, filmId]
    );
    return rows.length > 0;
  }

  // Contar favoritos de un usuario
  static async countByUser(userId) {
    const [rows] = await pool.execute(
      "SELECT COUNT(*) as total FROM user_favorites WHERE user_id = ?",
      [userId]
    );
    return rows[0].total;
  }
}

module.exports = Favorite;
