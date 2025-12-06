const { pool } = require("../config/database");

class Film {
  // Obtener todas las películas con paginación
  static async getAll(limit = 20, offset = 0) {
    const [rows] = await pool.execute(
      `SELECT 
                f.film_id,
                f.title,
                f.description,
                f.release_year,
                f.rental_rate,
                f.length,
                f.rating,
                f.special_features,
                c.name as category,
                l.name as language
            FROM film f
            LEFT JOIN film_category fc ON f.film_id = fc.film_id
            LEFT JOIN category c ON fc.category_id = c.category_id
            LEFT JOIN language l ON f.language_id = l.language_id
            ORDER BY f.title
            LIMIT ? OFFSET ?`,
      [limit, offset]
    );
    return rows;
  }

  // Obtener película por ID
  static async findById(id) {
    const [rows] = await pool.execute(
      `SELECT 
                f.*,
                c.name as category,
                l.name as language,
                GROUP_CONCAT(CONCAT(a.first_name, ' ', a.last_name)) as actors
            FROM film f
            LEFT JOIN film_category fc ON f.film_id = fc.film_id
            LEFT JOIN category c ON fc.category_id = c.category_id
            LEFT JOIN language l ON f.language_id = l.language_id
            LEFT JOIN film_actor fa ON f.film_id = fa.film_id
            LEFT JOIN actor a ON fa.actor_id = a.actor_id
            WHERE f.film_id = ?
            GROUP BY f.film_id`,
      [id]
    );
    return rows[0];
  }

  // Buscar películas por título
  static async searchByTitle(searchTerm, limit = 20) {
    const [rows] = await pool.execute(
      `SELECT 
                f.film_id,
                f.title,
                f.description,
                f.release_year,
                f.rental_rate,
                f.rating,
                c.name as category
            FROM film f
            LEFT JOIN film_category fc ON f.film_id = fc.film_id
            LEFT JOIN category c ON fc.category_id = c.category_id
            WHERE f.title LIKE ?
            ORDER BY f.title
            LIMIT ?`,
      [`%${searchTerm}%`, limit]
    );
    return rows;
  }

  // Obtener películas por categoría
  static async getByCategory(categoryName, limit = 20) {
    const [rows] = await pool.execute(
      `SELECT 
                f.film_id,
                f.title,
                f.description,
                f.release_year,
                f.rental_rate,
                f.rating
            FROM film f
            JOIN film_category fc ON f.film_id = fc.film_id
            JOIN category c ON fc.category_id = c.category_id
            WHERE c.name = ?
            ORDER BY f.title
            LIMIT ?`,
      [categoryName, limit]
    );
    return rows;
  }

  // Obtener todas las categorías
  static async getCategories() {
    const [rows] = await pool.execute(
      "SELECT category_id, name FROM category ORDER BY name"
    );
    return rows;
  }

  // Obtener películas más recientes
  static async getLatest(limit = 10) {
    const [rows] = await pool.execute(
      `SELECT 
                f.film_id,
                f.title,
                f.description,
                f.release_year,
                f.rental_rate,
                f.rating,
                c.name as category
            FROM film f
            LEFT JOIN film_category fc ON f.film_id = fc.film_id
            LEFT JOIN category c ON fc.category_id = c.category_id
            ORDER BY f.release_year DESC
            LIMIT ?`,
      [limit]
    );
    return rows;
  }

  // Contar total de películas
  static async count() {
    const [rows] = await pool.execute("SELECT COUNT(*) as total FROM film");
    return rows[0].total;
  }
}

module.exports = Film;
