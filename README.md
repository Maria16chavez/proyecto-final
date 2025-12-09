# 🎞 Proyecto final - Sakila 🎞
# 📍 Descripción
Este proyecto es una aplicación web full-stack desarrollada con **Node.js**, **Express**, **EJS** y **MySQL**,
que implementa un sistema de **autentecación de ususarios**, **visualización del catálogo de películas** de la BD
**Sakila** y gestión personalizada de **lista de favoritos**.

# 🛠 Tecnologías usadas
Entorno Visual Studio Code
## Backend
- Node.js
- Express
- bcrypt
- express-session
- MySQL / MariaBD
- myqsl12
## Frontend
- EJS ( Embedded JacaScript Templates)
- HTML5
- CSS3 (archivo: '/public/css/styles.css')
## Base de datos
- MySSQL
- BD Sakila
- Tablas adicionales:
  - usuarios
  - favoritos
# 🗂 Estructura del proyecto
proyecto-final/

| 

├── public/

│ ├── css/

│ │ └── styles.css

│ ├── images/

│ └── js/

│

├── views/

│ ├── login.ejs

│ ├── registro.ejs

│ ├── peliculas.ejs

│ ├── favoritos.ejs

│ ├── layout.ejs

│ └── ...

│

├── routes/

│ ├── auth.js

│ ├── peliculas.js

│ └── favoritos.js

│
├── config/

│ └── database.js

│

├── controllers/

│

├── server.js

├── package.json

└── README.md

# ⚙ Instalación y configuración
## 1️⃣ Clonar el repositorio
git clone https://github.com/usuario/proyecto-final.git
cd proyecto-final
## 2️⃣ Instalar dependencias
En la terminal de Visual Studio Code: npm install
## 3️⃣ Configurar la BD
- Instalar o abrir XAMPP/MySQL
- Importar la BD Sakila
- Crear las tablas adicionales requeridas (DataBase/tablas_extra)
  
❗ Archivo de conexión: **/config/database.js/**
## 4️⃣ Ejecutar el servidor 
En la terminal de Visual Studio Code: npm start

✅ Servidor disponible en: **http://localhost:3000**

# 📄 Manual de usuario
Este sistema permite a los usuarios registrarse, iniciar sesión y gestionar su propia lista de películas favoritas 
basadas en el catálogo de la base de datos Sakila.
El objetivo es ofrecer una plataforma sencilla donde cada usuario pueda explorar películas y guardar sus preferidas.

Este manual explica paso a paso cómo usar cada función del sistema.
## 👤 Acceso al sistema
1. En el navegador, ingresa a la dirección del sistema: **http://localhost:3000/login**
2. Ingresa tu correo electrónico.
3. Ingresa tu contraseña.
4. Presiona el botón “Iniciar Sesión”.

✔ Si las credenciales son correctas:

Serás dirigido a tu panel o listado de películas.

❌ Si las credenciales no coinciden:

El sistema mostrará un mensaje indicando que los datos son inválidos.
### Crear una nueva cuenta (Registro)
Si no tienes cuenta:
- Haz clic en "Registrarse" desde la página de login.
  1. Completa el formulario:
     - Nombre completo
     - Correo electrónico
     - Contraseña
  2. Presiona “Crear Cuenta”.
  3. Tu contraseña será encriptada automáticamente para mayor seguridad.
     
## 🎬 Catálogo de películas
Una vez iniciada la sesión:
- Ve al menú principal.
- Selecciona “Películas” o accede directamente a /peliculas.
  
Aquí podrás:

- Ver todas las películas de la base de datos Sakila.
- Consultar detalles básicos de cada película.
- Agregar una película a tu lista de favoritos.
  
Cada tarjeta o fila de película tendrá un botón como:
⭐ Agregar a Favoritos

## ❤ Lista de favoritos y CRUD
Tu lista de favoritos es tu espacio personal donde guardas las películas que te gustan.

### Ver tu Lista de Favoritos
En el menú, selecciona “Mis Favoritos”.
Verás todas las películas que hayas marcado como favoritas.
### Agregar una Película a tus Favoritos
Desde el catálogo, selecciona la película que te interese.

Haz clic en el botón: **“Agregar a Favoritos”**

✔ La película aparecerá en tu lista personal.

⭕ Si intentas agregar una película que ya está en tu lista, el sistema mostrará un mensaje aviso (según la implementación).
### Editar un Favorito
Si el sistema permite agregar notas o editar información adicional para un favorito:
- Ve a Mis Favoritos.
- Busca la película que deseas modificar.
- Haz clic en “Editar”.
- Cambia los datos necesarios.
- Guarda los cambios con “Actualizar”.
### Eliminar una Película de tus Favoritos
Ingresa a Mis Favoritos
- Selecciona la película a eliminar.
- Haz clic en: **“Eliminar de Favoritos”**
- Confirma la acción si el sistema lo solicita.

✅ La película desaparecerá inmediatamente de la lista.
## 🔐 Seguridad y Sesiones
Para proteger tu cuenta:

❌ Si no has iniciado sesión, no podrás acceder a:
- Películas
- Favoritos
- Panel de usuario
- 
‼ Si intentas acceder directamente a esas rutas, el sistema te redirigirá al login.
## 🔒 Cerrar Sesión
- Localiza el botón **“Cerrar Sesión”** en el menú.
- Haz clic y serás redirigido automáticamente al login.

✅ Cerrar sesión elimina tu sesión activa y evita accesos no autorizados.
## Elaborado por Kevin Esteban Suarez Porras y María Paula Chávez Aguirre
