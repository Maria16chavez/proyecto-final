const User = require("../models/User");

const authController = {
  // Mostrar formulario de registro
  showRegister: (req, res) => {
    res.render("auth/register", {
      title: "Registrarse",
      errors: [],
      oldData: {},
    });
  },

  // Procesar registro
  register: async (req, res) => {
    try {
      console.log("📝 Datos recibidos:", req.body);
      const { nombre, email, password } = req.body;

      // Verificar si el usuario ya existe
      console.log("🔍 Buscando usuario existente:", email);
      const existingUser = await User.findByEmail(email);
      console.log("Usuario encontrado:", existingUser);

      if (existingUser) {
        return res.render("auth/register", {
          title: "Registrarse",
          errors: ["El email ya está registrado"],
          oldData: req.body,
        });
      }

      // Crear nuevo usuario
      console.log("👤 Creando nuevo usuario...");
      const userId = await User.create({ nombre, email, password });
      console.log("✅ Usuario creado con ID:", userId);

      // Iniciar sesión automáticamente
      console.log("🔑 Obteniendo datos del nuevo usuario...");
      const newUser = await User.findById(userId);
      console.log("Datos del nuevo usuario:", newUser);

      req.session.user = {
        id: newUser.user_id,
        nombre: newUser.nombre,
        email: newUser.email,
      };

      req.session.save((err) => {
        if (err) {
          console.error("❌ Error guardando sesión:", err);
          return res.render("auth/register", {
            title: "Registrarse",
            errors: ["Error al crear sesión"],
            oldData: req.body,
          });
        }
        console.log("✅ Sesión creada, redirigiendo a dashboard");
        res.redirect("/dashboard");
      });
    } catch (error) {
      console.error("❌ ERROR en registro:", error);
      console.error("Stack trace:", error.stack);
      res.render("auth/register", {
        title: "Registrarse",
        errors: [`Error interno del servidor: ${error.message}`],
        oldData: req.body,
      });
    }
  },

  // Mostrar formulario de login
  showLogin: (req, res) => {
    res.render("auth/login", {
      title: "Iniciar Sesión",
      errors: [],
      oldData: {},
    });
  },

  // Procesar login
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      console.log("🔍 Buscando usuario para login:", email);

      // Buscar usuario
      const user = await User.findByEmail(email);
      console.log("Usuario encontrado para login:", user ? "Sí" : "No");

      if (!user) {
        return res.render("auth/login", {
          title: "Iniciar Sesión",
          errors: ["Credenciales inválidas"],
          oldData: req.body,
        });
      }

      // Verificar contraseña - usando password_hash en lugar de password
      console.log("🔑 Verificando contraseña...");
      console.log("Password recibida:", password);
      console.log("Hash almacenado:", user.password_hash);

      const isValidPassword = await User.verifyPassword(
        password,
        user.password_hash
      );
      console.log("Contraseña válida:", isValidPassword);

      if (!isValidPassword) {
        return res.render("auth/login", {
          title: "Iniciar Sesión",
          errors: ["Credenciales inválidas"],
          oldData: req.body,
        });
      }

      // Verificar si el usuario está activo
      if (user.activo === 0) {
        return res.render("auth/login", {
          title: "Iniciar Sesión",
          errors: ["Tu cuenta está desactivada. Contacta al administrador."],
          oldData: req.body,
        });
      }

      // Crear sesión
      req.session.user = {
        id: user.user_id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol || "usuario",
      };

      console.log("✅ Login exitoso, creando sesión:", req.session.user);

      req.session.save((err) => {
        if (err) {
          console.error("❌ Error guardando sesión:", err);
          return res.render("auth/login", {
            title: "Iniciar Sesión",
            errors: ["Error interno del servidor"],
            oldData: req.body,
          });
        }
        console.log("✅ Sesión guardada, redirigiendo a dashboard");
        res.redirect("/dashboard");
      });
    } catch (error) {
      console.error("❌ Error en login:", error);
      console.error("Stack trace:", error.stack);
      res.render("auth/login", {
        title: "Iniciar Sesión",
        errors: ["Error interno del servidor"],
        oldData: req.body,
      });
    }
  },

  // Cerrar sesión
  logout: (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error("Error cerrando sesión:", err);
      }
      res.redirect("/");
    });
  },
};

module.exports = authController;
//modificado para el 19