-- Datos de prueba. Ejecutar después de arrancar el backend (crea tablas y columnas).
-- Se puede repetir: no duplica filas y completa categoría e imagen donde falten.
SET NAMES utf8mb4;

INSERT IGNORE INTO categories (nombre) VALUES
('Computadoras'), ('Periféricos'), ('Monitores'), ('Audio'), ('Wearables');

CREATE TEMPORARY TABLE seed_products (
  nombre VARCHAR(100), precio DECIMAL(10,2), descripcion TEXT,
  categoria VARCHAR(60), imagen VARCHAR(500)
) CHARACTER SET utf8mb4;

INSERT INTO seed_products VALUES
('Laptop Lenovo IdeaPad 5', 2899.00, 'Ryzen 7, 16 GB de RAM y SSD de 512 GB', 'Computadoras', '/images/categories/computadoras.svg'),
('Mouse Logitech MX Master 3S', 399.90, 'Mouse inalámbrico ergonómico de 8000 DPI', 'Periféricos', '/images/categories/perifericos.svg'),
('Teclado mecánico Redragon Kumara', 159.00, 'Formato TKL con switches rojos', 'Periféricos', '/images/categories/perifericos.svg'),
('Monitor LG UltraGear 24"', 699.00, 'Panel IPS Full HD de 144 Hz', 'Monitores', '/images/categories/monitores.svg'),
('Audífonos Sony WH-CH720N', 449.00, 'Bluetooth con cancelación de ruido', 'Audio', '/images/categories/audio.svg'),
('Webcam Logitech C920', 279.50, 'Video Full HD 1080p con micrófono estéreo', 'Periféricos', '/images/categories/perifericos.svg'),
('Smartwatch Xiaomi Mi Band 8 Pro', 229.90, 'Nueva versión con pantalla más grande', 'Wearables', '/images/categories/wearables.svg');

INSERT INTO products (nombre, precio, descripcion, createdAt, updatedAt)
SELECT s.nombre, s.precio, s.descripcion, NOW(), NOW() FROM seed_products s
WHERE NOT EXISTS (SELECT 1 FROM products p WHERE p.nombre = s.nombre);

UPDATE products p
JOIN seed_products s ON s.nombre = p.nombre
JOIN categories c ON c.nombre = s.categoria
SET p.categoryId = COALESCE(p.categoryId, c.id),
    p.imageUrl = COALESCE(p.imageUrl, s.imagen);

DROP TEMPORARY TABLE seed_products;
