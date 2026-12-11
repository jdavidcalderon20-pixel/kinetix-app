/*
 * Proyecto: KINETIX - Sistema de Gestión para Gimnasios
 * Estudiante: Mariana Montoya López
 * Programa: Técnico en Desarrollo de Software - SENA
 * Archivo: Servidor web principal y rutas de la API REST
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const { initDB } = require('./db/database');
const { handleAuthRoutes } = require('./routes/auth');
const { handleUserRoutes } = require('./routes/users');
const { handleServiceRoutes } = require('./routes/services');
const { handleExerciseRoutes } = require('./routes/exercises');

const PORT = process.env.PORT || 3000;

// Inicializar la base de datos de la aplicación
initDB();

const tiposMime = {
    '.html': 'text/html; charset=UTF-8',
    '.css': 'text/css; charset=UTF-8',
    '.js': 'application/javascript; charset=UTF-8',
    '.json': 'application/json; charset=UTF-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.md': 'text/markdown; charset=UTF-8'
};

const servidor = http.createServer((req, res) => {
    // Configuración de CORS para permitir peticiones de Postman y del frontend
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
    }

    const urlParseada = url.parse(req.url, true);
    const ruta = urlParseada.pathname;

    // Procesar el cuerpo de la petición en formato JSON
    let cuerpo = [];
    req.on('data', chunk => cuerpo.push(chunk));
    req.on('end', () => {
        let datosBody = null;
        if (cuerpo.length > 0) {
            try {
                datosBody = JSON.parse(Buffer.concat(cuerpo).toString());
            } catch (e) {
                datosBody = {};
            }
        }

        // Manejo de peticiones a la API REST
        if (ruta.startsWith('/api/auth')) {
            return handleAuthRoutes(req, res, urlParseada, datosBody);
        }

        if (ruta.startsWith('/api/users')) {
            return handleUserRoutes(req, res, urlParseada, datosBody);
        }

        if (ruta.startsWith('/api/services')) {
            return handleServiceRoutes(req, res, urlParseada, datosBody);
        }

        if (ruta.startsWith('/api/exercises')) {
            return handleExerciseRoutes(req, res, urlParseada, datosBody);
        }

        // Evitar 404 ruidoso si el navegador solicita favicon.ico directamente
        if (ruta === '/favicon.ico') {
            const rutaFavicon = path.join(__dirname, 'favicon.ico');
            if (!fs.existsSync(rutaFavicon)) {
                res.writeHead(204);
                return res.end();
            }
        }

        // Cargar archivos estáticos de la interfaz web de forma segura dentro de __dirname
        const rutaRelativa = path.normalize(ruta === '/' ? 'index.html' : ruta).replace(/^(\.\.[/\\])+/, '');
        const rutaArchivo = path.resolve(__dirname, rutaRelativa.replace(/^[/\\]+/, ''));
        if (!rutaArchivo.startsWith(path.resolve(__dirname))) {
            res.writeHead(403, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ status: "error", message: "Acceso denegado." }));
        }
        const extension = path.extname(rutaArchivo).toLowerCase();

        fs.access(rutaArchivo, fs.constants.F_OK, (error) => {
            if (error) {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({
                    status: "error",
                    message: "La página o recurso solicitado no existe."
                }));
            }

            const tipoContenido = tiposMime[extension] || 'application/octet-stream';
            res.writeHead(200, { 'Content-Type': tipoContenido });
            fs.createReadStream(rutaArchivo).pipe(res);
        });
    });
});

function iniciarServidor(puerto, intentosRestantes = 20) {
    const onError = (err) => {
        if (err.code === 'EADDRINUSE' && intentosRestantes > 0) {
            console.warn(`⚠️ El puerto ${puerto} está en uso. Probando puerto ${puerto + 1}...`);
            iniciarServidor(puerto + 1, intentosRestantes - 1);
        } else {
            console.error('❌ No se pudo iniciar el servidor:', err);
            process.exit(1);
        }
    };

    servidor.once('error', onError);
    servidor.listen(puerto, () => {
        servidor.off('error', onError);
        console.log(`Servidor de KINETIX iniciado correctamente.`);
        console.log(`Acceso web en: http://localhost:${puerto}`);
        console.log(`API disponible en: http://localhost:${puerto}/api/`);
    });
}

if (require.main === module) {
    iniciarServidor(Number(PORT) || 3000);
}

module.exports = servidor;
