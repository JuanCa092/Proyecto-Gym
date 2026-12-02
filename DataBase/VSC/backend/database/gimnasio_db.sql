-- =====================================================================
--  BASE DE DATOS DEFINITIVA: gimnasio_db (GymLocator - MySQL / MariaDB)
--  Ajustada según revisión:
--   - `usuarios`: datos generales + columna `rol` directa
--   - `empleados`: extensión laboral para ENTRENADOR y ENCARGADO_TI
--   - `membresias`: contiene fechas de vigencia y estado
--   - `membresias_usuario`: tabla intermedia pura (solo llaves foráneas)
-- =====================================================================

CREATE DATABASE IF NOT EXISTS gimnasio_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE gimnasio_db;

-- ---------------------------------------------------------------------
-- LIMPIEZA INICIAL
-- ---------------------------------------------------------------------
SET FOREIGN_KEY_CHECKS = 0;
DROP TRIGGER IF EXISTS trg_validar_horario_entrenador;
DROP TRIGGER IF EXISTS trg_validar_cupo_insert;
DROP TRIGGER IF EXISTS trg_validar_cupo_update;
DROP TABLE IF EXISTS reservas_clases;
DROP TABLE IF EXISTS horarios_clase;
DROP TABLE IF EXISTS clases;
DROP TABLE IF EXISTS tipo_categorias;
DROP TABLE IF EXISTS membresias_usuario;
DROP TABLE IF EXISTS membresias;
DROP TABLE IF EXISTS sedes;
DROP TABLE IF EXISTS empleados;
DROP TABLE IF EXISTS usuarios;
SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================================
-- 1. USUARIOS Y EMPLEADOS
-- =====================================================================

CREATE TABLE usuarios (
  id_usuario        INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre            VARCHAR(50)  NOT NULL,
  apellido          VARCHAR(50)  NOT NULL,
  tipo_doc          ENUM('CC','CE','TI','PAS','NIT') NOT NULL DEFAULT 'CC',
  num_doc           VARCHAR(20)  NOT NULL,
  email             VARCHAR(100) NOT NULL,
  telefono          VARCHAR(15)  NOT NULL,
  password          VARCHAR(255) NOT NULL, -- Hash bcrypt generado en Node.js
  rol               ENUM('CLIENTE','ENTRENADOR','ENCARGADO_TI','ADMIN') NOT NULL DEFAULT 'CLIENTE',
  estado            TINYINT(1)   NOT NULL DEFAULT 1, -- 1 = activo, 0 = inactivo
  intentos_fallidos TINYINT UNSIGNED NOT NULL DEFAULT 0,
  bloqueado         TINYINT(1)   NOT NULL DEFAULT 0, -- 1 = bloqueado tras 3 fallos
  ultimo_acceso     DATETIME     NULL,
  created_at        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_usuario),
  UNIQUE KEY uq_usuario_email (email),
  UNIQUE KEY uq_usuario_doc (tipo_doc, num_doc)
) ENGINE=InnoDB;

-- Tabla exclusiva para personal interno (Entrenadores y Encargados de TIC)
CREATE TABLE empleados (
  id_empleado        INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_usuario         INT UNSIGNED NOT NULL,
  cargo              VARCHAR(50)  NOT NULL, -- Ej: 'Entrenador Personal', 'Soporte TIC'
  especializacion    VARCHAR(80)  NULL,     -- Ej: 'Musculación y Funcional', 'Redes y Sistemas'
  fecha_contratacion DATE         NOT NULL,
  estado             TINYINT(1)   NOT NULL DEFAULT 1,
  PRIMARY KEY (id_empleado),
  UNIQUE KEY uq_empleado_usuario (id_usuario),
  CONSTRAINT fk_empleado_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 2. SEDES
-- =====================================================================

CREATE TABLE sedes (
  id_sede    SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre     VARCHAR(50)  NOT NULL,
  localidad  VARCHAR(50)  NOT NULL, -- Ej: Suba, Chapinero, Engativá
  admin_id   INT UNSIGNED NOT NULL, -- Usuario administrador responsable
  direccion  VARCHAR(80)  NOT NULL,
  telefono   VARCHAR(15)  NOT NULL,
  estado     TINYINT(1)   NOT NULL DEFAULT 1,
  PRIMARY KEY (id_sede),
  UNIQUE KEY uq_sede_nombre (nombre),
  UNIQUE KEY uq_sede_telefono (telefono),
  CONSTRAINT fk_sede_admin FOREIGN KEY (admin_id)
    REFERENCES usuarios (id_usuario) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- =====================================================================
-- 3. CATÁLOGO DE CLASES, HORARIOS Y RESERVAS
-- =====================================================================

CREATE TABLE tipo_categorias (
  id_tipo_cat SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre      VARCHAR(50) NOT NULL,
  PRIMARY KEY (id_tipo_cat),
  UNIQUE KEY uq_nom_cat (nombre)
) ENGINE=InnoDB;

CREATE TABLE clases (
  id_clase    SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre      VARCHAR(50)  NOT NULL,
  descripcion VARCHAR(200) NULL,
  id_tipo_cat SMALLINT UNSIGNED NOT NULL,
  estado      TINYINT(1)   NOT NULL DEFAULT 1,
  PRIMARY KEY (id_clase),
  UNIQUE KEY uq_clase_nombre (nombre),
  CONSTRAINT fk_clase_categoria FOREIGN KEY (id_tipo_cat)
    REFERENCES tipo_categorias (id_tipo_cat) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE horarios_clase (
  id_horario  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_clase    SMALLINT UNSIGNED NOT NULL,
  id_sede     SMALLINT UNSIGNED NOT NULL,
  id_empleado INT UNSIGNED NOT NULL, -- Referencia directa a empleados(id_empleado)
  fecha       DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin    TIME NOT NULL,
  num_cupo    SMALLINT UNSIGNED NOT NULL,
  estado      ENUM('activa','cancelada','finalizada') NOT NULL DEFAULT 'activa',
  PRIMARY KEY (id_horario),
  CONSTRAINT chk_horario_cupo  CHECK (num_cupo > 0),
  CONSTRAINT chk_horario_horas CHECK (hora_fin > hora_inicio),
  CONSTRAINT fk_hc_clase FOREIGN KEY (id_clase)
    REFERENCES clases (id_clase) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_hc_sede FOREIGN KEY (id_sede)
    REFERENCES sedes (id_sede) ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_hc_empleado FOREIGN KEY (id_empleado)
    REFERENCES empleados (id_empleado) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE reservas_clases (
  id_usuario    INT UNSIGNED NOT NULL,
  id_horario    INT UNSIGNED NOT NULL,
  fecha_reserva TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  estado        ENUM('reservada','asistio','cancelada') NOT NULL DEFAULT 'reservada',
  PRIMARY KEY (id_usuario, id_horario),
  CONSTRAINT fk_rc_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_rc_horario FOREIGN KEY (id_horario)
    REFERENCES horarios_clase (id_horario) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 4. MEMBRESÍAS (Información completa en `membresias` y FKs puras en `membresias_usuario`)
-- =====================================================================

CREATE TABLE membresias (
  id_membresia    SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre          VARCHAR(30) NOT NULL,
  limite_reservas SMALLINT UNSIGNED NOT NULL,
  descuento       DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  valor           DECIMAL(10,2) NOT NULL,
  categoria       VARCHAR(20) NULL,
  fecha_inicio    DATE NOT NULL,
  fecha_fin       DATE NOT NULL,
  estado          TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (id_membresia),
  UNIQUE KEY uq_nom_membresia (nombre),
  CONSTRAINT chk_memb_desc  CHECK (descuento BETWEEN 0 AND 100),
  CONSTRAINT chk_memb_fecha CHECK (fecha_fin >= fecha_inicio)
) ENGINE=InnoDB;

CREATE TABLE membresias_usuario (
  id_membresia SMALLINT UNSIGNED NOT NULL,
  id_usuario   INT UNSIGNED NOT NULL,
  PRIMARY KEY (id_membresia, id_usuario),
  CONSTRAINT fk_mu_membresia FOREIGN KEY (id_membresia)
    REFERENCES membresias (id_membresia) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_mu_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 5. TRIGGERS DE REGLAS DE NEGOCIO
-- =====================================================================

DELIMITER //

-- 5.1 Verifica que el empleado asignado esté activo, tenga rol ENTRENADOR y no tenga cruce de horario
CREATE TRIGGER trg_validar_horario_entrenador
BEFORE INSERT ON horarios_clase
FOR EACH ROW
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM empleados e
    INNER JOIN usuarios u ON e.id_usuario = u.id_usuario
    WHERE e.id_empleado = NEW.id_empleado
      AND e.estado = 1
      AND u.estado = 1
      AND u.rol = 'ENTRENADOR'
  ) THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'El empleado asignado no está activo o no tiene el rol ENTRENADOR';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM horarios_clase
    WHERE id_empleado = NEW.id_empleado
      AND fecha = NEW.fecha
      AND estado = 'activa'
      AND (NEW.hora_inicio < hora_fin AND NEW.hora_fin > hora_inicio)
  ) THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'El entrenador ya tiene otra clase asignada en ese rango de horas';
  END IF;
END //

-- 5.2 Valida cupos disponibles al crear una reserva
CREATE TRIGGER trg_validar_cupo_insert
BEFORE INSERT ON reservas_clases
FOR EACH ROW
BEGIN
  DECLARE v_cupo SMALLINT UNSIGNED;
  DECLARE v_ocupados INT;

  SELECT num_cupo INTO v_cupo
    FROM horarios_clase
   WHERE id_horario = NEW.id_horario;

  SELECT COUNT(*) INTO v_ocupados
    FROM reservas_clases
   WHERE id_horario = NEW.id_horario
     AND estado <> 'cancelada';

  IF v_ocupados >= v_cupo THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Este horario ya no tiene cupos disponibles';
  END IF;
END //

-- 5.3 Valida cupos si se reactiva una reserva previamente cancelada
CREATE TRIGGER trg_validar_cupo_update
BEFORE UPDATE ON reservas_clases
FOR EACH ROW
BEGIN
  DECLARE v_cupo SMALLINT UNSIGNED;
  DECLARE v_ocupados INT;

  IF OLD.estado = 'cancelada' AND NEW.estado = 'reservada' THEN
    SELECT num_cupo INTO v_cupo
      FROM horarios_clase
     WHERE id_horario = NEW.id_horario;

    SELECT COUNT(*) INTO v_ocupados
      FROM reservas_clases
     WHERE id_horario = NEW.id_horario
       AND estado <> 'cancelada';

    IF v_ocupados >= v_cupo THEN
      SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Este horario ya no tiene cupos disponibles';
    END IF;
  END IF;
END //

DELIMITER ;

-- JOINS 
SELECT 
  h.id_horario,
  c.nombre AS clase,
  c.descripcion,
  tc.nombre AS categoria,
  s.nombre AS sede,
  s.localidad,
  s.direccion,
  CONCAT(u.nombre, ' ', u.apellido) AS entrenador,
  e.especializacion,
  h.fecha,
  h.hora_inicio,
  h.hora_fin,
  h.num_cupo,
  (h.num_cupo - COUNT(r.id_usuario)) AS cupos_disponibles
FROM horarios_clase h
INNER JOIN clases c ON h.id_clase = c.id_clase
INNER JOIN tipo_categorias tc ON c.id_tipo_cat = tc.id_tipo_cat
INNER JOIN sedes s ON h.id_sede = s.id_sede
INNER JOIN empleados e ON h.id_empleado = e.id_empleado
INNER JOIN usuarios u ON e.id_usuario = u.id_usuario
LEFT JOIN reservas_clases r 
  ON h.id_horario = r.id_horario AND r.estado <> 'cancelada'
WHERE h.estado = 'activa' 
  AND h.fecha >= CURDATE()
GROUP BY h.id_horario
ORDER BY h.fecha ASC, h.hora_inicio ASC;

SELECT 
  r.id_horario,
  r.estado AS estado_reserva,
  r.fecha_reserva,
  c.nombre AS clase,
  tc.nombre AS categoria,
  s.nombre AS sede,
  s.localidad,
  s.direccion,
  CONCAT(u.nombre, ' ', u.apellido) AS entrenador,
  h.fecha,
  h.hora_inicio,
  h.hora_fin
FROM reservas_clases r
INNER JOIN horarios_clase h ON r.id_horario = h.id_horario
INNER JOIN clases c ON h.id_clase = c.id_clase
INNER JOIN tipo_categorias tc ON c.id_tipo_cat = tc.id_tipo_cat
INNER JOIN sedes s ON h.id_sede = s.id_sede
INNER JOIN empleados e ON h.id_empleado = e.id_empleado
INNER JOIN usuarios u ON e.id_usuario = u.id_usuario
WHERE r.id_usuario = ?
ORDER BY h.fecha DESC, h.hora_inicio ASC;

SELECT 
  m.id_membresia,
  m.nombre,
  m.limite_reservas,
  m.descuento,
  m.valor,
  m.categoria,
  m.fecha_inicio,
  m.fecha_fin,
  m.estado
FROM membresias_usuario mu
INNER JOIN membresias m ON mu.id_membresia = m.id_membresia
WHERE mu.id_usuario = ? 
  AND m.estado = 1;

  SELECT 
  u.id_usuario,
  u.nombre,
  u.apellido,
  u.num_doc,
  u.email,
  u.telefono,
  m.nombre AS plan
FROM membresias_usuario mu
INNER JOIN usuarios u ON mu.id_usuario = u.id_usuario
INNER JOIN membresias m ON mu.id_membresia = m.id_membresia
WHERE m.id_membresia = ?;

SELECT 
  h.id_horario,
  c.nombre AS clase,
  s.nombre AS sede,
  s.localidad,
  h.fecha,
  h.hora_inicio,
  h.hora_fin,
  h.num_cupo,
  COUNT(r.id_usuario) AS inscritos,
  h.estado
FROM horarios_clase h
INNER JOIN empleados e ON h.id_empleado = e.id_empleado
INNER JOIN clases c ON h.id_clase = c.id_clase
INNER JOIN sedes s ON h.id_sede = s.id_sede
LEFT JOIN reservas_clases r 
  ON h.id_horario = r.id_horario AND r.estado <> 'cancelada'
WHERE e.id_usuario = ?
GROUP BY h.id_horario
ORDER BY h.fecha ASC, h.hora_inicio ASC;

SELECT 
  e.id_empleado,
  u.id_usuario,
  u.nombre,
  u.apellido,
  u.tipo_doc,
  u.num_doc,
  u.email,
  u.telefono,
  u.rol,
  e.cargo,
  e.especializacion,
  e.fecha_contratacion,
  e.estado
FROM empleados e
INNER JOIN usuarios u ON e.id_usuario = u.id_usuario
WHERE u.estado = 1;

SELECT 
  s.id_sede,
  s.nombre AS sede,
  s.localidad,
  s.direccion,
  s.telefono,
  s.estado,
  u.id_usuario AS admin_id,
  CONCAT(u.nombre, ' ', u.apellido) AS administrador,
  u.email AS correo_admin
FROM sedes s
INNER JOIN usuarios u ON s.admin_id = u.id_usuario;

SELECT 
  c.id_clase,
  c.nombre AS clase,
  c.descripcion,
  c.estado,
  tc.id_tipo_cat,
  tc.nombre AS categoria
FROM clases c
INNER JOIN tipo_categorias tc ON c.id_tipo_cat = tc.id_tipo_cat
WHERE c.estado = 1;