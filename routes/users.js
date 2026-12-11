/*
 * Proyecto: KINETIX - Sistema de Gestión para Gimnasios
 * Estudiante: Mariana Montoya López
 * Programa: Técnico en Desarrollo de Software - SENA
 * Archivo: Rutas CRUD para gestión de usuarios (/api/users)
 */

const { readDB, writeDB, hashPassword } = require('../db/database');

function generarIdUsuario(users) {
    let maxNum = 0;
    (users || []).forEach(u => {
        const match = u.id && u.id.match(/^usr-(\d+)$/);
        if (match) {
            const num = parseInt(match[1], 10);
            if (num > maxNum) maxNum = num;
        }
    });
    return `usr-${String(maxNum + 1).padStart(3, '0')}`;
}

function handleUserRoutes(req, res, parsedUrl, bodyData) {
    const pathname = parsedUrl.pathname;
    const method = req.method;
    const parts = pathname.split('/').filter(Boolean);

    const userIdParam = parts.length === 3 ? parts[2] : null;

    // 1. GET /api/users (Consultar todos los usuarios)
    if (pathname === '/api/users' && method === 'GET') {
        const db = readDB();
        const queryRole = parsedUrl.query.role;

        let usuarios = db.users.map(u => ({
            id: u.id,
            name: u.name,
            email: u.email,
            role: u.role,
            status: u.status,
            plan: u.plan || "Sin Plan",
            phone: u.phone || "",
            createdAt: u.createdAt
        }));

        if (queryRole) {
            usuarios = usuarios.filter(u => u.role === queryRole);
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            total: usuarios.length,
            data: usuarios
        }));
    }

    // 2. GET /api/users/:id (Consultar usuario por ID)
    if (userIdParam && method === 'GET') {
        const db = readDB();
        const usuario = db.users.find(u => u.id === userIdParam);

        if (!usuario) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: `El usuario con ID ${userIdParam} no fue encontrado.`
            }));
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            data: {
                id: usuario.id,
                name: usuario.name,
                email: usuario.email,
                role: usuario.role,
                status: usuario.status,
                plan: usuario.plan || "Sin Plan",
                phone: usuario.phone || "",
                createdAt: usuario.createdAt
            }
        }));
    }

    // 3. POST /api/users (Crear nuevo usuario)
    if (pathname === '/api/users' && method === 'POST') {
        const { name, email, password, role, status, plan, phone } = bodyData || {};

        if (!name || !email || !password) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: "Faltan datos obligatorios: nombre, correo o contraseña."
            }));
        }

        const db = readDB();
        const existeEmail = db.users.some(u => u.email.toLowerCase() === email.toLowerCase().trim());

        if (existeEmail) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: "Este correo electrónico ya está registrado."
            }));
        }

        const nuevoUsuario = {
            id: generarIdUsuario(db.users),
            name: name.trim(),
            email: email.toLowerCase().trim(),
            passwordHash: hashPassword(password),
            role: role || "client",
            status: status || "active",
            plan: plan || "Pro Performance",
            phone: phone || "+573000000000",
            createdAt: new Date().toISOString()
        };

        db.users.push(nuevoUsuario);
        writeDB(db);

        res.writeHead(201, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            message: "Usuario registrado correctamente.",
            data: {
                id: nuevoUsuario.id,
                name: nuevoUsuario.name,
                email: nuevoUsuario.email,
                role: nuevoUsuario.role,
                status: nuevoUsuario.status,
                plan: nuevoUsuario.plan,
                phone: nuevoUsuario.phone,
                createdAt: nuevoUsuario.createdAt
            }
        }));
    }

    // 4. PUT /api/users/:id (Actualizar datos de usuario)
    if (userIdParam && method === 'PUT') {
        const db = readDB();
        const index = db.users.findIndex(u => u.id === userIdParam);

        if (index === -1) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: `El usuario con ID ${userIdParam} no existe.`
            }));
        }

        const usuarioActual = db.users[index];
        const { name, email, password, role, status, plan, phone } = bodyData || {};

        if (name) usuarioActual.name = name.trim();
        if (email) usuarioActual.email = email.toLowerCase().trim();
        if (password) usuarioActual.passwordHash = hashPassword(password);
        if (role) usuarioActual.role = role;
        if (status) usuarioActual.status = status;
        if (plan) usuarioActual.plan = plan;
        if (phone) usuarioActual.phone = phone;

        db.users[index] = usuarioActual;
        writeDB(db);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            message: "Información de usuario actualizada.",
            data: {
                id: usuarioActual.id,
                name: usuarioActual.name,
                email: usuarioActual.email,
                role: usuarioActual.role,
                status: usuarioActual.status,
                plan: usuarioActual.plan,
                phone: usuarioActual.phone
            }
        }));
    }

    // 5. DELETE /api/users/:id (Eliminar usuario)
    if (userIdParam && method === 'DELETE') {
        const db = readDB();
        const index = db.users.findIndex(u => u.id === userIdParam);

        if (index === -1) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: `El usuario con ID ${userIdParam} no fue encontrado.`
            }));
        }

        const usuarioEliminado = db.users.splice(index, 1)[0];
        writeDB(db);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            message: `Usuario ${usuarioEliminado.name} eliminado del sistema.`,
            id: usuarioEliminado.id
        }));
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: "error", message: "Ruta de usuarios no encontrada." }));
}

module.exports = { handleUserRoutes };
