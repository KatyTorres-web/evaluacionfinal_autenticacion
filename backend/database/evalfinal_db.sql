-- =====================================================================
-- Base de datos: evalfinal_db  (Evaluación Final - Desarrollo de Aplicaciones Web)
-- Tablas: usuarios (login JWT) y estudiantes (CRUD)
-- Ejecutar en MySQL 8 / MariaDB (phpMyAdmin > Importar, o MySQL Workbench)
-- Se puede ejecutar varias veces sin duplicar datos.
-- =====================================================================

CREATE DATABASE IF NOT EXISTS evalfinal_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE evalfinal_db;

-- ---------------------------------------------------------------------
-- Tabla de usuarios del sistema (contraseña cifrada con BCrypt)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS usuarios (
  id        BIGINT       NOT NULL AUTO_INCREMENT,
  username  VARCHAR(50)  NOT NULL,
  password  VARCHAR(255) NOT NULL,
  nombre    VARCHAR(100) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT uk_usuarios_username UNIQUE (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- Tabla de estudiantes (entidad Estudiante)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS estudiantes (
  id                  BIGINT       NOT NULL AUTO_INCREMENT,
  codigo              VARCHAR(20)  NOT NULL,
  dni                 VARCHAR(8)   NOT NULL,
  nombres             VARCHAR(100) NOT NULL,
  apellidos           VARCHAR(100) NOT NULL,
  correo_electronico  VARCHAR(120) NOT NULL,
  carrera_profesional VARCHAR(120) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT uk_estudiantes_codigo UNIQUE (codigo),
  CONSTRAINT uk_estudiantes_dni    UNIQUE (dni),
  CONSTRAINT uk_estudiantes_correo UNIQUE (correo_electronico)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- Usuarios de prueba
--   admin / Admin2026  |  camilda / Camilda2026  |  katherine / Katherine2026
-- ---------------------------------------------------------------------
INSERT IGNORE INTO usuarios (username, password, nombre) VALUES
  ('admin',     '$2a$10$gUcK8jvWoAE/NYqUfGfWpO14IFqJM1MxyRcPUK6c.wnkOE9o3Ib42', 'Administrador'),
  ('camilda',   '$2a$10$L58C490YYP2aGRsPLqNxFOnP62fZJZpJNEOzLGB64qnQxkGO56bhe', 'Camilda Ramos Tacza'),
  ('katherine', '$2a$10$Q8kej.EtPnOb/1ARjK1rWe93MqzGolNPz1p/zcodVSgk4ZbLsVF2y', 'Katherine Torres Ambrosio');

-- ---------------------------------------------------------------------
-- Estudiantes de prueba
-- ---------------------------------------------------------------------
INSERT IGNORE INTO estudiantes (codigo, dni, nombres, apellidos, correo_electronico, carrera_profesional) VALUES
  ('2021100123', '71234567', 'Katherine Medally', 'Torres Ambrosio', 'ktorres@uncp.edu.pe',  'Ingeniería de Sistemas'),
  ('2021100456', '72345678', 'Camilda',           'Ramos Tacza',     'cramos@uncp.edu.pe',   'Ingeniería de Sistemas'),
  ('2022200789', '73456789', 'Luis Alberto',      'Quispe Mamani',   'lquispe@uncp.edu.pe',  'Ingeniería Civil'),
  ('2022300112', '74567890', 'María Fernanda',    'Huamán Rojas',    'mhuaman@uncp.edu.pe',  'Administración de Empresas'),
  ('2023100345', '75678901', 'Jorge Luis',        'Paucar Inga',     'jpaucar@uncp.edu.pe',  'Contabilidad');