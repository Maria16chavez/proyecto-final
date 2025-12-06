// Middleware para verificar si el usuario está autenticado
const isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        return next();
    }
    res.redirect('/login');
};

// Middleware para verificar si el usuario NO está autenticado
const isNotAuthenticated = (req, res, next) => {
    if (!req.session.user) {
        return next();
    }
    res.redirect('/dashboard');
};

// Middleware para verificar si es administrador
const isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.rol === 'admin') {
        return next();
    }
    res.status(403).render('error', {
        title: 'Acceso Denegado',
        message: 'No tienes permisos de administrador para acceder a esta página'
    });
};

module.exports = { isAuthenticated, isNotAuthenticated, isAdmin };
//modificado para el 19