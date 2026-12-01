/**
 * Script inicial (Seeder) para GYMLOCATOR.
 * Crea el administrador principal (es_admin = 1) con contraseña encriptada (bcryptjs),
 * le asigna el rol operativo CLIENTE en `usuario_roles` y registra una sede inicial.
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

        // 3. Insertar el usuario administrador con es_admin = 1
        const [resultadoUsuario] = await connection.query(
            `INSERT INTO usuarios (nombre, apellido, tipo_doc, num_doc, email, telefono, password, es_admin)
             VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
            ['Admin', 'Principal', 'CC', '1000000001', adminEmail, '3000000001', passwordHash]
        );

        const idAdmin = resultadoUsuario.insertId;

        // 4. Asignar el rol CLIENTE en `usuario_roles` para que también acceda al dashboard normal
        const [rolesCliente] = await connection.query(
            "SELECT id_rol FROM roles WHERE nombre = 'CLIENTE' LIMIT 1"
        );

        if (rolesCliente.length > 0) {
            await connection.query(
                'INSERT INTO usuario_roles (id_usuario, id_rol) VALUES (?, ?)',
                [idAdmin, rolesCliente[0].id_rol]
            );
        }

        // 5. Crear una sede inicial vinculada al administrador
        await connection.query(
            `INSERT INTO sedes (nombre, localidad, admin_id, direccion, telefono)
             VALUES (?, ?, ?, ?, ?)`,
            ['GymLocator Suba', 'Suba', idAdmin, 'Av. Suba # 115-20', '6017654321']
        );

        await connection.commit();
        console.log('Seed completado con éxito:');
        console.log(`  - Correo Admin: ${adminEmail}`);
        console.log(`  - Contraseña:   ${adminPasswordPlano}`);
        console.log('  - Privilegios:  es_admin = 1 + rol CLIENTE');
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