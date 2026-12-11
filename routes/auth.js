/*
 * Proyecto: KINETIX - Sistema de Gestión para Gimnasios
 * Estudiante: Mariana Montoya López
 * Programa: Técnico en Desarrollo de Software - SENA
 * Archivo: Controladores y rutas de autenticación (/api/auth)
 */

const crypto = require('crypto');
const { readDB, writeDB, hashPassword } = require('../db/database');

function handleAuthRoutes(req, res, parsedUrl, bodyData) {
    const pathname = parsedUrl.pathname;
    const method = req.method;

    // POST /api/auth/login
    if (pathname === '/api/auth/login' && method === 'POST') {
        const { email, password } = bodyData || {};

        if (!email || !password) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: "Por favor ingrese su correo electrónico y contraseña."
            }));
        }

        const db = readDB();
        const inputHash = hashPassword(password);
        const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase().trim() && u.passwordHash === inputHash);

        if (!user) {
            res.writeHead(401, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: "Credenciales de acceso incorrectas. Por favor intente de nuevo."
            }));
        }

        // Generación de token de sesión
        const token = "kntx_token_" + crypto.randomBytes(16).toString('hex');
        db.tokens = db.tokens || {};
        db.tokens[token] = {
            userId: user.id,
            email: user.email,
            role: user.role,
            createdAt: new Date().toISOString()
        };
        writeDB(db);

        const userResponse = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.status,
            plan: user.plan || "Sin Plan"
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            message: "Inicio de sesión correcto.",
            token: token,
            user: userResponse
        }));
    }

    // GET /api/auth/me
    if (pathname === '/api/auth/me' && method === 'GET') {
        const authHeader = req.headers['authorization'] || '';
        const token = authHeader.replace('Bearer ', '').trim();

        const db = readDB();
        const session = db.tokens ? db.tokens[token] : null;

        if (!token || !session) {
            res.writeHead(401, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: "Sesión no válida o no iniciada."
            }));
        }

        const user = db.users.find(u => u.id === session.userId);
        if (!user) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: "Usuario no encontrado."
            }));
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status,
                plan: user.plan || "Sin Plan"
            }
        }));
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: "error", message: "Ruta no encontrada." }));
}

module.exports = { handleAuthRoutes };
