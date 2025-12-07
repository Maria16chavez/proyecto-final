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

      console.log("🔍 Filtros aplicados:", { search, category, page, limit }); // Para debug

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
        totalFilms: total, // Enviar total real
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

  // Mostrar detalles de una película
  showFilm: async (req, res) => {
    try {
      const filmId = req.params.id;
      const film = await Film.findById(filmId);

      if (!film) {
        return res.render("error", {
          title: "Película No Encontrada",
          message: "La película que buscas no existe",
        });
      }

      let isFavorite = false;
      if (req.session.user) {
        isFavorite = await Favorite.isFavorite(req.session.user.id, filmId);
      }

      res.render("films/detail", {
        title: film.title,
        film,
        isFavorite,
        user: req.session.user,
      });
    } catch (error) {
      console.error("Error obteniendo película:", error);
      res.render("error", {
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
      const total = await Film.countBySearch(searchTerm); // Añadir

      res.json({
        success: true,
        films,
        count: films.length,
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
