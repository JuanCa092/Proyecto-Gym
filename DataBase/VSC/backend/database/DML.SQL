-- 1. Usuarios (Clientes)
INSERT INTO `usuarios` (`nombre`, `apellido`, `tipo_doc`, `num_doc`, `email`, `telefono`, `password_salt`, `password_hash`) VALUES
('Carlos', 'Mendoza', 'CC', '1020304050', 'carlos.mendoza@email.com', '3101112233', '', 'ClaveCarlos2026*'),
('Laura', 'Gómez', 'CC', '1030405060', 'laura.gomez@email.com', '3204445566', '', 'ClaveLaura2026*');

-- 2. Empleados (El ID 1 ya existe como ADMIN; creamos un ENTRENADOR y un ENCARGADO_TI)
INSERT INTO `empleados` (`nombre`, `apellido`, `tipo_doc`, `num_doc`, `email`, `telefono`, `password_salt`, `password_hash`, `rol`, `cargo`, `especializacion`, `fecha_contratacion`) VALUES
('Andrés', 'Rojas', 'CC', '1010202030', 'andres.rojas@gymlocator.com', '3009876543', '', 'Entrenador2026*', 'ENTRENADOR', 'Instructor de Planta', 'Hipertrofia y Funcional', '2026-12-05'),
('Sofía', 'Castro', 'CC', '1040506070', 'sofia.castro@gymlocator.com', '3157654321', '', 'SoporteTI2026*', 'ENCARGADO_TI', 'Coordinadora de Sistemas', 'Infraestructura y BD', '2026-12-05');

-- 3. Sedes
INSERT INTO `sedes` (`nombre`, `localidad`, `id_empleado`, `direccion`, `telefono`) VALUES
('GymLocator Suba Centro', 'Suba', 1, 'Calle 145 # 91-19', '6017001122'),
('GymLocator Chapinero', 'Chapinero', 1, 'Carrera 13 # 63-40', '6017003344');

-- 4. Categorías de clases y Clases
INSERT INTO `tipo_categorias` (`nombre`) VALUES
('Cardio y Resistencia'),
('Fuerza y Acondicionamiento');

INSERT INTO `clases` (`nombre`, `descripcion`, `id_tipo_cat`) VALUES
('Spinning Extremo', 'Sesión cardiovascular de alta intensidad en bicicleta estática', 1),
('Cross Training', 'Entrenamiento funcional combinado con levantamiento olímpico', 2);

-- 5. Horarios de clase (id_empleado = 2 cumple rol = 'ENTRENADOR')
INSERT INTO `horarios_clase` (`id_clase`, `id_sede`, `id_empleado`, `fecha`, `hora_inicio`, `hora_fin`, `num_cupo`) VALUES
(1, 1, 2, '2026-12-10', '08:00:00', '09:00:00', 20),
(2, 1, 2, '2026-12-10', '10:00:00', '11:30:00', 15);

-- 6. Membresías asignadas a usuarios (vigentes para permitir reservas)
INSERT INTO `membresias` (`id_usuario`, `nombre`, `limite_reservas`, `descuento`, `valor`, `categoria`, `fecha_inicio`, `fecha_fin`) VALUES
(1, 'Plan Black Mensual', 12, 10.00, 135000.00, 'VIP', '2026-12-01', '2026-12-31'),
(2, 'Plan Básico Mensual', 6, 0.00, 85000.00, 'Estándar', '2026-12-01', '2026-12-31');

-- 7. Reservas de clases (Tabla puente pura: id_membresia, id_horario)
INSERT INTO `reservas_clases` (`id_membresia`, `id_horario`) VALUES
(1, 1),
(2, 1);

-- 8. Categorías de rutina, Rutinas y Ejercicios
INSERT INTO `categorias_rutina` (`nombre`) VALUES
('Hipertrofia'),
('Pérdida de Peso');

INSERT INTO `rutinas` (`id_cat_rutina`, `nombre`, `descripcion`, `nivel`, `duracion_min`) VALUES
(1, 'Full Body Fuerza Inicial', 'Rutina de cuerpo completo enfocada en movimientos compuestos básicos', 'Principiante', 60);

INSERT INTO `ejercicios` (`nombre`, `grupo_muscular`, `descripcion`, `series`, `repeticiones`, `descanso_seg`) VALUES
('Sentadilla Libre con Barra', 'Piernas', 'Flexión de rodilla y cadera manteniendo espalda neutra', 4, '10-12', 90),
('Press de Banca Plano', 'Pecho', 'Empuje horizontal con barra sobre banco plano', 4, '8-10', 90),
('Remo con Mancuerna', 'Espalda', 'Tracción unilateral apoyado en banco', 3, '12', 60);

-- 9. Asignación de ejercicios a rutinas y rutinas a usuarios (Tablas puente puras)
INSERT INTO `rutina_ejercicios` (`id_rutina`, `id_ejercicio`) VALUES
(1, 1),
(1, 2),
(1, 3);

INSERT INTO `usuario_rutinas` (`id_usuario`, `id_rutina`) VALUES
(1, 1),
(2, 1);

-- 1. Validar login de usuario con Salt y Hash SHA-256
SELECT `id_usuario`, `nombre`, `apellido`, `email`, `estado`, `bloqueado`
FROM `usuarios`
WHERE `email` = 'carlos.mendoza@email.com'
  AND `password_hash` = SHA2(CONCAT(`password_salt`, 'ClaveCarlos2026*'), 256);

-- 2. Validar login de empleado (Entrenador / Admin / TI)
SELECT `id_empleado`, `nombre`, `apellido`, `rol`, `cargo`, `estado`, `bloqueado`
FROM `empleados`
WHERE `email` = 'andres.rojas@gymlocator.com'
  AND `password_hash` = SHA2(CONCAT(`password_salt`, 'Entrenador2026*'), 256);

-- 3. Listar sedes activas con su administrador encargado
SELECT s.id_sede, s.nombre AS sede, s.localidad, s.direccion, s.telefono,
       CONCAT(e.nombre, ' ', e.apellido) AS encargado
FROM sedes s
INNER JOIN empleados e ON s.id_empleado = e.id_empleado
WHERE s.estado = 1;

-- 4. Consultar horarios de clases con entrenador, sede y cupos disponibles
SELECT hc.id_horario, c.nombre AS clase, tc.nombre AS categoria,
       s.nombre AS sede, s.localidad,
       CONCAT(e.nombre, ' ', e.apellido) AS entrenador,
       hc.fecha, hc.hora_inicio, hc.hora_fin,
       hc.num_cupo AS cupo_total,
       (hc.num_cupo - COUNT(rc.id_membresia)) AS cupos_disponibles
FROM horarios_clase hc
INNER JOIN clases c ON hc.id_clase = c.id_clase
INNER JOIN tipo_categorias tc ON c.id_tipo_cat = tc.id_tipo_cat
INNER JOIN sedes s ON hc.id_sede = s.id_sede
INNER JOIN empleados e ON hc.id_empleado = e.id_empleado
LEFT JOIN reservas_clases rc ON hc.id_horario = rc.id_horario
WHERE hc.estado = 'activa'
GROUP BY hc.id_horario;

-- 5. Consultar las reservas de clase de un usuario específico
SELECT u.id_usuario, CONCAT(u.nombre, ' ', u.apellido) AS cliente,
       m.nombre AS plan_membresia, c.nombre AS clase_reservada,
       s.nombre AS sede, hc.fecha, hc.hora_inicio, hc.hora_fin
FROM usuarios u
INNER JOIN membresias m ON u.id_usuario = m.id_usuario
INNER JOIN reservas_clases rc ON m.id_membresia = rc.id_membresia
INNER JOIN horarios_clase hc ON rc.id_horario = hc.id_horario
INNER JOIN clases c ON hc.id_clase = c.id_clase
INNER JOIN sedes s ON hc.id_sede = s.id_sede
WHERE u.id_usuario = 1;

-- 6. Consultar las rutinas y el detalle de ejercicios asignados a un usuario
SELECT u.id_usuario, CONCAT(u.nombre, ' ', u.apellido) AS cliente,
       r.nombre AS rutina, cr.nombre AS categoria_rutina, r.nivel, r.duracion_min,
       ej.nombre AS ejercicio, ej.grupo_muscular, ej.series, ej.repeticiones, ej.descanso_seg
FROM usuarios u
INNER JOIN usuario_rutinas ur ON u.id_usuario = ur.id_usuario
INNER JOIN rutinas r ON ur.id_rutina = r.id_rutina
INNER JOIN categorias_rutina cr ON r.id_cat_rutina = cr.id_cat_rutina
INNER JOIN rutina_ejercicios re ON r.id_rutina = re.id_rutina
INNER JOIN ejercicios ej ON re.id_ejercicio = ej.id_ejercicio
WHERE u.id_usuario = 1;

-- 1. Actualizar teléfono y último acceso de un usuario
UPDATE `usuarios`
SET `telefono` = '3109998877',
    `ultimo_acceso` = NOW()
WHERE `id_usuario` = 1;

-- 2. Cambiar contraseña de un usuario (el trigger genera un nuevo salt y hash automáticamente)
UPDATE `usuarios`
SET `password_hash` = 'NuevaClaveSegura2026*'
WHERE `id_usuario` = 1;

-- 3. Registrar intento fallido de inicio de sesión y bloquear al llegar a 3 intentos
UPDATE `usuarios`
SET `intentos_fallidos` = `intentos_fallidos` + 1,
    `bloqueado` = IF(`intentos_fallidos` + 1 >= 3, 1, 0)
WHERE `email` = 'carlos.mendoza@email.com';

-- 4. Modificar hora y cupo de un horario (validado por trg_validar_horario_entrenador_update)
UPDATE `horarios_clase`
SET `hora_inicio` = '08:30:00',
    `hora_fin` = '09:30:00',
    `num_cupo` = 25
WHERE `id_horario` = 1;

-- 5. Renovar vigencia y ampliar límite de reservas de una membresía
UPDATE `membresias`
SET `fecha_fin` = '2027-01-31',
    `limite_reservas` = 15,
    `estado` = 1
WHERE `id_membresia` = 1;

-- 6. Actualizar series y descanso de un ejercicio
UPDATE `ejercicios`
SET `series` = 5,
    `repeticiones` = '8-10',
    `descanso_seg` = 120
WHERE `id_ejercicio` = 1;

-- 1. Cancelar una reserva de clase (elimina el registro de la tabla puente y libera el cupo)
DELETE FROM `reservas_clases`
WHERE `id_membresia` = 2
  AND `id_horario` = 1;

-- 2. Quitar un ejercicio específico de una rutina (tabla puente)
DELETE FROM `rutina_ejercicios`
WHERE `id_rutina` = 1
  AND `id_ejercicio` = 3;

-- 3. Desasignar una rutina a un usuario (tabla puente)
DELETE FROM `usuario_rutinas`
WHERE `id_usuario` = 2
  AND `id_rutina` = 1;

-- 4. Eliminar una clase que aún no tenga horarios asociados
DELETE FROM `clases`
WHERE `id_clase` = 2;

-- 5. Desactivación lógica (recomendada para usuarios, empleados o sedes para conservar integridad)
UPDATE `usuarios`
SET `estado` = 0
WHERE `id_usuario` = 2;