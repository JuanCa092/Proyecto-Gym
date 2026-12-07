
-- --------------------------------------------------------
-- 1. USUARIOS Y EMPLEADOS
-- --------------------------------------------------------

CREATE TABLE `usuarios` (
  `id_usuario` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `apellido` varchar(50) NOT NULL,
  `tipo_doc` enum('CC','CE','TI','PAS','NIT') NOT NULL DEFAULT 'CC',
  `num_doc` varchar(20) NOT NULL,
  `email` varchar(100) NOT NULL,
  `telefono` varchar(15) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol` enum('CLIENTE','ENTRENADOR','ENCARGADO_TI','ADMIN') NOT NULL DEFAULT 'CLIENTE',
  `estado` tinyint(1) NOT NULL DEFAULT 1,
  `intentos_fallidos` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  `bloqueado` tinyint(1) NOT NULL DEFAULT 0,
  `ultimo_acceso` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_usuario`),
  UNIQUE KEY `uq_usuario_email` (`email`),
  UNIQUE KEY `uq_usuario_doc` (`tipo_doc`,`num_doc`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `usuarios` (`id_usuario`, `nombre`, `apellido`, `tipo_doc`, `num_doc`, `email`, `telefono`, `password`, `rol`, `estado`, `intentos_fallidos`, `bloqueado`, `ultimo_acceso`, `created_at`) VALUES
(1, 'Admin', 'GymLocator', 'CC', '1000000001', 'admin@gymlocator.com', '3000000001', '$2b$10$cvPvZGtDGqRp0cus5q0an.f8IQuONUIEFJ2ndVcH5Lmc0zO5kzKda', 'ADMIN', 1, 0, 0, '2026-12-04 16:02:13', '2026-12-04 20:31:02');

CREATE TABLE `empleados` (
  `id_empleado` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `id_usuario` int(10) UNSIGNED NOT NULL,
  `cargo` varchar(50) NOT NULL,
  `especializacion` varchar(80) DEFAULT NULL,
  `fecha_contratacion` date NOT NULL,
  `estado` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_empleado`),
  UNIQUE KEY `uq_empleado_usuario` (`id_usuario`),
  CONSTRAINT `fk_empleado_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `empleados` (`id_empleado`, `id_usuario`, `cargo`, `especializacion`, `fecha_contratacion`, `estado`) VALUES
(1, 1, 'Administrador General', 'Todas las especialidades', '2026-12-04', 1);

-- --------------------------------------------------------
-- 2. SEDES Y LOCALIDADES
-- --------------------------------------------------------

CREATE TABLE `localidades` (
  `id_localidad` smallint(5) UNSIGNED NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  PRIMARY KEY (`id_localidad`),
  UNIQUE KEY `uq_localidad_nombre` (`nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `sedes` (
  `id_sede` smallint(5) UNSIGNED NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `id_localidad` smallint(5) UNSIGNED NOT NULL,
  `id_empleado` int(10) UNSIGNED NOT NULL,
  `direccion` varchar(80) NOT NULL,
  `telefono` varchar(15) NOT NULL,
  `estado` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_sede`),
  UNIQUE KEY `uq_sede_nombre` (`nombre`),
  UNIQUE KEY `uq_sede_telefono` (`telefono`),
  KEY `fk_sede_localidad` (`id_localidad`),
  KEY `fk_sede_empleado` (`id_empleado`),
  CONSTRAINT `fk_sede_localidad` FOREIGN KEY (`id_localidad`) REFERENCES `localidades` (`id_localidad`) ON UPDATE CASCADE,
  CONSTRAINT `fk_sede_empleado` FOREIGN KEY (`id_empleado`) REFERENCES `empleados` (`id_empleado`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------
-- 3. CLASES Y HORARIOS
-- --------------------------------------------------------

CREATE TABLE `tipo_categorias` (
  `id_tipo_cat` smallint(5) UNSIGNED NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  PRIMARY KEY (`id_tipo_cat`),
  UNIQUE KEY `uq_nom_cat` (`nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `clases` (
  `id_clase` smallint(5) UNSIGNED NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `descripcion` varchar(200) DEFAULT NULL,
  `id_tipo_cat` smallint(5) UNSIGNED NOT NULL,
  `estado` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_clase`),
  UNIQUE KEY `uq_clase_nombre` (`nombre`),
  KEY `fk_clase_categoria` (`id_tipo_cat`),
  CONSTRAINT `fk_clase_categoria` FOREIGN KEY (`id_tipo_cat`) REFERENCES `tipo_categorias` (`id_tipo_cat`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `horarios_clase` (
  `id_horario` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `id_clase` smallint(5) UNSIGNED NOT NULL,
  `id_sede` smallint(5) UNSIGNED NOT NULL,
  `id_empleado` int(10) UNSIGNED NOT NULL,
  `fecha` date NOT NULL,
  `hora_inicio` time NOT NULL,
  `hora_fin` time NOT NULL,
  `num_cupo` smallint(5) UNSIGNED NOT NULL,
  `estado` enum('activa','cancelada','finalizada') NOT NULL DEFAULT 'activa',
  PRIMARY KEY (`id_horario`),
  KEY `fk_hc_clase` (`id_clase`),
  KEY `fk_hc_sede` (`id_sede`),
  KEY `fk_hc_empleado` (`id_empleado`),
  CONSTRAINT `chk_hc_horas` CHECK (`hora_fin` > `hora_inicio`),
  CONSTRAINT `chk_hc_cupo` CHECK (`num_cupo` > 0),
  CONSTRAINT `fk_hc_clase` FOREIGN KEY (`id_clase`) REFERENCES `clases` (`id_clase`) ON UPDATE CASCADE,
  CONSTRAINT `fk_hc_sede` FOREIGN KEY (`id_sede`) REFERENCES `sedes` (`id_sede`) ON UPDATE CASCADE,
  CONSTRAINT `fk_hc_empleado` FOREIGN KEY (`id_empleado`) REFERENCES `empleados` (`id_empleado`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------
-- 4. MEMBRESÍAS Y RESERVAS
-- --------------------------------------------------------

CREATE TABLE `membresias` (
  `id_membresia` smallint(5) UNSIGNED NOT NULL AUTO_INCREMENT,
  `nombre` varchar(30) NOT NULL,
  `duracion_dias` smallint(5) UNSIGNED NOT NULL,
  `limite_reservas` smallint(5) UNSIGNED NOT NULL,
  `descuento` decimal(5,2) NOT NULL DEFAULT 0.00,
  `valor` decimal(10,2) NOT NULL,
  `categoria` varchar(20) DEFAULT NULL,
  `estado` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_membresia`),
  UNIQUE KEY `uq_nom_membresia` (`nombre`),
  CONSTRAINT `chk_membresia_duracion` CHECK (`duracion_dias` > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `membresias_usuario` (
  `id_membresia_usuario` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `id_usuario` int(10) UNSIGNED NOT NULL,
  `id_membresia` smallint(5) UNSIGNED NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date NOT NULL,
  `precio_pagado` decimal(10,2) NOT NULL,
  `estado` enum('activa','vencida','cancelada') NOT NULL DEFAULT 'activa',
  PRIMARY KEY (`id_membresia_usuario`),
  KEY `fk_mu_usuario` (`id_usuario`),
  KEY `fk_mu_membresia` (`id_membresia`),
  CONSTRAINT `chk_mu_fechas` CHECK (`fecha_fin` >= `fecha_inicio`),
  CONSTRAINT `fk_mu_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_mu_membresia` FOREIGN KEY (`id_membresia`) REFERENCES `membresias` (`id_membresia`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `reservas_clases` (
  `id_membresia_usuario` int(10) UNSIGNED NOT NULL,
  `id_horario` int(10) UNSIGNED NOT NULL,
  `fecha_reserva` timestamp NOT NULL DEFAULT current_timestamp(),
  `estado` enum('reservada','asistio','cancelada') NOT NULL DEFAULT 'reservada',
  PRIMARY KEY (`id_membresia_usuario`,`id_horario`),
  KEY `fk_rc_horario` (`id_horario`),
  CONSTRAINT `fk_rc_membresia_usuario` FOREIGN KEY (`id_membresia_usuario`) REFERENCES `membresias_usuario` (`id_membresia_usuario`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_rc_horario` FOREIGN KEY (`id_horario`) REFERENCES `horarios_clase` (`id_horario`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------
-- 5. RUTINAS Y EJERCICIOS (NORMALIZADO 1FN)
-- --------------------------------------------------------

CREATE TABLE `categorias_rutina` (
  `id_cat_rutina` smallint(5) UNSIGNED NOT NULL AUTO_INCREMENT,
  `nombre` varchar(40) NOT NULL,
  PRIMARY KEY (`id_cat_rutina`),
  UNIQUE KEY `uq_cat_rutina_nombre` (`nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `rutinas` (
  `id_rutina` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `id_cat_rutina` smallint(5) UNSIGNED NOT NULL,
  `nombre` varchar(80) NOT NULL,
  `descripcion` varchar(300) NOT NULL,
  `nivel` enum('Principiante','Intermedio','Avanzado') NOT NULL DEFAULT 'Principiante',
  `duracion_min` smallint(5) UNSIGNED NOT NULL,
  `estado` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_rutina`),
  UNIQUE KEY `uq_rutina_nombre` (`nombre`),
  KEY `fk_rutina_categoria` (`id_cat_rutina`),
  CONSTRAINT `fk_rutina_categoria` FOREIGN KEY (`id_cat_rutina`) REFERENCES `categorias_rutina` (`id_cat_rutina`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `ejercicios` (
  `id_ejercicio` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `nombre` varchar(80) NOT NULL,
  `grupo_muscular` varchar(50) NOT NULL,
  `descripcion` varchar(250) DEFAULT NULL,
  `estado` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_ejercicio`),
  UNIQUE KEY `uq_ejercicio_nombre` (`nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `rutina_ejercicios` (
  `id_rutina` int(10) UNSIGNED NOT NULL,
  `id_ejercicio` int(10) UNSIGNED NOT NULL,
  `series` tinyint(3) UNSIGNED NOT NULL DEFAULT 3,
  `repeticiones` varchar(30) NOT NULL,
  `descanso_seg` smallint(5) UNSIGNED NOT NULL DEFAULT 60,
  `orden` tinyint(3) UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_rutina`,`id_ejercicio`),
  KEY `fk_re_ejercicio` (`id_ejercicio`),
  CONSTRAINT `fk_re_rutina` FOREIGN KEY (`id_rutina`) REFERENCES `rutinas` (`id_rutina`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_re_ejercicio` FOREIGN KEY (`id_ejercicio`) REFERENCES `ejercicios` (`id_ejercicio`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `usuario_rutinas` (
  `id_usuario` int(10) UNSIGNED NOT NULL,
  `id_rutina` int(10) UNSIGNED NOT NULL,
  PRIMARY KEY (`id_usuario`,`id_rutina`),
  KEY `fk_ur_rutina` (`id_rutina`),
  CONSTRAINT `fk_ur_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_ur_rutina` FOREIGN KEY (`id_rutina`) REFERENCES `rutinas` (`id_rutina`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------
-- 6. DISPARADORES (TRIGGERS) DE INTEGRIDAD
-- --------------------------------------------------------

DELIMITER $$

CREATE TRIGGER `trg_validar_horario_entrenador_insert` BEFORE INSERT ON `horarios_clase` FOR EACH ROW BEGIN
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

  IF NEW.estado = 'activa' AND EXISTS (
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
END$$

CREATE TRIGGER `trg_validar_horario_entrenador_update` BEFORE UPDATE ON `horarios_clase` FOR EACH ROW BEGIN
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

  IF NEW.estado = 'activa' AND EXISTS (
    SELECT 1
    FROM horarios_clase
    WHERE id_horario <> NEW.id_horario
      AND id_empleado = NEW.id_empleado
      AND fecha = NEW.fecha
      AND estado = 'activa'
      AND (NEW.hora_inicio < hora_fin AND NEW.hora_fin > hora_inicio)
  ) THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'El entrenador ya tiene otra clase asignada en ese rango de horas';
  END IF;
END$$

CREATE TRIGGER `trg_validar_reserva_insert` BEFORE INSERT ON `reservas_clases` FOR EACH ROW BEGIN
  DECLARE v_cupo SMALLINT UNSIGNED;
  DECLARE v_ocupados INT;
  DECLARE v_limite SMALLINT UNSIGNED;
  DECLARE v_reservas_usuario INT;

  IF NOT EXISTS (
    SELECT 1
    FROM horarios_clase
    WHERE id_horario = NEW.id_horario
      AND estado = 'activa'
  ) THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'No es posible reservar en un horario cancelado o finalizado';
  END IF;

  SELECT m.limite_reservas INTO v_limite
  FROM membresias_usuario mu
  INNER JOIN membresias m ON mu.id_membresia = m.id_membresia
  WHERE mu.id_membresia_usuario = NEW.id_membresia_usuario
    AND mu.estado = 'activa'
    AND m.estado = 1
    AND CURDATE() BETWEEN mu.fecha_inicio AND mu.fecha_fin
  LIMIT 1;

  IF v_limite IS NULL THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Se requiere una membresía activa y vigente para reservar clases';
  END IF;

  -- Verifica el límite de reservas no canceladas dentro de la vigencia de la membresía
  SELECT COUNT(*) INTO v_reservas_usuario
  FROM reservas_clases
  WHERE id_membresia_usuario = NEW.id_membresia_usuario
    AND estado <> 'cancelada';

  IF v_reservas_usuario >= v_limite THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Has alcanzado el límite de reservas permitido por tu membresía';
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
END$$

CREATE TRIGGER `trg_validar_reserva_update` BEFORE UPDATE ON `reservas_clases` FOR EACH ROW BEGIN
  DECLARE v_cupo SMALLINT UNSIGNED;
  DECLARE v_ocupados INT;
  DECLARE v_limite SMALLINT UNSIGNED;
  DECLARE v_reservas_usuario INT;

  IF OLD.estado = 'cancelada' AND NEW.estado <> 'cancelada' THEN
    IF NOT EXISTS (
      SELECT 1
      FROM horarios_clase
      WHERE id_horario = NEW.id_horario
        AND estado = 'activa'
    ) THEN
      SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'No es posible reactivar la reserva en un horario cancelado o finalizado';
    END IF;

    SELECT m.limite_reservas INTO v_limite
    FROM membresias_usuario mu
    INNER JOIN membresias m ON mu.id_membresia = m.id_membresia
    WHERE mu.id_membresia_usuario = NEW.id_membresia_usuario
      AND mu.estado = 'activa'
      AND m.estado = 1
      AND CURDATE() BETWEEN mu.fecha_inicio AND mu.fecha_fin
    LIMIT 1;

    IF v_limite IS NULL THEN
      SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Se requiere una membresía activa y vigente para reactivar la reserva';
    END IF;

    SELECT COUNT(*) INTO v_reservas_usuario
    FROM reservas_clases
    WHERE id_membresia_usuario = NEW.id_membresia_usuario
      AND estado <> 'cancelada';

    IF v_reservas_usuario >= v_limite THEN
      SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Has alcanzado el límite de reservas permitido por tu membresía';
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
END$$

DELIMITER ;

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;