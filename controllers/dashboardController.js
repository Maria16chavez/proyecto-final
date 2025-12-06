const User = require('../models/User');
const Favorite = require('../models/Favorite');

const dashboardController = {
    // Mostrar dashboard del usuario
    showDashboard: async (req, res) => {
        try {
            const userId = req.session.user.id;
            
            const user = await User.findById(userId);
            const favorites = await Favorite.getByUser(userId);
            const totalFavorites = await Favorite.countByUser(userId);

            res.render('dashboard/index', {
                title: 'Mi Dashboard',
                user: {
                    ...user,
                    isAdmin: req.session.user.rol === 'admin'
                },
                favorites: favorites.slice(0, 5), // Últimos 5 favoritos
                totalFavorites,
                currentUser: req.session.user
            });

        } catch (error) {
            console.error('Error cargando dashboard:', error);
            res.render('error', {
                title: 'Error',
                message: 'Error al cargar el dashboard'
            });
        }
    },

    // Mostrar perfil del usuario
    showProfile: async (req, res) => {
        try {
            const userId = req.session.user.id;
            const user = await User.findById(userId);

            res.render('dashboard/profile', {
                title: 'Mi Perfil',
                user: {
                    ...user,
                    isAdmin: req.session.user.rol === 'admin'
                },
                errors: [],
                success: false,
                currentUser: req.session.user
            });

        } catch (error) {
            console.error('Error cargando perfil:', error);
            res.render('error', {
                title: 'Error',
                message: 'Error al cargar el perfil'
            });
        }
    },

    // Actualizar perfil
    updateProfile: async (req, res) => {
        try {
            const userId = req.session.user.id;
            const { nombre, email } = req.body;

            // Validaciones básicas
            const errors = [];
            if (!nombre || nombre.trim().length < 3) {
                errors.push('El nombre debe tener al menos 3 caracteres');
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRegex.test(email)) {
                errors.push('Ingresa un email válido');
            }

            if (errors.length > 0) {
                const user = await User.findById(userId);
                return res.render('dashboard/profile', {
                    title: 'Mi Perfil',
                    user: {
                        ...user,
                        isAdmin: req.session.user.rol === 'admin'
                    },
                    errors,
                    success: false,
                    currentUser: req.session.user
                });
            }

            // Actualizar usuario
            await User.update(userId, { nombre, email });

            // Actualizar sesión
            req.session.user.nombre = nombre;
            req.session.user.email = email;

            const user = await User.findById(userId);
            res.render('dashboard/profile', {
                title: 'Mi Perfil',
                user: {
                    ...user,
                    isAdmin: req.session.user.rol === 'admin'
                },
                errors: [],
                success: true,
                currentUser: req.session.user
            });

        } catch (error) {
            console.error('Error actualizando perfil:', error);
            const user = await User.findById(req.session.user.id);
            res.render('dashboard/profile', {
                title: 'Mi Perfil',
                user: {
                    ...user,
                    isAdmin: req.session.user.rol === 'admin'
                },
                errors: ['Error interno del servidor'],
                success: false,
                currentUser: req.session.user
            });
        }
    }
};

module.exports = dashboardController;
//modificado para el 19