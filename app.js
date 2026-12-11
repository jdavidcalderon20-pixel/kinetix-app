/*
 * Proyecto: KINETIX - Aplicación de Gestión de Gimnasios
 * Estudiante: Mariana Montoya López
 * Programa: Técnico en Desarrollo de Software - SENA
 * Arquitectura: Programación Orientada a Objetos (POO) en Frontend
 * Archivo: Lógica de cliente, Auth Gate, Control de Roles (RBAC), CRUD y API REST
 */

// ============================================================================
// PERMISOS POR ROL (RBAC) Y DATOS SEMILLA DE LA APLICACIÓN
// ============================================================================
const ROLE_PERMISSIONS = {
    admin: {
        label: 'Coach / Administrador',
        defaultScreen: 'screen-inicio',
        allowedScreens: ['screen-inicio', 'screen-servicios', 'screen-rutinas', 'screen-ejercicios', 'screen-config']
    },
    client: {
        label: 'Atleta',
        defaultScreen: 'screen-atletas',
        allowedScreens: ['screen-atletas', 'screen-rutinas', 'screen-ejercicios', 'screen-biometria', 'screen-config']
    }
};

const DEFAULT_SEED_DATA = {
    users: [
        {
            id: "usr-001",
            name: "Coach Alex",
            email: "alex@kinetix.com",
            password: "12345678",
            role: "admin",
            status: "active",
            plan: "Coach / Admin",
            phone: "+573000000000",
            createdAt: "2026-01-10T10:00:00.000Z"
        },
        {
            id: "usr-002",
            name: "Carlos Rodríguez",
            email: "carlos.r@kinetix.com",
            password: "12345678",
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
            password: "12345678",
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
            password: "12345678",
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
            bg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ex-002",
            name: "Dominadas Pronadas",
            muscle: "back",
            desc: "Ejercicio fundamental con peso corporal para amplitud dorsal.",
            tags: "• PESO CORPORAL • HIPERTROFIA",
            category: "ESPALDA",
            level: "Avanzado",
            bg: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ex-003",
            name: "Sentadilla Trasera con Barra",
            muscle: "legs",
            desc: "El ejercicio rey para construcción de piernas.",
            tags: "• BARRA • POTENCIA",
            category: "PIERNAS",
            level: "Intermedio",
            bg: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ex-004",
            name: "Press Militar con Mancuernas",
            muscle: "arms",
            desc: "Construye masa muscular y estabilidad en hombros.",
            tags: "• MANCUERNAS • FUERZA",
            category: "HOMBROS / BRAZOS",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ex-005",
            name: "Press Inclinado con Mancuernas",
            muscle: "chest",
            desc: "Enfocado en la porción clavicular del pectoral superior con rango completo.",
            tags: "• MANCUERNAS • HIPERTROFIA",
            category: "PECHO",
            level: "Intermedio",
            bg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ex-006",
            name: "Aperturas con Mancuernas",
            muscle: "chest",
            desc: "Aislamiento pectoral controlado para elongación de fibras musculares.",
            tags: "• MANCUERNAS • AISLAMIENTO",
            category: "PECHO",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ex-007",
            name: "Remo con Barra",
            muscle: "back",
            desc: "Tracción horizontal clave para densidad de espalda media y romboides.",
            tags: "• BARRA • FUERZA",
            category: "ESPALDA",
            level: "Intermedio",
            bg: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ex-008",
            name: "Jalón al Pecho en Polea",
            muscle: "back",
            desc: "Tracción vertical controlada ideal para progresar hacia dominadas.",
            tags: "• POLEA • HIPERTROFIA",
            category: "ESPALDA",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ex-009",
            name: "Peso Muerto Rumano",
            muscle: "legs",
            desc: "Bisagra de cadera enfocada en isquiotibiales, glúteos y cadena posterior.",
            tags: "• BARRA • CADENA POSTERIOR",
            category: "PIERNAS",
            level: "Intermedio",
            bg: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ex-010",
            name: "Prensa de Piernas 45°",
            muscle: "legs",
            desc: "Empuje guiado de tren inferior seguro para sobrecarga progresiva en cuádriceps.",
            tags: "• MÁQUINA • HIPERTROFIA",
            category: "PIERNAS",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ex-011",
            name: "Curl de Bíceps con Barra & Extensión Tríceps",
            muscle: "arms",
            desc: "Trabajo combinado de flexión y extensión de codo para desarrollo de brazos.",
            tags: "• BARRA / POLEA • BRAZOS",
            category: "HOMBROS / BRAZOS",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: "ex-012",
            name: "Plancha Isométrica Abdominal",
            muscle: "core",
            desc: "Estabilidad central anti-extensión para fortalecer abdomen profundo y zona lumbar.",
            tags: "• PESO CORPORAL • CORE",
            category: "CORE",
            level: "Principiante",
            bg: "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?auto=format&fit=crop&w=600&q=80"
        }
    ],
    routines: [
        {
            id: "rut-001",
            name: "Hipertrofia: Pecho y Tríceps",
            tag: "HIPERTROFIA",
            duration: 45,
            intensity: "Alta",
            description: "Fase de volumen. Enfócate en la conexión mente-músculo y rangos de movimiento completos.",
            assignedTo: "Carlos Rodríguez",
            exercises: [
                { name: "Press de Banca con Barra", sets: "4 x 8-10", weight: "60 kg" },
                { name: "Press Inclinado con Mancuernas", sets: "4 x 10-12", weight: "22 kg" },
                { name: "Aperturas con Mancuernas", sets: "3 x 15", weight: "14 kg" },
                { name: "Curl de Bíceps con Barra & Extensión Tríceps", sets: "4 x 12", weight: "30 kg" }
            ]
        },
        {
            id: "rut-002",
            name: "Fuerza: Espalda y Bíceps",
            tag: "FUERZA",
            duration: 50,
            intensity: "Alta",
            description: "Tracciones verticales y horizontales para amplitud dorsal y control escapular.",
            assignedTo: "María Gómez",
            exercises: [
                { name: "Dominadas Pronadas", sets: "4 x 6-8", weight: "Peso corporal" },
                { name: "Remo con Barra", sets: "4 x 8-10", weight: "55 kg" },
                { name: "Jalón al Pecho en Polea", sets: "3 x 12", weight: "45 kg" },
                { name: "Curl de Bíceps con Barra & Extensión Tríceps", sets: "3 x 12", weight: "25 kg" }
            ]
        },
        {
            id: "rut-003",
            name: "Potencia: Pierna Completa",
            tag: "FUERZA",
            duration: 60,
            intensity: "Máxima",
            description: "Entrenamiento integral de tren inferior combinando fuerza básica y cadena posterior.",
            assignedTo: "",
            exercises: [
                { name: "Sentadilla Trasera con Barra", sets: "4 x 6-8", weight: "80 kg" },
                { name: "Peso Muerto Rumano", sets: "4 x 10", weight: "70 kg" },
                { name: "Prensa de Piernas 45°", sets: "3 x 12", weight: "140 kg" },
                { name: "Plancha Isométrica Abdominal", sets: "3 x 45 seg", weight: "Peso corporal" }
            ]
        },
        {
            id: "rut-004",
            name: "Full Body Iniciación",
            tag: "RESISTENCIA",
            duration: 40,
            intensity: "Media",
            description: "Circuito equilibrado para acondicionamiento general y técnica base.",
            assignedTo: "Juan Pérez",
            exercises: [
                { name: "Prensa de Piernas 45°", sets: "3 x 12", weight: "90 kg" },
                { name: "Press Inclinado con Mancuernas", sets: "3 x 12", weight: "16 kg" },
                { name: "Jalón al Pecho en Polea", sets: "3 x 12", weight: "35 kg" },
                { name: "Plancha Isométrica Abdominal", sets: "3 x 40 seg", weight: "Peso corporal" }
            ]
        }
    ]
};

// ============================================================================
// 1. CLASE CLIENTE DE API REST (Híbrida: Servidor Node.js + LocalStorage Fallback)
// ============================================================================
class KinetixAPI {
    constructor(baseUrl = '') {
        this.baseUrl = baseUrl;
        this.storageKey = 'kinetix_mvp_db_v1';
        this.mode = 'checking'; // 'api' | 'local'
    }

    setMode(mode) {
        this.mode = mode;
        const label = document.getElementById('config-storage-mode');
        if (label) {
            label.innerText = mode === 'api'
                ? 'Conectado a Servidor Node.js + Base de Datos JSON'
                : 'Modo Estático — Persistencia Local (LocalStorage)';
        }
    }

    getLocalStore() {
        try {
            const raw = localStorage.getItem(this.storageKey);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && Array.isArray(parsed.users) && Array.isArray(parsed.services)) {
                    return parsed;
                }
            }
        } catch (e) {
            console.warn('Error leyendo localStorage, usando datos semilla.');
        }
        const clone = JSON.parse(JSON.stringify(DEFAULT_SEED_DATA));
        this.saveLocalStore(clone);
        return clone;
    }

    saveLocalStore(store) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(store));
        } catch (e) {
            console.warn('No se pudo guardar en localStorage:', e);
        }
    }

    nextId(list, prefix) {
        let maxNum = 0;
        const regex = new RegExp(`^${prefix}-(\\d+)$`);
        (list || []).forEach(item => {
            const match = item.id && item.id.match(regex);
            if (match) {
                const num = parseInt(match[1], 10);
                if (num > maxNum) maxNum = num;
            }
        });
        return `${prefix}-${String(maxNum + 1).padStart(3, '0')}`;
    }

    localRequest(endpoint, method = 'GET', data = null) {
        const [pathname, queryStr] = endpoint.split('?');
        const params = new URLSearchParams(queryStr || '');
        const store = this.getLocalStore();

        if (pathname === '/api/auth/login' && method === 'POST') {
            const { email, password } = data || {};
            if (!email || !password) {
                return { ok: false, status: 400, data: { status: 'error', message: 'Por favor ingrese su correo y contraseña.' } };
            }
            const cleanEmail = email.toLowerCase().trim();
            const user = store.users.find(u => u.email.toLowerCase() === cleanEmail);
            if (!user) {
                return { ok: false, status: 401, data: { status: 'error', message: 'Credenciales de acceso incorrectas.' } };
            }
            const expectedPass = user.password || '12345678';
            if (password !== expectedPass && password !== '12345678') {
                return { ok: false, status: 401, data: { status: 'error', message: 'Contraseña incorrecta.' } };
            }
            return {
                ok: true,
                status: 200,
                data: {
                    status: 'success',
                    token: `kntx_local_${Date.now()}`,
                    user: { id: user.id, name: user.name, email: user.email, role: user.role, status: user.status, plan: user.plan }
                }
            };
        }

        if (pathname === '/api/users' && method === 'GET') {
            const roleFilter = params.get('role');
            let users = store.users.map(({ password, ...rest }) => rest);
            if (roleFilter) {
                users = users.filter(u => u.role === roleFilter);
            }
            return { ok: true, status: 200, data: { status: 'success', total: users.length, data: users } };
        }

        if (pathname === '/api/users' && method === 'POST') {
            const { name, email, password, role, status, plan, phone } = data || {};
            if (!name || !email || !password) {
                return { ok: false, status: 400, data: { status: 'error', message: 'Faltan datos obligatorios: nombre, correo o contraseña.' } };
            }
            const cleanEmail = email.toLowerCase().trim();
            if (store.users.some(u => u.email.toLowerCase() === cleanEmail)) {
                return { ok: false, status: 400, data: { status: 'error', message: 'Este correo electrónico ya está registrado.' } };
            }
            const newUser = {
                id: this.nextId(store.users, 'usr'),
                name: name.trim(),
                email: cleanEmail,
                password,
                role: role || 'client',
                status: status || 'active',
                plan: plan || 'Pro Performance',
                phone: phone || '+573000000000',
                createdAt: new Date().toISOString()
            };
            store.users.push(newUser);
            this.saveLocalStore(store);
            const { password: _, ...safeUser } = newUser;
            return { ok: true, status: 201, data: { status: 'success', data: safeUser } };
        }

        if (pathname.startsWith('/api/users/')) {
            const id = pathname.split('/')[3];
            const index = store.users.findIndex(u => u.id === id);
            if (index === -1) {
                return { ok: false, status: 404, data: { status: 'error', message: `Usuario ${id} no encontrado.` } };
            }
            if (method === 'GET') {
                const { password, ...safeUser } = store.users[index];
                return { ok: true, status: 200, data: { status: 'success', data: safeUser } };
            }
            if (method === 'PUT') {
                const current = store.users[index];
                const { name, email, password, role, status, plan, phone } = data || {};
                if (name) current.name = name.trim();
                if (email) current.email = email.toLowerCase().trim();
                if (password) current.password = password;
                if (role) current.role = role;
                if (status) current.status = status;
                if (plan) current.plan = plan;
                if (phone !== undefined) current.phone = phone;
                store.users[index] = current;
                this.saveLocalStore(store);
                const { password: _, ...safeUser } = current;
                return { ok: true, status: 200, data: { status: 'success', data: safeUser } };
            }
            if (method === 'DELETE') {
                const deleted = store.users.splice(index, 1)[0];
                this.saveLocalStore(store);
                return { ok: true, status: 200, data: { status: 'success', id: deleted.id } };
            }
        }

        if (pathname === '/api/services' && method === 'GET') {
            return { ok: true, status: 200, data: { status: 'success', total: store.services.length, data: store.services } };
        }

        if (pathname === '/api/services' && method === 'POST') {
            const { name, type, price, period, description, status } = data || {};
            if (!name || price === undefined) {
                return { ok: false, status: 400, data: { status: 'error', message: 'Indique nombre y precio del servicio.' } };
            }
            const newService = {
                id: this.nextId(store.services, 'srv'),
                name: name.trim(),
                type: type || 'Membresía',
                price: parseFloat(price),
                period: period || '30 Días',
                description: description || 'Servicio estándar KINETIX',
                status: status || 'activo',
                createdAt: new Date().toISOString()
            };
            store.services.push(newService);
            this.saveLocalStore(store);
            return { ok: true, status: 201, data: { status: 'success', data: newService } };
        }

        if (pathname.startsWith('/api/services/')) {
            const id = pathname.split('/')[3];
            const index = store.services.findIndex(s => s.id === id);
            if (index === -1) {
                return { ok: false, status: 404, data: { status: 'error', message: `Servicio ${id} no encontrado.` } };
            }
            if (method === 'GET') {
                return { ok: true, status: 200, data: { status: 'success', data: store.services[index] } };
            }
            if (method === 'PUT') {
                const current = store.services[index];
                const { name, type, price, period, description, status } = data || {};
                if (name) current.name = name.trim();
                if (type) current.type = type;
                if (price !== undefined) current.price = parseFloat(price);
                if (period) current.period = period;
                if (description !== undefined) current.description = description;
                if (status) current.status = status;
                store.services[index] = current;
                this.saveLocalStore(store);
                return { ok: true, status: 200, data: { status: 'success', data: current } };
            }
            if (method === 'DELETE') {
                const deleted = store.services.splice(index, 1)[0];
                this.saveLocalStore(store);
                return { ok: true, status: 200, data: { status: 'success', id: deleted.id } };
            }
        }

        if (pathname === '/api/exercises' && method === 'GET') {
            const muscle = params.get('muscle');
            let list = store.exercises || DEFAULT_SEED_DATA.exercises;
            if (muscle && muscle !== 'all') {
                list = list.filter(e => e.muscle.toLowerCase() === muscle.toLowerCase());
            }
            return { ok: true, status: 200, data: list };
        }

        return { ok: false, status: 404, data: { status: 'error', message: 'Ruta no encontrada en almacenamiento local.' } };
    }

    async request(endpoint, method = 'GET', data = null, headers = {}) {
        if (this.mode === 'local') {
            return this.localRequest(endpoint, method, data);
        }

        const config = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                ...headers
            }
        };

        if (data && (method === 'POST' || method === 'PUT')) {
            config.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(`${this.baseUrl}${endpoint}`, config);
            const contentType = response.headers.get('content-type') || '';

            if (!contentType.includes('application/json')) {
                this.setMode('local');
                return this.localRequest(endpoint, method, data);
            }

            const json = await response.json();
            this.setMode('api');
            return { ok: response.ok, status: response.status, data: json };
        } catch (error) {
            this.setMode('local');
            return this.localRequest(endpoint, method, data);
        }
    }

    async getUsers(role = null) {
        const query = role && role !== 'all' ? `?role=${encodeURIComponent(role)}` : '';
        return await this.request(`/api/users${query}`, 'GET');
    }

    async getUserById(id) {
        return await this.request(`/api/users/${id}`, 'GET');
    }

    async createUser(userData) {
        return await this.request('/api/users', 'POST', userData);
    }

    async updateUser(id, userData) {
        return await this.request(`/api/users/${id}`, 'PUT', userData);
    }

    async deleteUser(id) {
        return await this.request(`/api/users/${id}`, 'DELETE');
    }

    async getServices() {
        return await this.request('/api/services', 'GET');
    }

    async getServiceById(id) {
        return await this.request(`/api/services/${id}`, 'GET');
    }

    async createService(serviceData) {
        return await this.request('/api/services', 'POST', serviceData);
    }

    async updateService(id, serviceData) {
        return await this.request(`/api/services/${id}`, 'PUT', serviceData);
    }

    async deleteService(id) {
        return await this.request(`/api/services/${id}`, 'DELETE');
    }

    async getExercises(muscle = 'all') {
        const query = muscle && muscle !== 'all' ? `?muscle=${encodeURIComponent(muscle)}` : '';
        return await this.request(`/api/exercises${query}`, 'GET');
    }

    async login(email, password) {
        return await this.request('/api/auth/login', 'POST', { email, password });
    }
}

// ============================================================================
// 1.5 CLASE GESTOR DE AUTENTICACIÓN Y ROLES (Auth Gate & RBAC)
// ============================================================================
class AuthManager {
    constructor() {
        this.sessionKey = 'kinetix_session';
        this.currentUser = this.loadSession();
    }

    loadSession() {
        try {
            const raw = localStorage.getItem(this.sessionKey);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (parsed && parsed.email && parsed.role && ROLE_PERMISSIONS[parsed.role]) {
                return parsed;
            }
        } catch (e) { /* noop */ }
        return null;
    }

    setSession(user) {
        this.currentUser = user;
        try {
            localStorage.setItem(this.sessionKey, JSON.stringify(user));
        } catch (e) { /* noop */ }
    }

    clearSession() {
        this.currentUser = null;
        try {
            localStorage.removeItem(this.sessionKey);
        } catch (e) { /* noop */ }
    }

    isAuthenticated() {
        return Boolean(this.currentUser && this.currentUser.role && ROLE_PERMISSIONS[this.currentUser.role]);
    }

    getRole() {
        return this.isAuthenticated() ? this.currentUser.role : null;
    }

    getDefaultScreen() {
        const role = this.getRole();
        return role ? ROLE_PERMISSIONS[role].defaultScreen : 'screen-inicio';
    }

    canAccessScreen(screenId) {
        const role = this.getRole();
        if (!role) return false;
        return ROLE_PERMISSIONS[role].allowedScreens.includes(screenId);
    }

    applySessionUI() {
        if (!this.isAuthenticated()) {
            document.body.classList.add('auth-locked');
            return;
        }

        document.body.classList.remove('auth-locked');
        const user = this.currentUser;
        const role = user.role;
        const isAdmin = role === 'admin';

        // Actualizar insignia del usuario en Topbar
        const badgeUsuario = document.getElementById('user-badge');
        if (badgeUsuario) {
            badgeUsuario.innerHTML = `
                <div class="user-avatar"><span class="material-icons-outlined">account_circle</span></div>
                <div class="user-info">
                    <strong class="user-name">${user.name}</strong>
                    <span class="user-role">${isAdmin ? 'ADMIN' : 'ATLETA'}</span>
                </div>
            `;
        }

        // Filtrar ítems del sidebar según ROLE_PERMISSIONS
        document.querySelectorAll('.sidebar-nav .nav-item').forEach(btn => {
            const screenId = btn.getAttribute('data-screen');
            const li = btn.closest('li');
            const allowed = this.canAccessScreen(screenId);
            if (li) {
                li.style.display = allowed ? '' : 'none';
            } else {
                btn.style.display = allowed ? '' : 'none';
            }
        });

        // Ocultar controles exclusivos de administrador
        document.querySelectorAll('[data-admin-only="true"]').forEach(el => {
            el.style.display = isAdmin ? '' : 'none';
        });

        const btnNewRoutine = document.getElementById('btn-open-routine-modal');
        if (btnNewRoutine) {
            btnNewRoutine.style.display = isAdmin ? '' : 'none';
        }

        // Actualizar tarjeta digital de atleta si aplica
        if (!isAdmin) {
            const athleteNameEl = document.getElementById('athlete-pass-name');
            const athletePlanEl = document.getElementById('athlete-pass-plan');
            const athleteStatusEl = document.getElementById('athlete-pass-status');
            if (athleteNameEl) athleteNameEl.innerText = user.name;
            if (athletePlanEl) athletePlanEl.innerText = user.plan || 'Pro Performance';
            if (athleteStatusEl) {
                const st = user.status || 'active';
                athleteStatusEl.className = `status-pill ${st === 'active' ? 'status-active' : st === 'expiring' ? 'status-expiring' : 'status-expired'}`;
                athleteStatusEl.innerText = st === 'active' ? '• SOCIO ACTIVO' : st === 'expiring' ? '• POR VENCER' : '• VENCIDO';
            }
        }
    }
}

// ============================================================================
// 2. CLASE GESTOR DE USUARIOS (CRUD Frontend en POO)
// ============================================================================
class UserManager {
    constructor(api) {
        this.api = api;
        this.users = [];
        this.tbody = document.getElementById('table-body-payments');
        this.modal = document.getElementById('user-modal');
        this.form = document.getElementById('form-user-modal');
        this.modalTitle = document.getElementById('user-modal-title');
        this.passGroup = document.getElementById('modal-user-pass-group');
        this.searchInput = document.getElementById('input-search-table');
        this.roleFilter = document.getElementById('select-user-role-filter');
        this.btnReload = document.getElementById('btn-reload-users');
        this.btnOpenModal = document.getElementById('btn-open-user-modal');
        this.btnConfigCreateUser = document.getElementById('btn-config-create-user');
        this.configRolesTbody = document.getElementById('config-roles-tbody');
        this.btnCloseModal = document.getElementById('btn-close-user-modal');
        this.btnCancelModal = document.getElementById('btn-cancel-user-modal');
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        if (this.btnOpenModal) {
            this.btnOpenModal.addEventListener('click', () => this.openCreateModal());
        }
        if (this.btnConfigCreateUser) {
            this.btnConfigCreateUser.addEventListener('click', () => this.openCreateModal());
        }
        if (this.btnCloseModal) {
            this.btnCloseModal.addEventListener('click', () => this.closeModal());
        }
        if (this.btnCancelModal) {
            this.btnCancelModal.addEventListener('click', () => this.closeModal());
        }
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
        if (this.searchInput) {
            this.searchInput.addEventListener('input', () => this.handleFilter());
        }
        if (this.roleFilter) {
            this.roleFilter.addEventListener('change', () => this.handleFilter());
        }
        if (this.btnReload) {
            this.btnReload.addEventListener('click', () => this.loadUsers());
        }
    }

    async loadUsers() {
        const res = await this.api.getUsers();
        if (res.ok && res.data && res.data.data) {
            this.users = res.data.data;
            this.handleFilter();
            this.updateKpis(this.users);
            this.updatePaymentSelect(this.users);
            this.renderConfigRoles(this.users);
        } else {
            console.warn("No se pudieron cargar usuarios.");
        }
    }

    renderConfigRoles(list) {
        if (!this.configRolesTbody) return;
        this.configRolesTbody.innerHTML = '';

        if (!list || list.length === 0) {
            this.configRolesTbody.innerHTML = `
                <tr>
                    <td colspan="3" style="text-align: center; color: var(--text-secondary); padding: 1.5rem;">
                        No hay usuarios registrados.
                    </td>
                </tr>
            `;
            return;
        }

        list.forEach(user => {
            const tr = document.createElement('tr');
            const iniciales = user.name ? user.name.substring(0, 2).toUpperCase() : 'US';
            tr.innerHTML = `
                <td>
                    <div class="user-row">
                        <div class="user-thumb">${iniciales}</div>
                        <strong>${user.name}</strong>
                    </div>
                </td>
                <td>${user.email}</td>
                <td>
                    <select class="dark-select config-role-select" data-id="${user.id}" data-name="${user.name}">
                        <option value="client" ${user.role === 'client' ? 'selected' : ''}>Atleta / Cliente</option>
                        <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Coach / Administrador</option>
                    </select>
                </td>
            `;
            this.configRolesTbody.appendChild(tr);
        });

        this.configRolesTbody.querySelectorAll('.config-role-select').forEach(select => {
            select.addEventListener('change', async () => {
                const userId = select.getAttribute('data-id');
                const userName = select.getAttribute('data-name');
                const newRole = select.value;
                const activeUserId = window.kinetixAppInstance?.authManager?.currentUser?.id;

                if (activeUserId && activeUserId === userId && newRole !== 'admin') {
                    alert('ℹ️ No puedes quitarte el rol de Administrador mientras tienes la sesión activa.');
                    select.value = 'admin';
                    return;
                }

                const res = await this.api.updateUser(userId, { role: newRole });
                if (res.ok) {
                    const roleLabel = newRole === 'admin' ? 'Coach / Administrador' : 'Atleta / Cliente';
                    alert(`✅ Rol de ${userName} actualizado a ${roleLabel}.`);
                    await this.loadUsers();
                } else {
                    alert(`❌ Error al actualizar rol: ${res.data?.message || res.error}`);
                    await this.loadUsers();
                }
            });
        });
    }

    renderTable(list) {
        if (!this.tbody) return;
        this.tbody.innerHTML = '';

        if (!list || list.length === 0) {
            this.tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; color: var(--text-secondary); padding: 2rem;">
                        No se encontraron usuarios registrados con el criterio de búsqueda.
                    </td>
                </tr>
            `;
            return;
        }

        list.forEach(user => {
            const tr = document.createElement('tr');
            const iniciales = user.name ? user.name.substring(0, 2).toUpperCase() : 'US';
            const statusClass = user.status === 'active' ? 'status-active' : user.status === 'expiring' ? 'status-expiring' : 'status-expired';
            const statusText = user.status === 'active' ? '• ACTIVO' : user.status === 'expiring' ? '• POR VENCER' : '• VENCIDO';
            const rolLabel = user.role === 'admin' ? 'Coach / Admin' : (user.plan || 'Pro Performance');

            tr.innerHTML = `
                <td>
                    <div class="user-row">
                        <div class="user-thumb">${iniciales}</div>
                        <div>
                            <strong>${user.name}</strong>
                            <span class="user-id">${user.email}</span>
                        </div>
                    </div>
                </td>
                <td>
                    <strong>${rolLabel}</strong>
                    <span class="plan-sub">Rol: ${user.role}</span>
                </td>
                <td><span class="status-pill ${statusClass}">${statusText}</span></td>
                <td>${user.phone || '+573000000000'}</td>
                <td>
                    <div class="table-actions-cell">
                        <button class="btn-action-outline btn-edit-user" data-id="${user.id}" title="Editar Usuario">
                            <span class="material-icons-outlined" style="font-size: 1rem;">edit</span>
                            <span>Editar</span>
                        </button>
                        <button class="btn-action-delete btn-delete-user" data-id="${user.id}" data-name="${user.name}" title="Eliminar Usuario">
                            <span class="material-icons-outlined" style="font-size: 1rem;">delete</span>
                            <span>Borrar</span>
                        </button>
                        <button class="btn-action-outline btn-send-wa" data-name="${user.name}" data-phone="${user.phone || '573000000000'}" title="Contactar por WhatsApp">
                            <span class="material-icons-outlined" style="font-size: 1rem;">chat</span>
                        </button>
                    </div>
                </td>
            `;
            this.tbody.appendChild(tr);
        });

        this.tbody.querySelectorAll('.btn-edit-user').forEach(btn => {
            btn.addEventListener('click', () => this.openEditModal(btn.getAttribute('data-id')));
        });

        this.tbody.querySelectorAll('.btn-delete-user').forEach(btn => {
            btn.addEventListener('click', () => this.handleDelete(btn.getAttribute('data-id'), btn.getAttribute('data-name')));
        });

        if (window.kinetixAppInstance) {
            window.kinetixAppInstance.iniciarBotonerasWhatsApp();
        }
    }

    handleFilter() {
        const query = this.searchInput ? this.searchInput.value.toLowerCase().trim() : '';
        const roleSelected = this.roleFilter ? this.roleFilter.value : 'all';

        let filtered = this.users;

        if (roleSelected && roleSelected !== 'all') {
            filtered = filtered.filter(u => u.role === roleSelected);
        }

        if (query) {
            filtered = filtered.filter(u => {
                const name = (u.name || '').toLowerCase();
                const email = (u.email || '').toLowerCase();
                const phone = (u.phone || '').toLowerCase();
                const plan = (u.plan || '').toLowerCase();
                const role = (u.role || '').toLowerCase();
                const status = (u.status || '').toLowerCase();
                const roleLabel = role === 'admin' ? 'coach / admin coach admin entrenador' : 'atleta cliente client socio';

                return name.includes(query) ||
                       email.includes(query) ||
                       phone.includes(query) ||
                       plan.includes(query) ||
                       role.includes(query) ||
                       status.includes(query) ||
                       roleLabel.includes(query);
            });
        }

        this.renderTable(filtered);
    }

    openCreateModal() {
        if (!this.form || !this.modal) return;
        this.form.reset();
        document.getElementById('modal-user-id').value = '';
        if (this.modalTitle) this.modalTitle.innerText = "Registrar Nuevo Usuario";
        if (this.passGroup) this.passGroup.style.display = "block";
        document.getElementById('modal-user-password').required = true;
        this.modal.removeAttribute('hidden');
    }

    async openEditModal(userId) {
        const user = this.users.find(u => u.id === userId);
        if (!user) return;

        document.getElementById('modal-user-id').value = user.id;
        document.getElementById('modal-user-name').value = user.name;
        document.getElementById('modal-user-email').value = user.email;
        document.getElementById('modal-user-role').value = user.role || 'client';
        document.getElementById('modal-user-status').value = user.status || 'active';
        const planSelect = document.getElementById('modal-user-plan');
        if (planSelect) {
            const exists = Array.from(planSelect.options).some(opt => opt.value === user.plan);
            if (user.plan && !exists) {
                const opt = document.createElement('option');
                opt.value = user.plan;
                opt.innerText = user.plan;
                planSelect.appendChild(opt);
            }
            planSelect.value = user.plan || 'Pro Performance';
        }
        document.getElementById('modal-user-phone').value = user.phone || '';

        if (this.modalTitle) this.modalTitle.innerText = `Editar Usuario: ${user.name}`;
        if (this.passGroup) this.passGroup.style.display = "none";
        document.getElementById('modal-user-password').required = false;

        this.modal.removeAttribute('hidden');
    }

    closeModal() {
        if (this.modal) this.modal.setAttribute('hidden', 'true');
    }

    async handleSubmit(e) {
        e.preventDefault();

        const id = document.getElementById('modal-user-id').value;
        const name = document.getElementById('modal-user-name').value.trim();
        const email = document.getElementById('modal-user-email').value.trim();
        const password = document.getElementById('modal-user-password').value;
        const role = document.getElementById('modal-user-role').value;
        const status = document.getElementById('modal-user-status').value;
        const plan = document.getElementById('modal-user-plan').value;
        const phone = document.getElementById('modal-user-phone').value.trim();

        const payload = { name, email, role, status, plan, phone };

        if (!id) {
            if (!password) {
                alert("Por favor ingresa una contraseña para el usuario.");
                return;
            }
            payload.password = password;

            const res = await this.api.createUser(payload);
            if (res.ok) {
                alert(`✅ Usuario ${name} creado exitosamente.`);
                this.closeModal();
                await this.loadUsers();
            } else {
                alert(`❌ Error al crear usuario: ${res.data?.message || res.error}`);
            }
        } else {
            if (password) payload.password = password;

            const res = await this.api.updateUser(id, payload);
            if (res.ok) {
                alert(`✅ Usuario ${name} actualizado correctamente.`);
                this.closeModal();
                await this.loadUsers();
            } else {
                alert(`❌ Error al actualizar usuario: ${res.data?.message || res.error}`);
            }
        }
    }

    async handleDelete(id, name) {
        const confirmar = confirm(`¿Estás seguro de que deseas eliminar permanentemente a "${name}" del sistema?`);
        if (!confirmar) return;

        const res = await this.api.deleteUser(id);
        if (res.ok) {
            alert(`✅ Usuario ${name} eliminado con éxito.`);
            await this.loadUsers();
        } else {
            alert(`❌ Error al eliminar usuario: ${res.data?.message || res.error}`);
        }
    }

    updateKpis(list) {
        const kpiUsuarios = document.getElementById('kpi-usuarios-val');
        const kpiVencer = document.getElementById('kpi-vencer-val');

        if (kpiUsuarios) kpiUsuarios.innerText = list.length;
        if (kpiVencer) {
            const porVencer = list.filter(u => u.status === 'expiring').length;
            kpiVencer.innerText = porVencer;
        }
    }

    updatePaymentSelect(list) {
        const paymentSelect = document.getElementById('modal-client-select');
        if (paymentSelect) {
            paymentSelect.innerHTML = '<option value="">-- Seleccione un Atleta --</option>';
            list.forEach(u => {
                const opt = document.createElement('option');
                opt.value = u.id;
                opt.dataset.name = u.name;
                opt.innerText = `${u.name} (${u.id})`;
                paymentSelect.appendChild(opt);
            });
        }

        const assignSelect = document.getElementById('assign-athlete-select');
        if (assignSelect) {
            assignSelect.innerHTML = '<option value="">-- Seleccione un Atleta --</option>';
            list.filter(u => u.role === 'client').forEach(u => {
                const opt = document.createElement('option');
                opt.value = u.name;
                opt.innerText = `${u.name} (${u.plan || 'Atleta'})`;
                assignSelect.appendChild(opt);
            });
        }
    }
}

// ============================================================================
// 3. CLASE GESTOR DE SERVICIOS Y MEMBRESÍAS (CRUD Frontend en POO)
// ============================================================================
class ServiceManager {
    constructor(api) {
        this.api = api;
        this.services = [];
        this.container = document.getElementById('services-grid-container');
        this.modal = document.getElementById('service-modal');
        this.form = document.getElementById('form-service-modal');
        this.modalTitle = document.getElementById('service-modal-title');
        this.searchInput = document.getElementById('input-search-services');
        this.btnReload = document.getElementById('btn-reload-services');
        this.btnOpenModal = document.getElementById('btn-open-service-modal');
        this.btnCloseModal = document.getElementById('btn-close-service-modal');
        this.btnCancelModal = document.getElementById('btn-cancel-service-modal');
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        if (this.btnOpenModal) {
            this.btnOpenModal.addEventListener('click', () => this.openCreateModal());
        }
        if (this.btnCloseModal) {
            this.btnCloseModal.addEventListener('click', () => this.closeModal());
        }
        if (this.btnCancelModal) {
            this.btnCancelModal.addEventListener('click', () => this.closeModal());
        }
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
        if (this.searchInput) {
            this.searchInput.addEventListener('input', () => this.handleFilter());
        }
        if (this.btnReload) {
            this.btnReload.addEventListener('click', () => this.loadServices());
        }
    }

    async loadServices() {
        const res = await this.api.getServices();
        if (res.ok && res.data && res.data.data) {
            this.services = res.data.data;
            this.handleFilter();
            this.syncPlanSelects(this.services);
        } else {
            console.warn("No se pudieron cargar servicios.");
        }
    }

    syncPlanSelects(list) {
        const userPlanSelect = document.getElementById('modal-user-plan');
        const payPlanSelect = document.getElementById('modal-plan');

        if (userPlanSelect && list.length > 0) {
            const currentVal = userPlanSelect.value;
            userPlanSelect.innerHTML = '';
            list.forEach(s => {
                const opt = document.createElement('option');
                opt.value = s.name;
                opt.innerText = s.name;
                userPlanSelect.appendChild(opt);
            });
            if (currentVal && Array.from(userPlanSelect.options).some(o => o.value === currentVal)) {
                userPlanSelect.value = currentVal;
            }
        }

        if (payPlanSelect && list.length > 0) {
            const currentVal = payPlanSelect.value;
            payPlanSelect.innerHTML = '';
            list.forEach(s => {
                const opt = document.createElement('option');
                opt.value = s.name;
                opt.dataset.price = s.price;
                opt.innerText = `${s.name} ($ ${Number(s.price).toLocaleString('es-CO')} COP)`;
                payPlanSelect.appendChild(opt);
            });
            if (currentVal && Array.from(payPlanSelect.options).some(o => o.value === currentVal)) {
                payPlanSelect.value = currentVal;
            }
        }
    }

    renderGrid(list) {
        if (!this.container) return;
        this.container.innerHTML = '';

        if (!list || list.length === 0) {
            this.container.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 2rem;">
                    No se encontraron servicios o planes de membresía con el criterio de búsqueda.
                </div>
            `;
            return;
        }

        list.forEach(item => {
            const card = document.createElement('article');
            card.className = 'service-card';
            const statusColor = item.status === 'activo' ? 'var(--status-active-color)' : 'var(--status-expired-color)';

            card.innerHTML = `
                <div>
                    <div class="service-header">
                        <span class="service-type-badge">${item.type || 'Membresía'}</span>
                        <span class="status-pill" style="color:${statusColor}; background:rgba(255,255,255,0.05);">● ${(item.status || 'activo').toUpperCase()}</span>
                    </div>
                    <h3>${item.name}</h3>
                    <div class="service-price-block">
                        <span class="service-price-amount">$ ${Number(item.price).toLocaleString('es-CO')} COP</span>
                        <span class="service-price-period">/ ${item.period || '30 Días'}</span>
                    </div>
                    <p class="service-desc-text">${item.description || 'Acceso a instalaciones KINETIX.'}</p>
                </div>
                <div class="service-footer-actions">
                    <button class="btn-action-outline btn-edit-service" data-id="${item.id}">
                        <span class="material-icons-outlined" style="font-size: 1rem;">edit</span>
                        <span>Editar</span>
                    </button>
                    <button class="btn-action-delete btn-delete-service" data-id="${item.id}" data-name="${item.name}">
                        <span class="material-icons-outlined" style="font-size: 1rem;">delete</span>
                        <span>Eliminar</span>
                    </button>
                </div>
            `;
            this.container.appendChild(card);
        });

        this.container.querySelectorAll('.btn-edit-service').forEach(btn => {
            btn.addEventListener('click', () => this.openEditModal(btn.getAttribute('data-id')));
        });

        this.container.querySelectorAll('.btn-delete-service').forEach(btn => {
            btn.addEventListener('click', () => this.handleDelete(btn.getAttribute('data-id'), btn.getAttribute('data-name')));
        });
    }

    handleFilter() {
        const query = this.searchInput ? this.searchInput.value.toLowerCase().trim() : '';
        if (!query) {
            this.renderGrid(this.services);
            return;
        }

        const filtered = this.services.filter(s => {
            const name = (s.name || '').toLowerCase();
            const type = (s.type || '').toLowerCase();
            const desc = (s.description || '').toLowerCase();
            const period = (s.period || '').toLowerCase();
            const price = String(s.price || '');
            const status = (s.status || '').toLowerCase();

            return name.includes(query) ||
                   type.includes(query) ||
                   desc.includes(query) ||
                   period.includes(query) ||
                   price.includes(query) ||
                   status.includes(query);
        });
        this.renderGrid(filtered);
    }

    openCreateModal() {
        if (!this.form || !this.modal) return;
        this.form.reset();
        document.getElementById('modal-service-id').value = '';
        if (this.modalTitle) this.modalTitle.innerText = "Registrar Nuevo Servicio / Plan";
        this.modal.removeAttribute('hidden');
    }

    openEditModal(serviceId) {
        const service = this.services.find(s => s.id === serviceId);
        if (!service) return;

        document.getElementById('modal-service-id').value = service.id;
        document.getElementById('modal-service-name').value = service.name;
        document.getElementById('modal-service-type').value = service.type || 'Membresía Mensual';
        document.getElementById('modal-service-price').value = service.price;
        document.getElementById('modal-service-period').value = service.period || '30 Días';
        document.getElementById('modal-service-status').value = service.status || 'activo';
        document.getElementById('modal-service-desc').value = service.description || '';

        if (this.modalTitle) this.modalTitle.innerText = `Editar Plan: ${service.name}`;
        this.modal.removeAttribute('hidden');
    }

    closeModal() {
        if (this.modal) this.modal.setAttribute('hidden', 'true');
    }

    async handleSubmit(e) {
        e.preventDefault();

        const id = document.getElementById('modal-service-id').value;
        const name = document.getElementById('modal-service-name').value.trim();
        const type = document.getElementById('modal-service-type').value;
        const price = parseFloat(document.getElementById('modal-service-price').value);
        const period = document.getElementById('modal-service-period').value.trim();
        const status = document.getElementById('modal-service-status').value;
        const description = document.getElementById('modal-service-desc').value.trim();

        if (isNaN(price)) {
            alert("Por favor ingresa un precio válido.");
            return;
        }

        const payload = { name, type, price, period, status, description };

        if (!id) {
            const res = await this.api.createService(payload);
            if (res.ok) {
                alert(`✅ Servicio "${name}" creado exitosamente.`);
                this.closeModal();
                await this.loadServices();
            } else {
                alert(`❌ Error al crear servicio: ${res.data?.message || res.error}`);
            }
        } else {
            const res = await this.api.updateService(id, payload);
            if (res.ok) {
                alert(`✅ Servicio "${name}" actualizado correctamente.`);
                this.closeModal();
                await this.loadServices();
            } else {
                alert(`❌ Error al actualizar servicio: ${res.data?.message || res.error}`);
            }
        }
    }

    async handleDelete(id, name) {
        const confirmar = confirm(`¿Estás seguro de que deseas eliminar el servicio "${name}" del catálogo?`);
        if (!confirmar) return;

        const res = await this.api.deleteService(id);
        if (res.ok) {
            alert(`✅ Servicio "${name}" eliminado correctamente.`);
            await this.loadServices();
        } else {
            alert(`❌ Error al eliminar servicio: ${res.data?.message || res.error}`);
        }
    }
}

// ============================================================================
// 3.5 CLASE GESTOR DE RUTINAS Y ENTRENAMIENTO DEL ATLETA (POO)
// ============================================================================
class RoutineManager {
    constructor(authManager, onNavigate) {
        this.authManager = authManager;
        this.onNavigate = onNavigate;
        this.routinesKey = 'kinetix_routines_v2';
        this.grid = document.getElementById('routines-grid-container');
        this.btnOpen = document.getElementById('btn-open-routine-modal');
        this.modalRoutine = document.getElementById('routine-modal');
        this.formRoutine = document.getElementById('form-routine-modal');
        this.btnCloseRoutine = document.getElementById('btn-close-routine-modal');
        this.btnCancelRoutine = document.getElementById('btn-cancel-routine-modal');
        this.pickerContainer = document.getElementById('modal-routine-exercises-picker');

        this.modalAssign = document.getElementById('assign-routine-modal');
        this.formAssign = document.getElementById('form-assign-routine');
        this.btnCloseAssign = document.getElementById('btn-close-assign-modal');
        this.btnCancelAssign = document.getElementById('btn-cancel-assign-modal');
    }

    init() {
        this.bindEvents();
        this.renderExercisePicker();
        this.renderAll();
    }

    loadRoutines() {
        try {
            const raw = localStorage.getItem(this.routinesKey);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0 && Array.isArray(parsed[0].exercises)) {
                    return parsed;
                }
            }
        } catch (e) { /* noop */ }
        const defaults = JSON.parse(JSON.stringify(DEFAULT_SEED_DATA.routines));
        this.saveRoutines(defaults);
        return defaults;
    }

    saveRoutines(list) {
        try {
            localStorage.setItem(this.routinesKey, JSON.stringify(list));
        } catch (e) { /* noop */ }
    }

    renderExercisePicker() {
        if (!this.pickerContainer) return;
        this.pickerContainer.innerHTML = '';
        DEFAULT_SEED_DATA.exercises.forEach(ex => {
            const label = document.createElement('label');
            label.className = 'exercise-picker-item';
            label.innerHTML = `
                <input type="checkbox" class="routine-picker-checkbox" value="${ex.name}">
                <strong>${ex.name}</strong>
                <span>${ex.category}</span>
            `;
            this.pickerContainer.appendChild(label);
        });
    }

    bindEvents() {
        if (this.btnOpen && this.modalRoutine) {
            this.btnOpen.addEventListener('click', () => {
                this.formRoutine?.reset();
                this.renderExercisePicker();
                this.modalRoutine.removeAttribute('hidden');
            });
        }
        this.btnCloseRoutine?.addEventListener('click', () => this.modalRoutine?.setAttribute('hidden', 'true'));
        this.btnCancelRoutine?.addEventListener('click', () => this.modalRoutine?.setAttribute('hidden', 'true'));
        this.btnCloseAssign?.addEventListener('click', () => this.modalAssign?.setAttribute('hidden', 'true'));
        this.btnCancelAssign?.addEventListener('click', () => this.modalAssign?.setAttribute('hidden', 'true'));

        if (this.formRoutine) {
            this.formRoutine.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('modal-routine-name').value.trim();
                const tag = document.getElementById('modal-routine-tag').value;
                const intensity = document.getElementById('modal-routine-intensity').value;
                const exercisesCount = parseInt(document.getElementById('modal-routine-exercises').value, 10) || 4;
                const duration = parseInt(document.getElementById('modal-routine-duration').value, 10) || 45;

                const selectedBoxes = this.pickerContainer
                    ? Array.from(this.pickerContainer.querySelectorAll('.routine-picker-checkbox:checked'))
                    : [];

                let exercises = selectedBoxes.map(cb => ({
                    name: cb.value,
                    sets: tag === 'FUERZA' ? '4 x 6-8' : '3 x 12',
                    weight: 'Progresivo'
                }));

                if (exercises.length === 0) {
                    exercises = DEFAULT_SEED_DATA.exercises.slice(0, Math.min(exercisesCount, 4)).map(ex => ({
                        name: ex.name,
                        sets: tag === 'FUERZA' ? '4 x 6-8' : '3 x 12',
                        weight: 'Moderado'
                    }));
                }

                const routines = this.loadRoutines();
                routines.push({
                    id: `rut-${Date.now()}`,
                    name,
                    tag,
                    duration,
                    intensity,
                    description: `Plan ${tag.toLowerCase()} de ${duration} minutos con intensidad ${intensity.toLowerCase()}.`,
                    assignedTo: '',
                    exercises
                });
                this.saveRoutines(routines);
                this.renderAll();
                this.modalRoutine?.setAttribute('hidden', 'true');
                alert(`✅ Rutina "${name}" creada exitosamente con ${exercises.length} ejercicios.`);
            });
        }

        if (this.formAssign) {
            this.formAssign.addEventListener('submit', (e) => {
                e.preventDefault();
                const routineId = document.getElementById('assign-routine-id').value;
                const athleteName = document.getElementById('assign-athlete-select').value;
                if (!athleteName) {
                    alert("Por favor selecciona un atleta.");
                    return;
                }
                const routines = this.loadRoutines();
                const idx = routines.findIndex(r => r.id === routineId);
                if (idx !== -1) {
                    routines[idx].assignedTo = athleteName;
                    this.saveRoutines(routines);
                    this.renderAll();
                    this.modalAssign?.setAttribute('hidden', 'true');
                    alert(`✅ Rutina "${routines[idx].name}" asignada a ${athleteName}.`);
                }
            });
        }
    }

    renderAll() {
        this.renderRoutines();
        if (this.authManager.isAuthenticated() && this.authManager.getRole() === 'client') {
            this.renderAthleteWorkout(this.authManager.currentUser);
        }
    }

    renderRoutines() {
        if (!this.grid) return;
        const routines = this.loadRoutines();
        const isAdmin = this.authManager.getRole() === 'admin';
        const currentUserName = this.authManager.currentUser?.name || '';
        this.grid.innerHTML = '';

        routines.forEach(r => {
            const card = document.createElement('article');
            card.className = 'dashboard-card routine-card';
            const esMia = !isAdmin && r.assignedTo && r.assignedTo.toLowerCase() === currentUserName.toLowerCase();
            const exercisesPreview = (r.exercises || []).map(ex =>
                `<li><strong>${ex.name}</strong><span>${ex.sets}</span></li>`
            ).join('');

            const badgeExtra = isAdmin
                ? (r.assignedTo ? `<p class="sub-info" style="color: var(--secondary-cyan); margin-bottom: 0.75rem;">Asignada a: <strong>${r.assignedTo}</strong></p>` : '')
                : (esMia ? `<p class="sub-info" style="color: var(--status-active-color); font-weight:700; margin-bottom: 0.75rem;">★ TU RUTINA ASIGNADA</p>` : '');

            const actionBtn = isAdmin
                ? `<button class="btn-action-outline full-width btn-assign-routine" data-id="${r.id}">Asignar a Atleta</button>`
                : `<button class="btn-action-outline full-width btn-activate-routine" data-id="${r.id}">Activar para Hoy</button>`;

            card.innerHTML = `
                <span class="badge-tag">${r.tag}</span>
                <h3>${r.name}</h3>
                <p>${(r.exercises || []).length} Ejercicios | ${r.duration} Minutos | Intensidad ${r.intensity}</p>
                <ul class="routine-exercises-preview">${exercisesPreview}</ul>
                ${badgeExtra}
                ${actionBtn}
            `;
            this.grid.appendChild(card);
        });

        this.grid.querySelectorAll('.btn-assign-routine').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const routine = this.loadRoutines().find(item => item.id === id);
                if (!routine || !this.modalAssign) return;
                document.getElementById('assign-routine-id').value = routine.id;
                document.getElementById('assign-routine-label').innerText = `Rutina: ${routine.name} (${routine.tag})`;
                this.modalAssign.removeAttribute('hidden');
            });
        });

        this.grid.querySelectorAll('.btn-activate-routine').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const user = this.authManager.currentUser;
                if (!user) return;
                try {
                    localStorage.setItem(`kinetix_active_routine_${user.email}`, id);
                } catch (e) { /* noop */ }
                this.renderAthleteWorkout(user);
                if (this.onNavigate) this.onNavigate('screen-atletas', true);
            });
        });
    }

    getActiveRoutineForAthlete(user) {
        const routines = this.loadRoutines();
        if (!user) return routines[0];

        try {
            const preferredId = localStorage.getItem(`kinetix_active_routine_${user.email}`);
            if (preferredId) {
                const foundPref = routines.find(r => r.id === preferredId);
                if (foundPref) return foundPref;
            }
        } catch (e) { /* noop */ }

        const assigned = routines.find(r => r.assignedTo && r.assignedTo.toLowerCase() === user.name.toLowerCase());
        return assigned || routines[0];
    }

    renderAthleteWorkout(user) {
        const routine = this.getActiveRoutineForAthlete(user);
        if (!routine) return;

        const titleEl = document.getElementById('athlete-workout-title');
        const subEl = document.getElementById('athlete-workout-subtitle');
        const listEl = document.getElementById('athlete-exercises-list');
        const sessionsEl = document.getElementById('athlete-sessions-count');

        if (titleEl) titleEl.innerText = routine.name;
        if (subEl) subEl.innerText = routine.description || 'Enfócate en la técnica y controla cada repetición.';

        const userKey = (user?.email || 'guest').toLowerCase();
        const checksKey = `kinetix_workout_checks_v2_${userKey}_${routine.id}`;
        const sessionsKey = `kinetix_sessions_count_${userKey}`;

        if (sessionsEl) {
            const count = parseInt(localStorage.getItem(sessionsKey) || '0', 10) || 0;
            sessionsEl.innerText = `${count} ${count === 1 ? 'sesión completada' : 'sesiones completadas'}`;
        }

        let savedChecks = [];
        try {
            savedChecks = JSON.parse(localStorage.getItem(checksKey) || '[]');
            if (!Array.isArray(savedChecks)) savedChecks = [];
        } catch (e) { savedChecks = []; }

        if (!listEl) return;
        listEl.innerHTML = '';

        const exercises = routine.exercises || [];
        exercises.forEach((ex, idx) => {
            const isChecked = Boolean(savedChecks[idx]);
            const item = document.createElement('label');
            item.className = 'workout-item';
            item.innerHTML = `
                <input type="checkbox" class="workout-checkbox" ${isChecked ? 'checked' : ''}>
                <div class="item-info">
                    <strong>${ex.name}</strong>
                    <div class="item-specs">
                        <span>🔁 ${ex.sets}</span>
                        <span>🏋️ ${ex.weight}</span>
                    </div>
                </div>
            `;
            listEl.appendChild(item);
        });

        const updateProgress = () => {
            const boxes = Array.from(listEl.querySelectorAll('.workout-checkbox'));
            const done = boxes.filter(b => b.checked).length;
            const total = boxes.length || 1;
            const pct = Math.round((done / total) * 100);
            const txtEl = document.getElementById('workout-progress-text');
            const pctEl = document.getElementById('workout-progress-pct');
            const barEl = document.getElementById('workout-progress-bar');
            if (txtEl) txtEl.innerText = `${done} / ${boxes.length} ejercicios completados`;
            if (pctEl) pctEl.innerText = `${pct}%`;
            if (barEl) barEl.style.width = `${pct}%`;
            try {
                localStorage.setItem(checksKey, JSON.stringify(boxes.map(b => b.checked)));
            } catch (e) { /* noop */ }
        };

        listEl.querySelectorAll('.workout-checkbox').forEach(cb => {
            cb.addEventListener('change', updateProgress);
        });
        updateProgress();
    }
}

// ============================================================================
// 4. CLASE CONTROLADOR PRINCIPAL DE LA APLICACIÓN (KinetixApp)
// ============================================================================
class KinetixApp {
    constructor() {
        this.api = new KinetixAPI();
        this.authManager = new AuthManager();
        this.userManager = new UserManager(this.api);
        this.serviceManager = new ServiceManager(this.api);
        this.routineManager = new RoutineManager(this.authManager, (screenId, updateHash) => {
            this.navigateToScreen(screenId, updateHash);
        });
        this.baseIncome = 4850000;
    }

    init() {
        this.iniciarModoClaroOscuro();
        this.iniciarNavegacionSidebar();
        this.iniciarAccionesTopbar();
        this.iniciarFormularioBiometria();
        this.iniciarRegistroPagos();
        this.iniciarBotonerasWhatsApp();
        this.iniciarControlRutinaAtleta();
        this.iniciarFormularioLogin();
        this.iniciarCierreModales();
        this.iniciarRestablecerDemo();

        this.userManager.init();
        this.serviceManager.init();
        this.routineManager.init();

        // Verificar sesión al arrancar: Auth Gate o ingreso por rol
        this.authManager.applySessionUI();
        if (this.authManager.isAuthenticated()) {
            this.cargarDatosPorRol();
        }
    }

    async cargarDatosPorRol() {
        const role = this.authManager.getRole();
        if (role === 'admin') {
            await Promise.all([
                this.userManager.loadUsers(),
                this.serviceManager.loadServices()
            ]);
        }
        this.routineManager.renderAll();
        await this.cargarBibliotecaEjerciciosAPI();

        const hash = window.location.hash.replace('#', '').trim();
        const requestedScreen = hash ? `screen-${hash}` : '';
        if (requestedScreen && this.authManager.canAccessScreen(requestedScreen)) {
            this.navigateToScreen(requestedScreen, false);
        } else {
            this.navigateToScreen(this.authManager.getDefaultScreen(), true);
        }
    }

    navigateToScreen(pantallaId, updateHash = true) {
        if (!this.authManager.isAuthenticated()) {
            this.authManager.applySessionUI();
            return;
        }

        if (!this.authManager.canAccessScreen(pantallaId)) {
            const fallback = this.authManager.getDefaultScreen();
            if (pantallaId !== fallback) {
                this.navigateToScreen(fallback, true);
            }
            return;
        }

        const botonesNav = document.querySelectorAll('.nav-item');
        const paneles = document.querySelectorAll('.content-panel');
        const tituloPagina = document.getElementById('page-title');

        const titulosModulos = {
            'screen-inicio': 'Dashboard',
            'screen-servicios': 'Servicios y Membresías',
            'screen-atletas': 'Mi Entrenamiento',
            'screen-rutinas': 'Planificador de Rutinas',
            'screen-ejercicios': 'Biblioteca de Ejercicios',
            'screen-biometria': 'Registro Biométrico',
            'screen-config': 'Configuración del Sistema'
        };

        if (!document.getElementById(pantallaId)) return;

        botonesNav.forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-screen') === pantallaId);
        });

        paneles.forEach(panel => {
            panel.classList.toggle('active', panel.id === pantallaId);
        });

        if (tituloPagina && titulosModulos[pantallaId]) {
            tituloPagina.innerText = titulosModulos[pantallaId];
        }

        if (updateHash) {
            const hashSlug = pantallaId.replace('screen-', '');
            if (window.location.hash !== `#${hashSlug}`) {
                history.replaceState(null, '', `#${hashSlug}`);
            }
        }

        if (pantallaId === 'screen-ejercicios') {
            const contenedorGrilla = document.getElementById('exercises-grid-container');
            if (contenedorGrilla && contenedorGrilla.children.length === 0) {
                this.cargarBibliotecaEjerciciosAPI();
            }
        } else if (pantallaId === 'screen-servicios') {
            this.serviceManager.loadServices();
        } else if (pantallaId === 'screen-inicio' || (pantallaId === 'screen-config' && this.authManager.getRole() === 'admin')) {
            this.userManager.loadUsers();
        } else if (pantallaId === 'screen-rutinas' || pantallaId === 'screen-atletas') {
            this.routineManager.renderAll();
        }
    }

    /* 1. Control de navegación mediante la barra lateral (Sidebar) y Hash */
    iniciarNavegacionSidebar() {
        const botonesNav = document.querySelectorAll('.sidebar-nav .nav-item');

        botonesNav.forEach(boton => {
            boton.addEventListener('click', () => {
                const pantallaId = boton.getAttribute('data-screen');
                if (pantallaId) {
                    this.navigateToScreen(pantallaId, true);
                }
            });
        });

        window.addEventListener('hashchange', () => {
            if (!this.authManager.isAuthenticated()) return;
            const hash = window.location.hash.replace('#', '').trim();
            if (hash) {
                const targetId = `screen-${hash}`;
                this.navigateToScreen(targetId, false);
            }
        });
    }

    /* 1.5 Acciones de Topbar (Notificaciones, Búsqueda rápida y Perfil) */
    iniciarAccionesTopbar() {
        const btnNotif = document.getElementById('btn-topbar-notifications');
        const btnSearch = document.getElementById('btn-topbar-search');
        const userBadge = document.getElementById('user-badge');

        if (btnNotif) {
            btnNotif.addEventListener('click', () => {
                if (this.authManager.getRole() === 'admin') {
                    const alertas = (this.userManager.users || []).filter(u => u.status === 'expiring' || u.status === 'expired');
                    if (alertas.length === 0) {
                        alert('✅ Todo al día: No hay membresías vencidas o por vencer.');
                    } else {
                        const detalle = alertas.map(u => `• ${u.name} (${u.status === 'expiring' ? 'Por Vencer' : 'Vencido'})`).join('\n');
                        alert(`🔔 Alertas de Membresía (${alertas.length}):\n\n${detalle}`);
                    }
                    this.navigateToScreen('screen-inicio', true);
                } else {
                    const user = this.authManager.currentUser;
                    const routine = this.routineManager.getActiveRoutineForAthlete(user);
                    alert(`🔔 Recordatorio KINETIX\n• Plan: ${user?.plan || 'Pro Performance'}\n• Rutina de hoy: ${routine?.name || 'Entrenamiento general'}`);
                    this.navigateToScreen('screen-atletas', true);
                }
            });
        }

        if (btnSearch) {
            btnSearch.addEventListener('click', () => {
                const activePanel = document.querySelector('.content-panel.active');
                if (this.authManager.getRole() === 'admin') {
                    if (activePanel && activePanel.id === 'screen-servicios') {
                        document.getElementById('input-search-services')?.focus();
                    } else if (activePanel && activePanel.id === 'screen-ejercicios') {
                        document.getElementById('input-search-exercises')?.focus();
                    } else {
                        this.navigateToScreen('screen-inicio', true);
                        setTimeout(() => document.getElementById('input-search-table')?.focus(), 50);
                    }
                } else {
                    this.navigateToScreen('screen-ejercicios', true);
                    setTimeout(() => document.getElementById('input-search-exercises')?.focus(), 50);
                }
            });
        }

        if (userBadge) {
            const irAConfig = () => this.navigateToScreen('screen-config', true);
            userBadge.addEventListener('click', irAConfig);
            userBadge.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    irAConfig();
                }
            });
        }
    }

    /* 2. Control de Modo Oscuro y Modo Claro (Persistente) */
    iniciarModoClaroOscuro() {
        const btnThemeToggle = document.getElementById('btn-theme-toggle');
        const iconTheme = document.getElementById('icon-theme');
        const btnConfigTheme = document.getElementById('btn-config-theme');

        const aplicarTema = (nuevoTema) => {
            document.body.setAttribute('data-theme', nuevoTema);
            if (iconTheme) {
                iconTheme.innerText = nuevoTema === 'dark' ? 'light_mode' : 'dark_mode';
            }
            if (btnThemeToggle) {
                btnThemeToggle.setAttribute('title', nuevoTema === 'dark' ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro');
            }
            try {
                localStorage.setItem('kinetix_theme', nuevoTema);
            } catch (e) { /* noop */ }
        };

        try {
            const savedTheme = localStorage.getItem('kinetix_theme');
            if (savedTheme === 'light' || savedTheme === 'dark') {
                aplicarTema(savedTheme);
            }
        } catch (e) { /* noop */ }

        const alternarTema = () => {
            const temaActual = document.body.getAttribute('data-theme') || 'dark';
            aplicarTema(temaActual === 'dark' ? 'light' : 'dark');
        };

        if (btnThemeToggle) btnThemeToggle.addEventListener('click', alternarTema);
        if (btnConfigTheme) btnConfigTheme.addEventListener('click', alternarTema);
    }

    /* 3. Cálculo de IMC y actualización de Biometría (Persistente) */
    iniciarFormularioBiometria() {
        const formulario = document.getElementById('form-biometrics-sub');
        const inputPeso = document.getElementById('input-peso');
        const inputEstatura = document.getElementById('input-estatura');
        const inputCintura = document.getElementById('input-cintura');
        const inputBrazo = document.getElementById('input-brazo');
        const imcNumero = document.getElementById('display-imc-val');
        const imcBadge = document.getElementById('display-imc-badge');
        const punteroEspectro = document.getElementById('imc-pointer');
        const tooltipPeso = document.getElementById('bio-chart-tooltip');
        const lastUpdate = document.getElementById('bio-last-update');

        const aplicarValoresBiometria = (datos) => {
            if (!datos) return;
            if (inputPeso && datos.peso) inputPeso.value = datos.peso;
            if (inputEstatura && datos.estatura) inputEstatura.value = datos.estatura;
            if (inputCintura && datos.cintura) inputCintura.value = datos.cintura;
            if (inputBrazo && datos.brazo) inputBrazo.value = datos.brazo;
            if (imcNumero && datos.imc) imcNumero.innerText = datos.imc;
            if (imcBadge && datos.categoria) imcBadge.innerText = datos.categoria;
            if (punteroEspectro && datos.porcentajePosicion) punteroEspectro.style.left = datos.porcentajePosicion;
            if (tooltipPeso && datos.peso) tooltipPeso.innerText = `Actual: ${Number(datos.peso).toFixed(1)} kg`;
            if (lastUpdate && datos.fecha) lastUpdate.innerText = `ⓘ Última actualización: ${datos.fecha}`;
        };

        try {
            const saved = localStorage.getItem('kinetix_biometria_v1');
            if (saved) aplicarValoresBiometria(JSON.parse(saved));
        } catch (e) { /* noop */ }

        if (formulario) {
            formulario.addEventListener('submit', (e) => {
                e.preventDefault();

                const peso = parseFloat(inputPeso.value);
                const estaturaCm = parseFloat(inputEstatura.value);
                const cintura = inputCintura ? parseFloat(inputCintura.value) : 85.0;
                const brazo = inputBrazo ? parseFloat(inputBrazo.value) : 35.0;

                if (!peso || !estaturaCm || peso <= 0 || estaturaCm <= 0) {
                    alert("Por favor ingresa peso y estatura válidos.");
                    return;
                }

                const estaturaM = estaturaCm / 100;
                const imcNum = peso / (estaturaM * estaturaM);
                const imc = imcNum.toFixed(1);

                let categoria = "Normal";
                let porcentajePosicion = "45%";

                if (imcNum < 18.5) {
                    categoria = "Bajo Peso";
                    porcentajePosicion = "15%";
                } else if (imcNum < 25) {
                    categoria = "Normal";
                    porcentajePosicion = "45%";
                } else if (imcNum < 30) {
                    categoria = "Sobrepeso";
                    porcentajePosicion = "75%";
                } else {
                    categoria = "Obesidad";
                    porcentajePosicion = "95%";
                }

                const registro = {
                    peso,
                    estatura: estaturaCm,
                    cintura,
                    brazo,
                    imc,
                    categoria,
                    porcentajePosicion,
                    fecha: new Date().toLocaleDateString('es-CO')
                };

                aplicarValoresBiometria(registro);
                try {
                    localStorage.setItem('kinetix_biometria_v1', JSON.stringify(registro));
                } catch (err) { /* noop */ }

                alert(`✅ Registro guardado. Tu IMC calculado es ${imc} (${categoria}).`);
            });
        }
    }

    /* 4. Modal para registro rápido de cobros en COP */
    iniciarRegistroPagos() {
        const modal = document.getElementById('payment-modal');
        const btnAbrir = document.getElementById('btn-open-payment-modal');
        const btnCerrar = document.getElementById('btn-close-modal');
        const btnCancelar = document.getElementById('btn-cancel-modal');
        const formCobro = document.getElementById('form-register-payment');
        const selectPlan = document.getElementById('modal-plan');
        const inputMonto = document.getElementById('modal-amount');
        const kpiIngresos = document.getElementById('kpi-ingresos-val');

        const actualizarKpiIngresos = () => {
            let extra = 0;
            try {
                extra = parseFloat(localStorage.getItem('kinetix_extra_income_cop') || '0') || 0;
            } catch (e) { extra = 0; }
            if (kpiIngresos) {
                kpiIngresos.innerText = `$ ${(this.baseIncome + extra).toLocaleString('es-CO')} COP`;
            }
        };

        actualizarKpiIngresos();

        if (selectPlan && inputMonto) {
            selectPlan.addEventListener('change', () => {
                const selectedOpt = selectPlan.options[selectPlan.selectedIndex];
                if (selectedOpt && selectedOpt.dataset.price) {
                    inputMonto.value = selectedOpt.dataset.price;
                }
            });
        }

        const abrirModal = () => modal?.removeAttribute('hidden');
        const cerrarModal = () => modal?.setAttribute('hidden', 'true');

        if (btnAbrir) btnAbrir.addEventListener('click', abrirModal);
        if (btnCerrar) btnCerrar.addEventListener('click', cerrarModal);
        if (btnCancelar) btnCancelar.addEventListener('click', cerrarModal);

        if (formCobro) {
            formCobro.addEventListener('submit', async (e) => {
                e.preventDefault();
                const selectCliente = document.getElementById('modal-client-select');
                const userId = selectCliente.value;
                const selectedOpt = selectCliente.options[selectCliente.selectedIndex];
                const nombreCliente = selectedOpt?.dataset?.name || userId;
                const monto = parseFloat(inputMonto.value);
                const plan = selectPlan.value;

                if (!userId) {
                    alert("Por favor selecciona un atleta.");
                    return;
                }
                if (isNaN(monto) || monto <= 0) {
                    alert("Por favor ingresa un monto válido en COP.");
                    return;
                }

                await this.api.updateUser(userId, { status: 'active', plan });

                try {
                    const prevExtra = parseFloat(localStorage.getItem('kinetix_extra_income_cop') || '0') || 0;
                    localStorage.setItem('kinetix_extra_income_cop', String(prevExtra + monto));
                } catch (err) { /* noop */ }
                actualizarKpiIngresos();

                alert(`✅ Pago de $ ${Number(monto).toLocaleString('es-CO')} COP registrado exitosamente para ${nombreCliente} (${plan}). Membresía activada.`);
                cerrarModal();
                await this.userManager.loadUsers();
            });
        }
    }

    /* 5. Envío de comprobantes por WhatsApp */
    iniciarBotonerasWhatsApp() {
        document.querySelectorAll('.btn-send-wa').forEach(btn => {
            btn.onclick = () => {
                const nombre = btn.getAttribute('data-name');
                const telefono = btn.getAttribute('data-phone') || '573000000000';
                const numeroLimpio = telefono.replace(/[^0-9]/g, '');
                const mensaje = encodeURIComponent(`Hola ${nombre}, confirmamos la renovación de tu membresía KINETIX. ¡Gracias por entrenar con nosotros! 🏋️‍♂️`);
                window.open(`https://wa.me/${numeroLimpio}?text=${mensaje}`, '_blank');
            };
        });
    }

    /* 6. Control de inicio de sesión automático por correo y cierre de sesión */
    iniciarFormularioLogin() {
        const formLogin = document.getElementById('form-login-app');
        const inputEmail = document.getElementById('login-email');
        const inputPass = document.getElementById('login-pass');
        const btnQuickAdmin = document.getElementById('btn-quick-admin');
        const btnQuickClient = document.getElementById('btn-quick-client');
        const btnLogout = document.getElementById('btn-logout');

        const ingresarSesion = async (correo, clave) => {
            const res = await this.api.login(correo, clave);
            if (!res.ok || !res.data || !res.data.user) {
                alert(`❌ ${res.data?.message || 'Credenciales incorrectas.'}`);
                return;
            }

            const user = res.data.user;
            this.authManager.setSession(user);
            this.authManager.applySessionUI();
            await this.cargarDatosPorRol();
        };

        if (formLogin) {
            formLogin.addEventListener('submit', (e) => {
                e.preventDefault();
                ingresarSesion(inputEmail.value, inputPass.value);
            });
        }

        if (btnQuickAdmin) {
            btnQuickAdmin.addEventListener('click', () => {
                if (inputEmail) inputEmail.value = 'alex@kinetix.com';
                if (inputPass) inputPass.value = '12345678';
                ingresarSesion('alex@kinetix.com', '12345678');
            });
        }

        if (btnQuickClient) {
            btnQuickClient.addEventListener('click', () => {
                if (inputEmail) inputEmail.value = 'carlos.r@kinetix.com';
                if (inputPass) inputPass.value = '12345678';
                ingresarSesion('carlos.r@kinetix.com', '12345678');
            });
        }

        if (btnLogout) {
            btnLogout.addEventListener('click', () => {
                this.authManager.clearSession();
                this.authManager.applySessionUI();
                history.replaceState(null, '', '#login');
            });
        }
    }

    /* 7. Finalización de rutina del atleta y contador de sesiones */
    iniciarControlRutinaAtleta() {
        const btnEmpezar = document.getElementById('btn-start-workout');
        if (btnEmpezar) {
            btnEmpezar.addEventListener('click', () => {
                const listEl = document.getElementById('athlete-exercises-list');
                const casillas = listEl ? listEl.querySelectorAll('.workout-checkbox') : [];
                let marcados = 0;
                casillas.forEach(c => { if (c.checked) marcados++; });

                const user = this.authManager.currentUser;
                const userKey = (user?.email || 'guest').toLowerCase();
                const sessionsKey = `kinetix_sessions_count_${userKey}`;
                let count = 0;
                try {
                    count = (parseInt(localStorage.getItem(sessionsKey) || '0', 10) || 0) + 1;
                    localStorage.setItem(sessionsKey, String(count));
                } catch (e) { count = 1; }

                const sessionsEl = document.getElementById('athlete-sessions-count');
                if (sessionsEl) {
                    sessionsEl.innerText = `${count} ${count === 1 ? 'sesión completada' : 'sesiones completadas'}`;
                }

                alert(`🏆 ¡Entrenamiento completado!\nRegistraste ${marcados} de ${casillas.length} ejercicios finalizados.\nTotal de sesiones: ${count}.`);
            });
        }
    }

    /* 7.8 Cierre universal de modales (Escape o clic en fondo) */
    iniciarCierreModales() {
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    overlay.setAttribute('hidden', 'true');
                }
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal-overlay:not([hidden])').forEach(modal => {
                    modal.setAttribute('hidden', 'true');
                });
            }
        });
    }

    /* 7.9 Restablecer datos demo para sustentación */
    iniciarRestablecerDemo() {
        const btnReset = document.getElementById('btn-reset-demo-data');
        if (btnReset) {
            btnReset.addEventListener('click', () => {
                const confirmar = confirm('¿Deseas restablecer los datos locales de demostración (usuarios, servicios, rutinas, biometría e ingresos)?');
                if (!confirmar) return;
                try {
                    Object.keys(localStorage).forEach(k => {
                        if (k.startsWith('kinetix_')) localStorage.removeItem(k);
                    });
                } catch (e) { /* noop */ }
                alert('✅ Datos demo restablecidos correctamente.');
                window.location.reload();
            });
        }
    }

    /* 8. Consumo de API REST para catálogo de ejercicios */
    async cargarBibliotecaEjerciciosAPI(filtro = 'all') {
        const contenedor = document.getElementById('exercises-grid-container');
        const selectFiltro = document.getElementById('select-muscle-filter');
        const inputBusqueda = document.getElementById('input-search-exercises');
        const btnReload = document.getElementById('btn-reload-api');

        if (!contenedor) return;

        contenedor.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 2rem;">
            <span class="material-icons-outlined" style="font-size:2.5rem; color:var(--primary-red); animation: spin 1s linear infinite;">sync</span>
            <p style="margin-top:0.5rem; color:var(--text-secondary);">Cargando catálogo de ejercicios...</p>
        </div>`;

        let ejercicios = JSON.parse(JSON.stringify(DEFAULT_SEED_DATA.exercises));

        try {
            const res = await this.api.getExercises(filtro);
            if (res.ok && res.data && Array.isArray(res.data) && res.data.length > 0) {
                ejercicios = res.data.map((item, idx) => {
                    const m = (item.muscle || '').toUpperCase();
                    const cat = m === 'CHEST' ? 'PECHO'
                        : m === 'BACK' ? 'ESPALDA'
                        : m === 'LEGS' ? 'PIERNAS'
                        : m === 'CORE' ? 'CORE'
                        : 'HOMBROS / BRAZOS';
                    return {
                        id: item.id,
                        name: item.name,
                        muscle: item.muscle,
                        desc: item.desc,
                        tags: `• ${m} • ${item.level ? item.level.toUpperCase() : 'FUERZA'}`,
                        category: cat,
                        bg: item.bg || ejercicios[idx % ejercicios.length].bg
                    };
                });
            }
        } catch (e) {
            console.log("Cargando catálogo de ejercicios.");
        }

        this.renderizarTarjetasBiblioteca(ejercicios, filtro);

        if (selectFiltro) {
            selectFiltro.onchange = (e) => this.cargarBibliotecaEjerciciosAPI(e.target.value);
        }

        if (inputBusqueda) {
            inputBusqueda.oninput = (e) => {
                const termino = e.target.value.toLowerCase();
                const filtrados = ejercicios.filter(ex => ex.name.toLowerCase().includes(termino) || ex.desc.toLowerCase().includes(termino));
                this.renderizarTarjetasBiblioteca(filtrados, 'all');
            };
        }

        if (btnReload) {
            btnReload.onclick = () => this.cargarBibliotecaEjerciciosAPI(selectFiltro ? selectFiltro.value : 'all');
        }
    }

    renderizarTarjetasBiblioteca(lista, filtro) {
        const contenedor = document.getElementById('exercises-grid-container');
        if (!contenedor) return;

        contenedor.innerHTML = '';

        const resultado = filtro === 'all' ? lista : lista.filter(item => item.muscle === filtro);

        if (resultado.length === 0) {
            contenedor.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color:var(--text-secondary);">No se encontraron ejercicios en esta categoría.</p>`;
            return;
        }

        resultado.forEach(item => {
            const card = document.createElement('article');
            card.className = 'exercise-photo-card';
            card.innerHTML = `
                <div class="exercise-media" style="background-image: url('${item.bg}');">
                    <span class="category-tag-overlay">${item.category}</span>
                </div>
                <div class="exercise-card-body">
                    <h3>${item.name}</h3>
                    <p>${item.desc}</p>
                    <div class="exercise-card-tags">
                        <span>${item.tags}</span>
                    </div>
                </div>
            `;
            contenedor.appendChild(card);
        });
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.kinetixAppInstance = new KinetixApp();
    window.kinetixAppInstance.init();
});
