const express = require("express");
const session = require("express-session");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const { testConnection } = require("./config/database");

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar EJS como motor de plantillas
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set('view cache', false); // ← ESTA LÍNEA ES IMPORTANTE

// Para desarrollo
if (process.env.NODE_ENV === 'development') {
    app.disable('view cache');
}
// Middlewares básicos
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Configurar sesiones
app.use(
  session({
    secret: process.env.SESSION_SECRET || "mi-secreto-super-seguro",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 24 horas
    },
  })
);

// Middleware para hacer disponible la sesión en todas las vistas
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

//--Modificado en el paso 14-//

// Importar rutas
const mainRoutes = require('./routes/mainRoutes');
const authRoutes = require('./routes/authRoutes');
const filmRoutes = require('./routes/filmRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
// Importar rutas (después de las otras importaciones)
const adminRoutes = require('./routes/adminRoutes');

// Usar rutas
app.use('/', mainRoutes);
app.use('/auth', authRoutes);
app.use('/films', filmRoutes);
app.use('/favorites', favoriteRoutes);
app.use('/dashboard', dashboardRoutes);
// Usar rutas (después de las otras rutas)
app.use('/admin', adminRoutes);

// Configurar alias para rutas de auth (para mantener URLs amigables)
app.get('/register', (req, res) => res.redirect('/auth/register'));
app.get('/login', (req, res) => res.redirect('/auth/login'));
app.get('/logout', (req, res) => res.redirect('/auth/logout'));

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).render('error', {
        title: 'Página No Encontrada',
        message: 'La página que buscas no existe.'
    });
});

// Manejo de errores generales
app.use((err, req, res, next) => {
    console.error('Error del servidor:', err);
    res.status(500).render('error', {
        title: 'Error del Servidor',
        message: 'Algo salió mal en el servidor.'
    });
});

// Iniciar servidor
app.listen(PORT, async () => {
    console.log(`🎬 Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`📊 Entorno: ${process.env.NODE_ENV}`);
    console.log(`📝 Motor de vistas: EJS`);
    console.log(`🛣️  Rutas configuradas:`);
    console.log('   - / (Principal)');
    console.log('   - /auth/* (Autenticación)');
    console.log('   - /films/* (Películas)');
    console.log('   - /favorites/* (Favoritos)');
    console.log('   - /dashboard/* (Dashboard)');
    
    // Probar conexión a la base de datos al iniciar
    await testConnection();
});