const bcrypt = require('bcryptjs');
const pool = require('./src/config/db');

async function seedAdmin() {
  let connection;
  let transactionStarted = false;

  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();
    transactionStarted = true;

    const passwordHash = await bcrypt.hash('Admin123*', 10);
    const passwordSalt = passwordHash.slice(0, 29);

    await connection.query(
      `INSERT INTO usuarios 
        (nombre, apellido, tipo_doc, num_doc, email, telefono, password_salt, password_hash, rol, estado, intentos_fallidos, bloqueado)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'ADMIN', 1, 0, 0)
       ON DUPLICATE KEY UPDATE
        nombre = VALUES(nombre),
        apellido = VALUES(apellido),
        password_salt = VALUES(password_salt),
        password_hash = VALUES(password_hash),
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
        passwordSalt,
        passwordHash,
      ]
    );

    await connection.query(
      `INSERT INTO empleados
        (nombre, apellido, tipo_doc, num_doc, email, telefono, password_salt, password_hash, rol, cargo, especializacion, fecha_contratacion, estado, intentos_fallidos, bloqueado)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'ADMIN', 'Administrador General', 'Todas las especialidades', CURDATE(), 1, 0, 0)
       ON DUPLICATE KEY UPDATE
        nombre = VALUES(nombre),
        apellido = VALUES(apellido),
        password_salt = VALUES(password_salt),
        password_hash = VALUES(password_hash),
        rol = 'ADMIN',
        cargo = VALUES(cargo),
        especializacion = VALUES(especializacion),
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
        passwordSalt,
        passwordHash,
      ]
    );

    await connection.commit();
    transactionStarted = false;
    console.log('✅ Seed ejecutado: Superusuario ADMIN listo.');
    console.log('   Correo: admin@gymlocator.com');
    console.log('   Clave:  Admin123*');
  } catch (error) {
    if (connection && transactionStarted) {
      try {
        await connection.rollback();
      } catch (rollbackError) {
        console.error('❌ Error al revertir la transacción:', rollbackError.message);
      }
    }
    console.error('❌ Error al ejecutar seed.js:', error.message);
    process.exitCode = 1;
  } finally {
    if (connection) connection.release();
    await pool.end();
  }
}

seedAdmin().catch((error) => {
  console.error('❌ Error al cerrar la conexión del seed:', error.message);
  process.exitCode = 1;
});