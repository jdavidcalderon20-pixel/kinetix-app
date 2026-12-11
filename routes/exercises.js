/*
 * Proyecto: KINETIX - Sistema de Gestión para Gimnasios
 * Estudiante: Mariana Montoya López
 * Programa: Técnico en Desarrollo de Software - SENA
 * Archivo: Rutas CRUD para biblioteca de ejercicios (/api/exercises)
 */

const { readDB, writeDB } = require('../db/database');

function generarIdEjercicio(exercises) {
    let maxNum = 0;
    (exercises || []).forEach(e => {
        const match = e.id && e.id.match(/^ex-(\d+)$/);
        if (match) {
            const num = parseInt(match[1], 10);
            if (num > maxNum) maxNum = num;
        }
    });
    return `ex-${String(maxNum + 1).padStart(3, '0')}`;
}

function handleExerciseRoutes(req, res, parsedUrl, bodyData) {
    const pathname = parsedUrl.pathname;
    const method = req.method;
    const parts = pathname.split('/').filter(Boolean);

    const exerciseIdParam = parts.length === 3 ? parts[2] : null;

    // 1. GET /api/exercises (Listar ejercicios)
    if (pathname === '/api/exercises' && method === 'GET') {
        const db = readDB();
        const muscleQuery = parsedUrl.query.muscle;

        let lista = db.exercises;
        if (muscleQuery && muscleQuery !== 'all') {
            lista = lista.filter(e => e.muscle.toLowerCase() === muscleQuery.toLowerCase());
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify(lista));
    }

    // 2. GET /api/exercises/:id (Consultar ejercicio)
    if (exerciseIdParam && method === 'GET') {
        const db = readDB();
        const ejercicio = db.exercises.find(e => e.id === exerciseIdParam);

        if (!ejercicio) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: `Ejercicio con ID ${exerciseIdParam} no encontrado.`
            }));
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ status: "success", data: ejercicio }));
    }

    // 3. POST /api/exercises (Crear ejercicio)
    if (pathname === '/api/exercises' && method === 'POST') {
        const { name, muscle, desc, level, tags, category, bg } = bodyData || {};

        if (!name || !muscle) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: "Por favor indique el nombre y el grupo muscular."
            }));
        }

        const db = readDB();
        const nuevoEjercicio = {
            id: generarIdEjercicio(db.exercises),
            name: name.trim(),
            muscle: muscle.toLowerCase().trim(),
            desc: desc || "Descripción del ejercicio.",
            level: level || "Intermedio",
            tags: tags || `• ${muscle.toUpperCase()} • STRENGTH`,
            category: category || muscle.toUpperCase(),
            bg: bg || "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
            createdAt: new Date().toISOString()
        };

        db.exercises.push(nuevoEjercicio);
        writeDB(db);

        res.writeHead(201, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            message: "Ejercicio registrado en el catálogo.",
            data: nuevoEjercicio
        }));
    }

    // 4. PUT /api/exercises/:id (Actualizar ejercicio)
    if (exerciseIdParam && method === 'PUT') {
        const db = readDB();
        const index = db.exercises.findIndex(e => e.id === exerciseIdParam);

        if (index === -1) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: `Ejercicio con ID ${exerciseIdParam} no encontrado.`
            }));
        }

        const ejercicioActual = db.exercises[index];
        const { name, muscle, desc, level, tags, category, bg } = bodyData || {};

        if (name) ejercicioActual.name = name.trim();
        if (muscle) ejercicioActual.muscle = muscle.toLowerCase().trim();
        if (desc) ejercicioActual.desc = desc;
        if (level) ejercicioActual.level = level;
        if (tags) ejercicioActual.tags = tags;
        if (category) ejercicioActual.category = category;
        if (bg) ejercicioActual.bg = bg;

        db.exercises[index] = ejercicioActual;
        writeDB(db);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            message: "Ejercicio actualizado.",
            data: ejercicioActual
        }));
    }

    // 5. DELETE /api/exercises/:id (Eliminar ejercicio)
    if (exerciseIdParam && method === 'DELETE') {
        const db = readDB();
        const index = db.exercises.findIndex(e => e.id === exerciseIdParam);

        if (index === -1) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({
                status: "error",
                message: `El ejercicio con ID ${exerciseIdParam} no existe.`
            }));
        }

        const ejercicioEliminado = db.exercises.splice(index, 1)[0];
        writeDB(db);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
            status: "success",
            message: `Ejercicio ${ejercicioEliminado.name} eliminado.`,
            id: ejercicioEliminado.id
        }));
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: "error", message: "Ruta no encontrada." }));
}

module.exports = { handleExerciseRoutes };
