/*
 * Proyecto: KINETIX - Sistema de Gestión para Gimnasios
 * Estudiante: Mariana Montoya López
 * Programa: Técnico en Desarrollo de Software - SENA
 * Archivo: Base de datos local y datos de prueba
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

let rutaBaseDatos = path.join(__dirname, 'kinetix_db.json');
let memoriaRespaldo = null;

// Datos iniciales de prueba para cargar en la base de datos
const datosIniciales = {
    users: [
        {
            id: "usr-001",
            name: "Coach Alex",
            email: "alex@kinetix.com",
            passwordHash: generarHash("12345678"),
            role: "admin",
            status: "active",
            phone: "+573000000000",
            createdAt: "2026-01-10T10:00:00.000Z"
        },
        {
            id: "usr-002",
            name: "Carlos Rodríguez",
            email: "carlos.r@kinetix.com",
            passwordHash: generarHash("12345678"),
            role: "client",
            status: "active",
            plan: "Pro Performance",
            phone: "+573001234567",
            createdAt: "2026-02-01T14:30:00.000Z"
        },
        {
            id: "usr-003",
            name: "María Gómez",
            email: "maria.g@kinetix.com",
            passwordHash: generarHash("12345678"),
            role: "client",
            status: "expiring",
            plan: "Elite Prep",
            phone: "+573009876543",
            createdAt: "2026-02-15T09:15:00.000Z"
        },
        {
            id: "usr-004",
            name: "Juan Pérez",
            email: "juan.p@kinetix.com",
            passwordHash: generarHash("12345678"),
            role: "client",
            status: "expired",
            plan: "Base Access",
            phone: "+573005554433",
            createdAt: "2026-03-01T11:20:00.000Z"
        }
    ],
    services: [
        {
            id: "srv-001",
            name: "Pro Performance",
            type: "Membresía Mensual",
            price: 95000,
            period: "30 Días",
            description: "Acceso ilimitado a zona de pesas, cardio y clases grupales guiadas.",
            status: "activo",
            createdAt: "2026-01-01T00:00:00.000Z"
        },
        {
            id: "srv-002",
            name: "Elite Prep",
            type: "Membresía Trimestral",
            price: 250000,
            period: "90 Días",
            description: "Plan de entrenamiento personalizado con seguimiento biométrico mensual.",
            status: "activo",
            createdAt: "2026-01-01T00:00:00.000Z"
        },
        {
            id: "srv-003",
            name: "Base Access",
            type: "Pase Mensual Básico",
            price: 65000,
            period: "30 Días",
            description: "Acceso a máquinas de fuerza y área de cardio en horario valle.",
            status: "activo",
            createdAt: "2026-01-01T00:00:00.000Z"
        },
        {
            id: "srv-004",
            name: "Sesión Personalizada Coach",
            type: "Servicio Individual",
            price: 40000,
            period: "Por Sesión",
            description: "1 hora de entrenamiento 1 a 1 con evaluación de técnica y postura.",
            status: "activo",
            createdAt: "2026-01-05T00:00:00.000Z"
        },
        {
            id: "srv-005",
            name: "Plan Semestral VIP",
            type: "Membresía Semestral",
            price: 480000,
            period: "180 Días",
            description: "Acceso total 24/7 con seguimiento y lockers incluidos.",
            status: "activo",
            createdAt: "2026-08-30T21:22:47.238Z"
        }
    ],
    exercises: [
        {
            id: "ex-001",
            name: "Press de Banca con Barra",
            muscle: "chest",
            desc: "Ejercicio multiarticular para desarrollo integral de pecho.",
            tags: "• BARRA • FUERZA",
            category: "PECHO",
            level: "Intermedio",
            bg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        },
        {
            id: "ex-002",
            name: "Dominadas Pronadas",
            muscle: "back",
            desc: "Ejercicio fundamental con peso corporal para amplitud dorsal.",
            tags: "• PESO CORPORAL • HIPERTROFIA",
            category: "ESPALDA",
            level: "Avanzado",
            bg: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        },
        {
            id: "ex-003",
            name: "Sentadilla Trasera con Barra",
            muscle: "legs",
            desc: "El ejercicio rey para construcción de piernas.",
            tags: "• BARRA • POTENCIA",
            category: "PIERNAS",
            level: "Intermedio",
            bg: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        },
        {
            id: "ex-004",
            name: "Press Militar con Mancuernas",
            muscle: "arms",
            desc: "Construye masa muscular y estabilidad en hombros.",
            tags: "• MANCUERNAS • FUERZA",
            category: "HOMBROS / BRAZOS",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        },
        {
            id: "ex-005",
            name: "Press Inclinado con Mancuernas",
            muscle: "chest",
            desc: "Enfocado en la porción clavicular del pectoral superior con rango completo.",
            tags: "• MANCUERNAS • HIPERTROFIA",
            category: "PECHO",
            level: "Intermedio",
            bg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        },
        {
            id: "ex-006",
            name: "Aperturas con Mancuernas",
            muscle: "chest",
            desc: "Aislamiento pectoral controlado para elongación de fibras musculares.",
            tags: "• MANCUERNAS • AISLAMIENTO",
            category: "PECHO",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        },
        {
            id: "ex-007",
            name: "Remo con Barra",
            muscle: "back",
            desc: "Tracción horizontal clave para densidad de espalda media y romboides.",
            tags: "• BARRA • FUERZA",
            category: "ESPALDA",
            level: "Intermedio",
            bg: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        },
        {
            id: "ex-008",
            name: "Jalón al Pecho en Polea",
            muscle: "back",
            desc: "Tracción vertical controlada ideal para progresar hacia dominadas.",
            tags: "• POLEA • HIPERTROFIA",
            category: "ESPALDA",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        },
        {
            id: "ex-009",
            name: "Peso Muerto Rumano",
            muscle: "legs",
            desc: "Bisagra de cadera enfocada en isquiotibiales, glúteos y cadena posterior.",
            tags: "• BARRA • CADENA POSTERIOR",
            category: "PIERNAS",
            level: "Intermedio",
            bg: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        },
        {
            id: "ex-010",
            name: "Prensa de Piernas 45°",
            muscle: "legs",
            desc: "Empuje guiado de tren inferior seguro para sobrecarga progresiva en cuádriceps.",
            tags: "• MÁQUINA • HIPERTROFIA",
            category: "PIERNAS",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        },
        {
            id: "ex-011",
            name: "Curl de Bíceps con Barra & Extensión Tríceps",
            muscle: "arms",
            desc: "Trabajo combinado de flexión y extensión de codo para desarrollo de brazos.",
            tags: "• BARRA / POLEA • BRAZOS",
            category: "HOMBROS / BRAZOS",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        },
        {
            id: "ex-012",
            name: "Plancha Isométrica Abdominal",
            muscle: "core",
            desc: "Estabilidad central anti-extensión para fortalecer abdomen profundo y zona lumbar.",
            tags: "• PESO CORPORAL • CORE",
            category: "CORE",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?auto=format&fit=crop&w=600&q=80",
            createdAt: "2026-01-10T00:00:00.000Z"
        }
    ],
    tokens: {}
};

function generarHash(password) {
    return crypto.createHash('sha256').update(password).digest('hex');
}

function initDB() {
    try {
        const carpeta = path.dirname(rutaBaseDatos);
        if (!fs.existsSync(carpeta)) {
            fs.mkdirSync(carpeta, { recursive: true });
        }
        if (!fs.existsSync(rutaBaseDatos)) {
            fs.writeFileSync(rutaBaseDatos, JSON.stringify(datosIniciales, null, 2), 'utf-8');
        }
    } catch (err) {
        if (err.code === 'EROFS' || err.code === 'EACCES' || err.code === 'EPERM') {
            rutaBaseDatos = path.join(os.tmpdir(), 'kinetix_db.json');
            try {
                if (!fs.existsSync(rutaBaseDatos)) {
                    fs.writeFileSync(rutaBaseDatos, JSON.stringify(datosIniciales, null, 2), 'utf-8');
                }
            } catch (tmpErr) {
                if (!memoriaRespaldo) {
                    memoriaRespaldo = JSON.parse(JSON.stringify(datosIniciales));
                }
            }
        } else if (!memoriaRespaldo) {
            memoriaRespaldo = JSON.parse(JSON.stringify(datosIniciales));
        }
    }
}

function readDB() {
    initDB();
    if (memoriaRespaldo) {
        return memoriaRespaldo;
    }
    try {
        const contenido = fs.readFileSync(rutaBaseDatos, 'utf-8');
        return JSON.parse(contenido);
    } catch (e) {
        return JSON.parse(JSON.stringify(datosIniciales));
    }
}

function writeDB(datos) {
    initDB();
    try {
        fs.writeFileSync(rutaBaseDatos, JSON.stringify(datos, null, 2), 'utf-8');
        memoriaRespaldo = null;
    } catch (err) {
        memoriaRespaldo = datos;
    }
}

module.exports = {
    hashPassword: generarHash,
    initDB,
    readDB,
    writeDB
};
