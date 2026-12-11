/*
 * Proyecto: KINETIX - Sistema de Gestión para Gimnasios
 * Estudiante: Mariana Montoya López
 * Programa: Técnico en Desarrollo de Software - SENA
 * Archivo: Rutas CRUD para productos y servicios de membresía (/api/services)
 */

const { readDB, writeDB } = require('../db/database');

function generarIdServicio(services) {
    let maxNum = 0;
    (services || []).forEach(s => {
        const match = s.id && s.id.match(/^srv-(\d+)$/);
        if (match) {
            const num = parseInt(match[1], 10);
            if (num > maxNum) maxNum = num;
        }
    });
    return `srv-${String(maxNum + 1).padStart(3, '0')}`;
}

function handleServiceRoutes(req, res, parsedUrl, bodyData) {
    const pathname = parsedUrl.pathname;
    const method = req.method;
    const parts = pathname.split('/').filter(Boolean);

    const serviceIdParam = parts.length === 3 ? parts[2] : null;

    // 1. GET /api/services (Listar todos los servicios)
    if (pathname === '/api/services' && method === 'GET') {
        const db = readDB();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            total: db.services.length,
            data: db.services
        }));
    }

    // 2. GET /api/services/:id (Consultar un servicio por ID)
    if (serviceIdParam && method === 'GET') {
        const db = readDB();
        const servicio = db.services.find(s => s.id === serviceIdParam);

        if (!servicio) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: `El servicio con ID ${serviceIdParam} no fue encontrado.`
            }));
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            data: servicio
        }));
    }

    // 3. POST /api/services (Crear nuevo servicio)
    if (pathname === '/api/services' && method === 'POST') {
        const { name, type, price, period, description, status } = bodyData || {};

        if (!name || price === undefined) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: "Por favor indique el nombre y el precio del servicio."
            }));
        }

        const db = readDB();
        const nuevoServicio = {
            id: generarIdServicio(db.services),
            name: name.trim(),
            type: type || "Membresía",
            price: parseFloat(price),
            period: period || "30 Días",
            description: description || "Servicio estándar KINETIX",
            status: status || "activo",
            createdAt: new Date().toISOString()
        };

        db.services.push(nuevoServicio);
        writeDB(db);

        res.writeHead(201, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            message: "Servicio registrado correctamente.",
            data: nuevoServicio
        }));
    }

    // 4. PUT /api/services/:id (Actualizar servicio)
    if (serviceIdParam && method === 'PUT') {
        const db = readDB();
        const index = db.services.findIndex(s => s.id === serviceIdParam);

        if (index === -1) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: `Servicio con ID ${serviceIdParam} no encontrado.`
            }));
        }

        const servicioActual = db.services[index];
        const { name, type, price, period, description, status } = bodyData || {};

        if (name) servicioActual.name = name.trim();
        if (type) servicioActual.type = type;
        if (price !== undefined) servicioActual.price = parseFloat(price);
        if (period) servicioActual.period = period;
        if (description) servicioActual.description = description;
        if (status) servicioActual.status = status;

        db.services[index] = servicioActual;
        writeDB(db);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            message: "Servicio actualizado correctamente.",
            data: servicioActual
        }));
    }

    // 5. DELETE /api/services/:id (Eliminar servicio)
    if (serviceIdParam && method === 'DELETE') {
        const db = readDB();
        const index = db.services.findIndex(s => s.id === serviceIdParam);

        if (index === -1) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: `El servicio con ID ${serviceIdParam} no existe.`
            }));
        }

        const servicioEliminado = db.services.splice(index, 1)[0];
        writeDB(db);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            message: `Servicio ${servicioEliminado.name} eliminado.`,
            id: servicioEliminado.id
        }));
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: "error", message: "Ruta no encontrada." }));
}

module.exports = { handleServiceRoutes };
