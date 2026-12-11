/*
 * Proyecto: KINETIX - Aplicación de Gestión de Gimnasios
 * Estudiante: Mariana Montoya López
 * Programa: Técnico en Desarrollo de Software - SENA
 * Evidencia: GA4-220501096-AA1-EV02 (Aplicación web funcional)
 * Archivo: Suite de Pruebas Integradas de la Aplicación Web (Frontend + Backend + CRUD API)
 */

const http = require('http');
const { initDB } = require('./db/database');
const server = require('./server');

initDB();

console.log("========================================================================");
console.log("🧪 PRUEBAS INTEGRADAS: APLICACIÓN WEB FUNCIONAL KINETIX (GA4-AA1-EV02)");
console.log("========================================================================\n");

let exitosas = 0;
let fallidas = 0;

function probar(condicion, mensajePrueba) {
    if (condicion) {
        console.log(`  ✅ CORRECTO: ${mensajePrueba}`);
        exitosas++;
    } else {
        console.error(`  ❌ ERROR: ${mensajePrueba}`);
        fallidas++;
    }
}

function hacerPeticion(puerto, metodo, ruta, datos = null, token = null) {
    return new Promise((resolve, reject) => {
        const opciones = {
            hostname: 'localhost',
            port: puerto,
            path: ruta,
            method: metodo,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (token) {
            opciones.headers['Authorization'] = `Bearer ${token}`;
        }

        const req = http.request(opciones, (res) => {
            let buffer = '';
            res.on('data', chunk => buffer += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(buffer);
                    resolve({ statusCode: res.statusCode, headers: res.headers, body: json });
                } catch (e) {
                    resolve({ statusCode: res.statusCode, headers: res.headers, body: buffer });
                }
            });
        });

        req.on('error', (err) => reject(err));

        if (datos) {
            req.write(JSON.stringify(datos));
        }
        req.end();
    });
}

async function ejecutarPruebasIntegradas() {
    let serverInstance = null;

    try {
        serverInstance = await new Promise((resolve, reject) => {
            const s = server.listen(0, () => resolve(s));
            s.on('error', err => reject(err));
        });

        const puerto = serverInstance.address().port;
        const timestamp = Date.now();
        const testUserEmail = `atleta.test.${timestamp}@kinetix.com`;

        // 1. Verificación del Servidor Web y Archivos Estáticos del Frontend
        console.log("1. Servicio Web y Archivos Estáticos del Frontend:");
        const resHome = await hacerPeticion(puerto, 'GET', '/');
        probar(resHome.statusCode === 200 && typeof resHome.body === 'string' && resHome.body.includes('KINETIX'), "El servidor entrega la página web principal 'index.html' (200 OK)");

        const resCss = await hacerPeticion(puerto, 'GET', '/styles.css');
        probar(resCss.statusCode === 200 && typeof resCss.body === 'string' && resCss.body.includes('primary-red'), "El servidor entrega los estilos CSS 'styles.css' (200 OK)");

        const resJs = await hacerPeticion(puerto, 'GET', '/app.js');
        probar(resJs.statusCode === 200 && typeof resJs.body === 'string' && resJs.body.includes('class KinetixApp'), "El servidor entrega el cliente POO JavaScript 'app.js' (200 OK)");

        // 2. Módulo de Gestión de Usuarios (CRUD Completo)
        console.log("\n2. Módulo de Gestión de Usuarios (CRUD):");
        const resGetUsers = await hacerPeticion(puerto, 'GET', '/api/users');
        probar(resGetUsers.statusCode === 200 && Array.isArray(resGetUsers.body.data), "GET /api/users lista los usuarios registrados en la base de datos");

        const resPostUser = await hacerPeticion(puerto, 'POST', '/api/users', {
            name: "Atleta Integración Web",
            email: testUserEmail,
            password: "PasswordSeguro123",
            role: "client",
            status: "active",
            plan: "Pro Performance",
            phone: "+573109988776"
        });
        probar(resPostUser.statusCode === 201 && resPostUser.body.data.id, "POST /api/users registra un nuevo usuario en la base de datos (201 Created)");

        const nuevoUserId = resPostUser.body.data.id;

        const resGetUserById = await hacerPeticion(puerto, 'GET', `/api/users/${nuevoUserId}`);
        probar(resGetUserById.statusCode === 200 && resGetUserById.body.data.email === testUserEmail, "GET /api/users/:id consulta el usuario específico recién creado");

        const resPutUser = await hacerPeticion(puerto, 'PUT', `/api/users/${nuevoUserId}`, {
            name: "Atleta Integración Modificado",
            plan: "Elite Prep",
            status: "expiring"
        });
        probar(resPutUser.statusCode === 200 && resPutUser.body.data.name === "Atleta Integración Modificado", "PUT /api/users/:id actualiza el nombre, plan y estado del usuario");

        const resDeleteUser = await hacerPeticion(puerto, 'DELETE', `/api/users/${nuevoUserId}`);
        probar(resDeleteUser.statusCode === 200 && resDeleteUser.body.id === nuevoUserId, "DELETE /api/users/:id elimina al usuario de la base de datos");

        const resVerifyUserDeleted = await hacerPeticion(puerto, 'GET', `/api/users/${nuevoUserId}`);
        probar(resVerifyUserDeleted.statusCode === 404, "Verificación: el usuario eliminado ya no existe en el sistema (404 Not Found)");

        // 3. Módulo de Gestión de Servicios y Membresías (CRUD Completo)
        console.log("\n3. Módulo de Gestión de Servicios / Membresías (CRUD):");
        const resGetServices = await hacerPeticion(puerto, 'GET', '/api/services');
        probar(resGetServices.statusCode === 200 && Array.isArray(resGetServices.body.data), "GET /api/services retorna el catálogo de membresías");

        const resPostService = await hacerPeticion(puerto, 'POST', '/api/services', {
            name: `Plan Black Pass ${timestamp}`,
            type: "Membresía Anual",
            price: 890000,
            period: "365 Días",
            description: "Acceso total VIP con asesoría nutricional y lockers.",
            status: "activo"
        });
        probar(resPostService.statusCode === 201 && resPostService.body.data.id, "POST /api/services crea un nuevo plan de membresía (201 Created)");

        const nuevoServiceId = resPostService.body.data.id;

        const resGetServiceById = await hacerPeticion(puerto, 'GET', `/api/services/${nuevoServiceId}`);
        probar(resGetServiceById.statusCode === 200 && resGetServiceById.body.data.name === `Plan Black Pass ${timestamp}`, "GET /api/services/:id consulta el servicio específico");

        const resPutService = await hacerPeticion(puerto, 'PUT', `/api/services/${nuevoServiceId}`, {
            price: 790000,
            description: "Black Pass con descuento de temporada"
        });
        probar(resPutService.statusCode === 200 && resPutService.body.data.price === 790000, "PUT /api/services/:id actualiza el precio y detalles del plan");

        const resDeleteService = await hacerPeticion(puerto, 'DELETE', `/api/services/${nuevoServiceId}`);
        probar(resDeleteService.statusCode === 200 && resDeleteService.body.id === nuevoServiceId, "DELETE /api/services/:id elimina el plan del catálogo");

        const resVerifyServiceDeleted = await hacerPeticion(puerto, 'GET', `/api/services/${nuevoServiceId}`);
        probar(resVerifyServiceDeleted.statusCode === 404, "Verificación: el servicio eliminado ya no existe en el sistema (404 Not Found)");

        // 4. Autenticación y Catálogo de Ejercicios
        console.log("\n4. Autenticación y Biblioteca de Ejercicios:");
        const resLogin = await hacerPeticion(puerto, 'POST', '/api/auth/login', {
            email: 'alex@kinetix.com',
            password: '12345678'
        });
        probar(resLogin.statusCode === 200 && resLogin.body.token, "POST /api/auth/login valida credenciales y genera token de sesión");

        const resExercises = await hacerPeticion(puerto, 'GET', '/api/exercises?muscle=chest');
        probar(resExercises.statusCode === 200 && Array.isArray(resExercises.body), "GET /api/exercises?muscle=chest consulta ejercicios filtrados");

        console.log("\n------------------------------------------------------------------------");
        console.log(`📊 RESULTADO FINAL: ${exitosas} Pruebas Pasadas | ${fallidas} Fallidas`);
        console.log("------------------------------------------------------------------------");

        if (serverInstance) serverInstance.close();

        if (fallidas === 0) {
            console.log("🎉 ¡La Aplicación Web Funcional superó el 100% de las pruebas integradas!");
            process.exit(0);
        } else {
            console.error("⚠️ Algunas pruebas no pasaron satisfactoriamente.");
            process.exit(1);
        }
    } catch (e) {
        console.error("❌ Error durante la ejecución de pruebas integradas:", e);
        if (serverInstance) serverInstance.close();
        process.exit(1);
    }
}

ejecutarPruebasIntegradas();
