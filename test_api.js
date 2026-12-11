/*
 * Proyecto: KINETIX - Aplicación de Gestión de Gimnasios
 * Estudiante: Mariana Montoya López
 * Programa: Técnico en Desarrollo de Software - SENA
 * Script de pruebas automatizadas para la API REST
 */

const http = require('http');
const { initDB } = require('./db/database');
const server = require('./server');

initDB();

console.log("================================================");
console.log("🧪 PRUEBAS DE LA API REST - KINETIX");
console.log("================================================\n");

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
                    resolve({ statusCode: res.statusCode, body: json });
                } catch (e) {
                    resolve({ statusCode: res.statusCode, body: buffer });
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

async function ejecutarPruebasAPI() {
    let serverInstance = null;

    try {
        serverInstance = await new Promise((resolve, reject) => {
            const s = server.listen(0, () => resolve(s));
            s.on('error', err => reject(err));
        });

        const puerto = serverInstance.address().port;

        console.log("1. Pruebas de Autenticación (/api/auth):");
        const resLoginAdmin = await hacerPeticion(puerto, 'POST', '/api/auth/login', {
            email: 'alex@kinetix.com',
            password: '12345678'
        });
        probar(resLoginAdmin.statusCode === 200 && resLoginAdmin.body.token, "Login exitoso como Coach / Admin");

        const tokenSesion = resLoginAdmin.body.token;

        const resLoginInvalido = await hacerPeticion(puerto, 'POST', '/api/auth/login', {
            email: 'alex@kinetix.com',
            password: 'clave_incorrecta'
        });
        probar(resLoginInvalido.statusCode === 401, "Rechazo de login con clave incorrecta (401)");

        const resMe = await hacerPeticion(puerto, 'GET', '/api/auth/me', null, tokenSesion);
        probar(resMe.statusCode === 200 && resMe.body.user.role === 'admin', "Consulta de perfil autenticado (/api/auth/me)");

        console.log("\n2. Pruebas CRUD de Usuarios (/api/users):");
        const resGetUsers = await hacerPeticion(puerto, 'GET', '/api/users');
        probar(resGetUsers.statusCode === 200 && Array.isArray(resGetUsers.body.data), "GET /api/users retorna la lista de usuarios");

        const resPostUser = await hacerPeticion(puerto, 'POST', '/api/users', {
            name: "Atleta de Prueba",
            email: "atleta.prueba@kinetix.com",
            password: "Password123",
            role: "client",
            status: "active",
            plan: "Pro Performance"
        });
        probar(resPostUser.statusCode === 201 && resPostUser.body.data.id, "POST /api/users registra un nuevo usuario (201 Created)");

        const nuevoUserId = resPostUser.body.data.id;

        const resPutUser = await hacerPeticion(puerto, 'PUT', `/api/users/${nuevoUserId}`, {
            name: "Atleta de Prueba Modificado",
            plan: "Elite Prep"
        });
        probar(resPutUser.statusCode === 200 && resPutUser.body.data.name === "Atleta de Prueba Modificado", "PUT /api/users/:id actualiza los datos del usuario");

        const resDeleteUser = await hacerPeticion(puerto, 'DELETE', `/api/users/${nuevoUserId}`);
        probar(resDeleteUser.statusCode === 200 && resDeleteUser.body.id === nuevoUserId, "DELETE /api/users/:id elimina el usuario");

        console.log("\n3. Pruebas CRUD de Productos y Servicios (/api/services):");
        const resGetServices = await hacerPeticion(puerto, 'GET', '/api/services');
        probar(resGetServices.statusCode === 200 && Array.isArray(resGetServices.body.data), "GET /api/services retorna la lista de servicios");

        const resPostService = await hacerPeticion(puerto, 'POST', '/api/services', {
            name: "Membresía Anual VIP",
            type: "Membresía Anual",
            price: 1200000,
            period: "365 Días",
            description: "Acceso total a todas las instalaciones de KINETIX."
        });
        probar(resPostService.statusCode === 201 && resPostService.body.data.id, "POST /api/services crea un nuevo servicio (201 Created)");

        const nuevoServiceId = resPostService.body.data.id;

        const resPutService = await hacerPeticion(puerto, 'PUT', `/api/services/${nuevoServiceId}`, {
            price: 1050000,
            description: "Membresía Anual VIP con descuento especial"
        });
        probar(resPutService.statusCode === 200 && resPutService.body.data.price === 1050000, "PUT /api/services/:id actualiza el servicio");

        const resDeleteService = await hacerPeticion(puerto, 'DELETE', `/api/services/${nuevoServiceId}`);
        probar(resDeleteService.statusCode === 200 && resDeleteService.body.id === nuevoServiceId, "DELETE /api/services/:id elimina el servicio");

        console.log("\n4. Pruebas CRUD de Ejercicios (/api/exercises):");
        const resGetExercises = await hacerPeticion(puerto, 'GET', '/api/exercises');
        probar(resGetExercises.statusCode === 200 && Array.isArray(resGetExercises.body), "GET /api/exercises retorna el catálogo de ejercicios");

        const resPostExercise = await hacerPeticion(puerto, 'POST', '/api/exercises', {
            name: "Zancadas con Mancuernas",
            muscle: "legs",
            desc: "Ejercicio unilateral para cuadriceps y glúteos.",
            level: "Intermedio"
        });
        probar(resPostExercise.statusCode === 201 && resPostExercise.body.data.id, "POST /api/exercises crea un nuevo ejercicio");

        const nuevoExerciseId = resPostExercise.body.data.id;

        const resDeleteExercise = await hacerPeticion(puerto, 'DELETE', `/api/exercises/${nuevoExerciseId}`);
        probar(resDeleteExercise.statusCode === 200, "DELETE /api/exercises/:id elimina el ejercicio");

        console.log("\n------------------------------------------------");
        console.log(`📊 RESULTADO FINAL: ${exitosas} Pruebas Pasadas | ${fallidas} Fallidas`);
        console.log("------------------------------------------------");

        if (serverInstance) {
            serverInstance.close();
        }

        if (fallidas === 0) {
            console.log("🎉 Todas las pruebas de la API finalizaron con éxito.");
            process.exit(0);
        } else {
            console.error("⚠️ Se encontraron errores en la API.");
            process.exit(1);
        }
    } catch (e) {
        console.error("❌ Error ejecutando pruebas:", e);
        if (serverInstance) serverInstance.close();
        process.exit(1);
    }
}

ejecutarPruebasAPI();
