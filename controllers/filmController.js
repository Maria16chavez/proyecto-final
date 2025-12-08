const Film = require("../models/Film");
const Favorite = require("../models/Favorite");

const filmController = {
  // Mostrar listado de películas
  showFilms: async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = 12;
      const offset = (page - 1) * limit;
      const search = req.query.search || "";
      const category = req.query.category || "";

      console.log("🔍 Filtros aplicados:", { search, category, page, limit });

      let films, total;

      if (search) {
        films = await Film.searchByTitle(search, limit, offset);
        total = await Film.countBySearch(search);
        console.log(`🔍 Búsqueda: "${search}" - Encontrados: ${total}`);
      } else if (category) {
        films = await Film.getByCategory(category, limit, offset);
        total = await Film.countByCategory(category);
        console.log(`🎬 Categoría: "${category}" - Total: ${total}`);
      } else {
        films = await Film.getAll(limit, offset);
        total = await Film.count();
        console.log(`📊 Todas las películas - Total: ${total}`);
      }

      const categories = await Film.getCategories();
      const totalPages = Math.ceil(total / limit);

      // Verificar favoritos si el usuario está logueado
      if (req.session.user) {
        for (let film of films) {
          film.isFavorite = await Favorite.isFavorite(
            req.session.user.id,
            film.film_id
          );
        }
      }

      res.render("films/index", {
        title: "Catálogo de Películas",
        films,
        categories,
        currentPage: page,
        totalPages,
        totalFilms: total,
        search,
        selectedCategory: category,
        user: req.session.user,
      });
    } catch (error) {
      console.error("Error obteniendo películas:", error);
      res.render("error", {
        title: "Error",
        message: "Error al cargar el catálogo de películas",
      });
    }
  },
  showFilm: async (req, res) => {
    try {
      const filmId = req.params.id;
      console.log("🎬 Obteniendo detalle para ID:", filmId);

      const film = await Film.findById(filmId);

      if (!film) {
        return res.render("error", {
          title: "Película No Encontrada",
          message: "La película que buscas no existe",
        });
      }

      console.log("✅ Datos de película obtenidos:", film.title);

      let isFavorite = false;
      if (req.session.user) {
        isFavorite = await Favorite.isFavorite(req.session.user.id, filmId);
      }

      // Datos SEGUROS - sin caracteres especiales
      const safeFilm = {
        film_id: film.film_id,
        title: film.title ? String(film.title) : "",
        release_year: film.release_year,
        length: film.length,
        rating: film.rating ? String(film.rating) : "",
        rental_rate: film.rental_rate,
        description: film.description ? String(film.description) : "",
        category: film.category ? String(film.category) : "",
        language: film.language ? String(film.language) : "",
        replacement_cost: film.replacement_cost,
        special_features: film.special_features
          ? String(film.special_features)
          : "",
        actors: film.actors ? String(film.actors) : "",
      };

      return res.render("films/detail-safe", {
        title: safeFilm.title,
        film: safeFilm,
        isFavorite: isFavorite,
        user: req.session.user,
      });
    } catch (error) {
      console.error("❌ Error obteniendo película:", error);
      return res.render("error", {
        title: "Error",
        message: "Error al cargar los detalles de la película",
      });
    }
  },
  // Buscar películas
  search: async (req, res) => {
    try {
      const searchTerm = req.query.q;
      const films = await Film.searchByTitle(searchTerm, 20);
      const total = await Film.countBySearch(searchTerm);

      res.json({
        success: true,
        films,
        count: films.length,
        total: total,
      });
    } catch (error) {
      console.error("Error buscando películas:", error);
      res.json({
        success: false,
        message: "Error en la búsqueda",
      });
    }
  },

  // Obtener películas por categoría (API)
  getByCategory: async (req, res) => {
    try {
      const category = req.params.category;
      const films = await Film.getByCategory(category, 20);

      res.json({
        success: true,
        films,
        count: films.length,
      });
    } catch (error) {
      console.error("Error obteniendo películas por categoría:", error);
      res.json({
        success: false,
        message: "Error al obtener películas",
      });
    }
  },
};

module.exports = filmController;
