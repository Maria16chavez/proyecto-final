const Admin = require("../models/Admin");
const User = require("../models/User");

const adminController = {
  // Mostrar panel de administración
  showDashboard: async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const search = req.query.search || "";
      const limit = 10;

      let usersData;

      if (search) {
        usersData = await Admin.searchUsers(search, page, limit);
      } else {
        usersData = await Admin.getAllUsers(page, limit);
      }

      const stats = await Admin.getUserStats();

      res.render("admin/dashboard", {
        title: "Panel de Administración",
        users: usersData.users,
        pagination: usersData.pagination,
        stats,
        search,
        currentUser: req.session.user,
      });
    } catch (error) {
      console.error("Error en admin dashboard:", error);
      res.render("error", {
        title: "Error",
        message: "Error al cargar el panel de administración",
      });
    }
  },

  // Cambiar estado de usuario (activo/inactivo)
  toggleUserActive: async (req, res) => {
    try {
      const { userId } = req.params;
      const { active } = req.body;

      // No permitir desactivarse a sí mismo
      if (parseInt(userId) === req.session.user.id) {
        return res.json({
          success: false,
          message: "No puedes cambiar tu propio estado",
        });
      }

      const result = await Admin.toggleUserActive(userId, active === "true");

      if (result) {
        res.json({
          success: true,
          message: `Usuario ${
            active === "true" ? "activado" : "desactivado"
          } correctamente`,
        });
      } else {
        res.json({
          success: false,
          message: "Usuario no encontrado",
        });
      }
    } catch (error) {
      console.error("Error cambiando estado de usuario:", error);
      res.json({
        success: false,
        message: "Error interno del servidor",
      });
    }
  },

  // Cambiar rol de usuario
  changeUserRole: async (req, res) => {
    try {
      const { userId } = req.params;
      const { role } = req.body;

      // No permitir cambiar su propio rol
      if (parseInt(userId) === req.session.user.id) {
        return res.json({
          success: false,
          message: "No puedes cambiar tu propio rol",
        });
      }

      const result = await Admin.changeUserRole(userId, role);

      if (result) {
        res.json({
          success: true,
          message: `Rol cambiado a ${role} correctamente`,
        });
      } else {
        res.json({
          success: false,
          message: "Usuario no encontrado",
        });
      }
    } catch (error) {
      console.error("Error cambiando rol de usuario:", error);
      res.json({
        success: false,
        message: error.message || "Error interno del servidor",
      });
    }
  },

  // Ver perfil de usuario (vista admin)
  viewUserProfile: async (req, res) => {
    try {
      const { userId } = req.params;

      const user = await User.findById(userId);

      if (!user) {
        return res.render("error", {
          title: "Usuario no encontrado",
          message: "El usuario solicitado no existe",
        });
      }

      res.render("admin/user-profile", {
        title: `Perfil de ${user.nombre}`,
        user,
        currentUser: req.session.user,
      });
    } catch (error) {
      console.error("Error viendo perfil de usuario:", error);
      res.render("error", {
        title: "Error",
        message: "Error al cargar el perfil del usuario",
      });
    }
  },
};

module.exports = adminController;
