// Validar datos de registro
const validateRegister = (req, res, next) => {
  const { nombre, email, password, confirmPassword } = req.body;

  const errors = [];

  // Validar nombre
  if (!nombre || nombre.trim().length < 3) {
    errors.push("El nombre debe tener al menos 3 caracteres");
  }

  // Validar email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push("Ingresa un email válido");
  }

  // Validar contraseña
  if (!password || password.length < 6) {
    errors.push("La contraseña debe tener al menos 6 caracteres");
  }

  // Validar confirmación de contraseña
  if (password !== confirmPassword) {
    errors.push("Las contraseñas no coinciden");
  }

  if (errors.length > 0) {
    return res.render("register", {
      title: "Registro",
      errors,
      oldData: req.body,
    });
  }

  next();
};

// Validar datos de login
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  const errors = [];

  if (!email) {
    errors.push("El email es requerido");
  }

  if (!password) {
    errors.push("La contraseña es requerida");
  }

  if (errors.length > 0) {
    return res.render("login", {
      title: "Iniciar Sesión",
      errors,
      oldData: req.body,
    });
  }

  next();
};

module.exports = { validateRegister, validateLogin };
