-- =====================================================================
--  BASE DE DATOS DEFINITIVA: gimnasio_db (GymLocator - MySQL / MariaDB)
--  3FN estricta:
--   - `usuarios` + `empleados` (personal interno: ENTRENADOR y ENCARGADO_TI)
--   - `membresias` + `membresias_usuario` (solo llaves) -> `reservas_clases`
--   - `categorias_rutina` + `rutinas` + `rutina_ejercicios`
--   - `rutinas_guardadas` y `sedes_favoritas` (favoritos por usuario)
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
DROP TRIGGER IF EXISTS trg_validar_reserva_insert;
DROP TRIGGER IF EXISTS trg_validar_reserva_update;
DROP TABLE IF EXISTS sedes_favoritas;
DROP TABLE IF EXISTS rutinas_guardadas;
DROP TABLE IF EXISTS rutina_ejercicios;
DROP TABLE IF EXISTS rutinas;
DROP TABLE IF EXISTS categorias_rutina;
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
  password          VARCHAR(255) NOT NULL,
  rol               ENUM('CLIENTE','ENTRENADOR','ENCARGADO_TI','ADMIN') NOT NULL DEFAULT 'CLIENTE',
  estado            TINYINT(1)   NOT NULL DEFAULT 1,
  intentos_fallidos TINYINT UNSIGNED NOT NULL DEFAULT 0,
  bloqueado         TINYINT(1)   NOT NULL DEFAULT 0,
  ultimo_acceso     DATETIME     NULL,
  created_at        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_usuario),
  UNIQUE KEY uq_usuario_email (email),
  UNIQUE KEY uq_usuario_doc (tipo_doc, num_doc)
) ENGINE=InnoDB;

CREATE TABLE empleados (
  id_empleado        INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_usuario         INT UNSIGNED NOT NULL,
  cargo              VARCHAR(50)  NOT NULL,
  especializacion    VARCHAR(80)  NULL,
  fecha_contratacion DATE         NOT NULL,
  estado             TINYINT(1)   NOT NULL DEFAULT 1,
  PRIMARY KEY (id_empleado),
  UNIQUE KEY uq_empleado_usuario (id_usuario),
  CONSTRAINT fk_empleado_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 2. SEDES Y SEDES FAVORITAS
-- =====================================================================

CREATE TABLE sedes (
  id_sede    SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre     VARCHAR(50)  NOT NULL,
  localidad  VARCHAR(50)  NOT NULL,
  admin_id   INT UNSIGNED NOT NULL,
  direccion  VARCHAR(80)  NOT NULL,
  telefono   VARCHAR(15)  NOT NULL,
  estado     TINYINT(1)   NOT NULL DEFAULT 1,
  PRIMARY KEY (id_sede),
  UNIQUE KEY uq_sede_nombre (nombre),
  UNIQUE KEY uq_sede_telefono (telefono),
  CONSTRAINT fk_sede_admin FOREIGN KEY (admin_id)
    REFERENCES usuarios (id_usuario) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE sedes_favoritas (
  id_usuario     INT UNSIGNED NOT NULL,
  id_sede        SMALLINT UNSIGNED NOT NULL,
  fecha_agregado TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_usuario, id_sede),
  CONSTRAINT fk_sf_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_sf_sede FOREIGN KEY (id_sede)
    REFERENCES sedes (id_sede) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 3. MEMBRESÍAS (Requisito para reservar clases)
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

-- Tabla puente pura (solo llaves): vincula al usuario con su membresía
CREATE TABLE membresias_usuario (
  id_membresia_usuario INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_usuario           INT UNSIGNED NOT NULL,
  id_membresia         SMALLINT UNSIGNED NOT NULL,
  PRIMARY KEY (id_membresia_usuario),
  UNIQUE KEY uq_usuario_membresia (id_usuario, id_membresia),
  CONSTRAINT fk_mu_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_mu_membresia FOREIGN KEY (id_membresia)
    REFERENCES membresias (id_membresia) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 4. CATÁLOGO DE CLASES, HORARIOS Y RESERVAS (Vía Membresía)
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
  id_empleado INT UNSIGNED NOT NULL,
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

-- La reserva conoce el horario y la membresía del usuario (sin repetir id_usuario)
CREATE TABLE reservas_clases (
  id_membresia_usuario INT UNSIGNED NOT NULL,
  id_horario           INT UNSIGNED NOT NULL,
  fecha_reserva        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  estado               ENUM('reservada','asistio','cancelada') NOT NULL DEFAULT 'reservada',
  PRIMARY KEY (id_membresia_usuario, id_horario),
  CONSTRAINT fk_rc_membresia_usuario FOREIGN KEY (id_membresia_usuario)
    REFERENCES membresias_usuario (id_membresia_usuario) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_rc_horario FOREIGN KEY (id_horario)
    REFERENCES horarios_clase (id_horario) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 5. RUTINAS DE ENTRENAMIENTO, EJERCICIOS Y RUTINAS GUARDADAS
-- =====================================================================

CREATE TABLE categorias_rutina (
  id_cat_rutina SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre        VARCHAR(40) NOT NULL,
  PRIMARY KEY (id_cat_rutina),
  UNIQUE KEY uq_cat_rutina_nombre (nombre)
) ENGINE=InnoDB;

CREATE TABLE rutinas (
  id_rutina     INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_cat_rutina SMALLINT UNSIGNED NOT NULL,
  nombre        VARCHAR(80)  NOT NULL,
  descripcion   VARCHAR(300) NOT NULL,
  nivel         ENUM('Principiante','Intermedio','Avanzado') NOT NULL DEFAULT 'Principiante',
  duracion_min  SMALLINT UNSIGNED NOT NULL,
  estado        TINYINT(1)   NOT NULL DEFAULT 1,
  PRIMARY KEY (id_rutina),
  UNIQUE KEY uq_rutina_nombre (nombre),
  CONSTRAINT chk_rutina_duracion CHECK (duracion_min > 0),
  CONSTRAINT fk_rutina_categoria FOREIGN KEY (id_cat_rutina)
    REFERENCES categorias_rutina (id_cat_rutina) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE rutina_ejercicios (
  id_ejercicio INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_rutina    INT UNSIGNED NOT NULL,
  nombre       VARCHAR(80) NOT NULL,
  series       TINYINT UNSIGNED NOT NULL,
  repeticiones VARCHAR(20) NOT NULL, -- Ej: '10-12' o '45 seg'
  descanso_seg SMALLINT UNSIGNED NOT NULL DEFAULT 60,
  orden        TINYINT UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (id_ejercicio),
  CONSTRAINT fk_re_rutina FOREIGN KEY (id_rutina)
    REFERENCES rutinas (id_rutina) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE rutinas_guardadas (
  id_usuario     INT UNSIGNED NOT NULL,
  id_rutina      INT UNSIGNED NOT NULL,
  fecha_guardado TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_usuario, id_rutina),
  CONSTRAINT fk_rg_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_rg_rutina FOREIGN KEY (id_rutina)
    REFERENCES rutinas (id_rutina) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 6. TRIGGERS DE REGLAS DE NEGOCIO
-- =====================================================================

DELIMITER //

-- 6.1 Valida entrenador activo y evita cruce de horarios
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

-- 6.2 Valida membresía vigente y cupos disponibles al crear una reserva
CREATE TRIGGER trg_validar_reserva_insert
BEFORE INSERT ON reservas_clases
FOR EACH ROW
BEGIN
  DECLARE v_cupo SMALLINT UNSIGNED;
  DECLARE v_ocupados INT;

  IF NOT EXISTS (
    SELECT 1
    FROM membresias_usuario mu
    INNER JOIN membresias m ON mu.id_membresia = m.id_membresia
    WHERE mu.id_membresia_usuario = NEW.id_membresia_usuario
      AND m.estado = 1
      AND CURDATE() BETWEEN m.fecha_inicio AND m.fecha_fin
  ) THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Se requiere una membresía activa y vigente para reservar clases';
  END IF;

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

-- 6.3 Revalida membresía y cupos si se reactiva una reserva cancelada
CREATE TRIGGER trg_validar_reserva_update
BEFORE UPDATE ON reservas_clases
FOR EACH ROW
BEGIN
  DECLARE v_cupo SMALLINT UNSIGNED;
  DECLARE v_ocupados INT;

  IF OLD.estado = 'cancelada' AND NEW.estado = 'reservada' THEN
    IF NOT EXISTS (
      SELECT 1
      FROM membresias_usuario mu
      INNER JOIN membresias m ON mu.id_membresia = m.id_membresia
      WHERE mu.id_membresia_usuario = NEW.id_membresia_usuario
        AND m.estado = 1
        AND CURDATE() BETWEEN m.fecha_inicio AND m.fecha_fin
    ) THEN
      SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Se requiere una membresía activa y vigente para reactivar la reserva';
    END IF;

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



--JOINS

--clases inscritas del usuario
  SELECT 
  r.id_horario, r.estado AS estado_reserva, r.fecha_reserva,
  m.nombre AS membresia_usada,
  c.nombre AS clase, s.nombre AS sede, s.localidad,
  h.fecha, h.hora_inicio, h.hora_fin
FROM reservas_clases r
INNER JOIN membresias_usuario mu ON r.id_membresia_usuario = mu.id_membresia_usuario
INNER JOIN membresias m ON mu.id_membresia = m.id_membresia
INNER JOIN horarios_clase h ON r.id_horario = h.id_horario
INNER JOIN clases c ON h.id_clase = c.id_clase
INNER JOIN sedes s ON h.id_sede = s.id_sede
WHERE mu.id_usuario = ?
ORDER BY h.fecha DESC, h.hora_inicio ASC;

--listado de rutinas
SELECT 
  ru.id_rutina, ru.nombre, ru.descripcion, ru.nivel, ru.duracion_min,
  cr.id_cat_rutina, cr.nombre AS categoria,
  COUNT(re.id_ejercicio) AS total_ejercicios
FROM rutinas ru
INNER JOIN categorias_rutina cr ON ru.id_cat_rutina = cr.id_cat_rutina
LEFT JOIN rutina_ejercicios re ON ru.id_rutina = re.id_rutina
WHERE ru.estado = 1
GROUP BY ru.id_rutina
ORDER BY ru.id_rutina ASC;