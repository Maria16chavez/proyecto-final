const Favorite = require("../models/Favorite");
const Film = require("../models/Film");

const favoriteController = {
  // Agregar a favoritos
  add: async (req, res) => {
    try {
      if (!req.session.user) {
        return res.json({
          success: false,
          message: "Debes iniciar sesión",
        });
      }

      const filmId = req.params.filmId;
      const userId = req.session.user.id;

      // Verificar que la película existe
      const film = await Film.findById(filmId);
      if (!film) {
        return res.json({
          success: false,
          message: "Película no encontrada",
        });
      }

      const result = await Favorite.add(userId, filmId);

      if (result === null) {
        return res.json({
          success: false,
          message: "La película ya está en favoritos",
        });
      }

      res.json({
        success: true,
        message: "Película agregada a favoritos",
      });
    } catch (error) {
      console.error("Error agregando favorito:", error);
      res.json({
        success: false,
        message: "Error interno del servidor",
      });
    }
  },

  // Eliminar de favoritos
  remove: async (req, res) => {
    try {
      if (!req.session.user) {
        return res.json({
          success: false,
          message: "Debes iniciar sesión",
        });
      }

      const filmId = req.params.filmId;
      const userId = req.session.user.id;

      const result = await Favorite.remove(userId, filmId);

      if (!result) {
        return res.json({
          success: false,
          message: "La película no estaba en favoritos",
        });
      }

      res.json({
        success: true,
        message: "Película eliminada de favoritos",
      });
    } catch (error) {
      console.error("Error eliminando favorito:", error);
      res.json({
        success: false,
        message: "Error interno del servidor",
      });
    }
  },

  // Mostrar favoritos del usuario
  showFavorites: async (req, res) => {
    try {
      if (!req.session.user) {
        return res.redirect("/login");
      }

      const favorites = await Favorite.getByUser(req.session.user.id);
      const totalFavorites = await Favorite.countByUser(req.session.user.id);

      res.render("favorites/index", {
        title: "Mis Películas Favoritas",
        favorites,
        totalFavorites,
        user: req.session.user,
      });
    } catch (error) {
      console.error("Error obteniendo favoritos:", error);
      res.render("error", {
        title: "Error",
        message: "Error al cargar tus favoritos",
      });
    }
  },
};

module.exports = favoriteController;
