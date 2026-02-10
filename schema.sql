-- Leeshop MySQL schema + seed data

DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS banners;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  slug VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE banners (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kicker VARCHAR(120) NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  cta_text VARCHAR(80) NOT NULL,
  category_id INT NOT NULL,
  bg VARCHAR(255) NOT NULL,
  image_url VARCHAR(255)
);

CREATE TABLE products (
  id VARCHAR(20) PRIMARY KEY,
  category_id INT NOT NULL,
  name VARCHAR(120) NOT NULL,
  brand VARCHAR(80) NOT NULL,
  price INT NOT NULL,
  emoji VARCHAR(10),
  description VARCHAR(120),
  featured TINYINT(1) NOT NULL DEFAULT 0,
  image_1 VARCHAR(255),
  image_2 VARCHAR(255),
  image_3 VARCHAR(255),
  storage VARCHAR(120),
  `condition` VARCHAR(120),
  size VARCHAR(80),
  color VARCHAR(80),
  warranty VARCHAR(120),
  network VARCHAR(120)
);
