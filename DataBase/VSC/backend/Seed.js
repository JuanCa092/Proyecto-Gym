/**
 * Script inicial (Seeder) para GYMLOCATOR.
 * Crea el usuario administrador principal con rol 'ADMIN' y contraseña encriptada (bcryptjs),
 * y registra una sede inicial vinculada a ese administrador.
 *
 * Ejecutar desde la carpeta backend/ con:
 *   node seed.js
 */

const bcrypt = require('bcryptjs');
const db = require('./src/config/db');
require('dotenv').config();

async function ejecutarSeed() {
    const connection = await db.getConnection();

    try {
        console.log('Iniciando seed de GymLocator...');
        await connection.beginTransaction();

        const adminEmail = 'admin@gymlocator.com';
        const adminPasswordPlano = 'Admin123*';

        // 1. Verificar si el administrador ya existe para evitar duplicados
        const [existente] = await connection.query(
            'SELECT id_usuario FROM usuarios WHERE email = ? LIMIT 1',
            [adminEmail]
        );

        if (existente.length > 0) {
            console.log(`El usuario administrador (${adminEmail}) ya existe. No se realizaron cambios.`);
            await connection.rollback();
            return;
        }

        // 2. Encriptar la contraseña con bcryptjs (10 rondas de salt)
        const passwordHash = await bcrypt.hash(adminPasswordPlano, 10);

        // 3. Insertar el usuario administrador con rol = 'ADMIN'
        const [resultadoUsuario] = await connection.query(
            `INSERT INTO usuarios (nombre, apellido, tipo_doc, num_doc, email, telefono, password, rol)
             VALUES (?, ?, ?, ?, ?, ?, ?, 'ADMIN')`,
            ['Admin', 'Principal', 'CC', '1000000001', adminEmail, '3000000001', passwordHash]
        );

        const idAdmin = resultadoUsuario.insertId;

        // 4. Crear una sede inicial vinculada al administrador
        await connection.query(
            `INSERT INTO sedes (nombre, localidad, admin_id, direccion, telefono)
             VALUES (?, ?, ?, ?, ?)`,
            ['GymLocator Suba', 'Suba', idAdmin, 'Av. Suba # 115-20', '6017654321']
        );

        await connection.commit();
        console.log('Seed completado con éxito:');
        console.log(`  - Correo Admin: ${adminEmail}`);
        console.log(`  - Contraseña:   ${adminPasswordPlano}`);
        console.log('  - Rol:          ADMIN');
        console.log('  - Sede inicial: GymLocator Suba (Suba)');

    } catch (error) {
        await connection.rollback();
        console.error('Error al ejecutar seed.js:', error);
    } finally {
        connection.release();
        process.exit(0);
    }
}

ejecutarSeed();