require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('./src/config/db');

async function seedAdmin() {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const passwordHash = await bcrypt.hash('Admin123*', 10);

    // 1. Crear o actualizar el usuario Super Admin
    await connection.query(
      `INSERT INTO usuarios 
        (nombre, apellido, tipo_doc, num_doc, email, telefono, password, rol, estado, intentos_fallidos, bloqueado)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'ADMIN', 1, 0, 0)
        ON DUPLICATE KEY UPDATE
        nombre = VALUES(nombre),
        apellido = VALUES(apellido),
        password = VALUES(password),
        rol = 'ADMIN',
        estado = 1,
        intentos_fallidos = 0,
        bloqueado = 0`,
      [
        'Admin',
        'GymLocator',
        'CC',
        '1000000001',
        'admin@gymlocator.com',
        '3000000001',
        passwordHash,
      ]
    );

    // 2. Obtener el id_usuario recién creado o actualizado
    const [[adminUser]] = await connection.query(
      'SELECT id_usuario FROM usuarios WHERE email = ?',
      ['admin@gymlocator.com']
    );

    // 3. Vincularlo en empleados para que pueda usar funciones de Entrenador y Sedes
    await connection.query(
      `INSERT INTO empleados (id_usuario, cargo, especializacion, fecha_contratacion, estado)
       VALUES (?, 'Administrador General', 'Todas las especialidades', CURDATE(), 1)
       ON DUPLICATE KEY UPDATE
        cargo = VALUES(cargo),
        especializacion = VALUES(especializacion),
        estado = 1`,
      [adminUser.id_usuario]
    );

    await connection.commit();
    console.log('✅ Seed ejecutado: Superusuario ADMIN listo.');
    console.log('   Correo: admin@gymlocator.com');
    console.log('   Clave:  Admin123*');
  } catch (error) {
    await connection.rollback();
    console.error('❌ Error al ejecutar seed.js:', error.message);
  } finally {
    connection.release();
    await pool.end();
    process.exit(0);
  }
}

seedAdmin();