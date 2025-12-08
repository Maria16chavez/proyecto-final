CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Crear tabla de favoritos si no existe
CREATE TABLE IF NOT EXISTS user_favorites (
    user_id INT,
    film_id INT,
    added_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, film_id),
    FOREIGN KEY (user_id) REFERENCES usuarios(user_id),
    FOREIGN KEY (film_id) REFERENCES film(film_id)
);

-- Agregar película a favoritos
INSERT INTO user_favorites (user_id, film_id) VALUES (?, ?);
