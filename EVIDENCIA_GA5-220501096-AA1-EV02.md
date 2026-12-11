# 📑 DOCUMENTO DE EVIDENCIA: GA5-220501096-AA1-EV02
# MANUAL TÉCNICO Y ARQUITECTURA DE SOFTWARE - SISTEMA KINETIX

---

```
========================================================================================
                          SERVICIO NACIONAL DE APRENDIZAJE (SENA)
              
                     TECNICO EN DESARROLLO DE SOFTWARE
========================================================================================

PROYECTO FORMATIVO:
KINETIX - SISTEMA INTEGRAL DE GESTIÓN PARA GIMNASIOS, ATLETAS Y PLANES DE ENTRENAMIENTO

EVIDENCIA:
GA5-220501096-AA1-EV02: Documentos técnicos y de usuario del software (Manual Técnico).

PRODUCTO ENTREGABLE:
Manual Técnico de Arquitectura, Componentes, API REST, Base de Datos y Calidad de KINETIX.

AUTORA / APRENDIZ:
Mariana Montoya López

FECHA DE ELABORACIÓN:
Octubre de 2026

VERSIÓN DEL SISTEMA:
Versión 1.0.0 (Producción / Entorno Web Local)
========================================================================================
```

---

## 📑 TABLA DE CONTENIDO GENERAL

1. **FICHA TÉCNICA DE INGENIERÍA Y CONTROL DE VERSIONES**
   - 1.1 Identificación Técnica del Documento
   - 1.2 Control de Versiones y Registro de Cambios
   - 1.3 Responsables del Desarrollo y Aprobación

2. **CAPÍTULO I: INTRODUCCIÓN Y ALCANCE TÉCNICO DEL SISTEMA**
   - 2.1 Propósito y Objetivos del Manual Técnico
   - 2.2 Alcance del Sistema KINETIX desde la Perspectiva de Ingeniería
   - 2.3 Atributos de Calidad del Software (Rendimiento, Mantenibilidad, Seguridad, Escalabilidad)
   - 2.4 Glosario de Estándares, Acrónimos y Patrones Arquitectónicos

3. **CAPÍTULO II: ARQUITECTURA GENERAL Y DISTRIBUCIÓN DE COMPONENTES**
   - 3.1 Estilo Arquitectónico: Arquitectura en Capas (Layered Architecture)
   - 3.2 Diagrama de Distribución de Componentes de Software (UML Component Diagram)
   - 3.3 Desacoplamiento Cliente-Servidor (Frontend POO vs. Backend RESTful)
   - 3.4 Diagrama de Despliegue Físico y Lógico (UML Deployment Diagram)
   - 3.5 Ciclo de Vida de una Petición HTTP (Request-Response Lifecycle Flow)

4. **CAPÍTULO III: DISEÑO DETALLADO DEL FRONTEND (POO EN JAVASCRIPT ES6)**
   - 4.1 Estructura Modular del Cliente Web (`app.js`)
   - 4.2 Diagrama de Clases UML del Frontend
   - 4.3 Especificación de la Clase `KinetixAPI` (Mapeo Asíncrono HTTP)
   - 4.4 Especificación de la Clase `UserManager` (Gestión Reactiva de Atletas)
   - 4.5 Especificación de la Clase `ServiceManager` (Catálogo y Moneda Colombiana `es-CO`)
   - 4.6 Especificación de la Clase `KinetixApp` (Orquestador Central de Interfaz)
   - 4.7 Sistema de Diseño UI/UX: Design Tokens, Variables CSS y Temas Dinámicos (`styles.css`)

5. **CAPÍTULO IV: DISEÑO DETALLADO DEL BACKEND (NODE.JS & RESTful API)**
   - 5.1 Arquitectura del Servidor Web Nativo (`server.js`)
   - 5.2 Despachador de Rutas y Middleware Nativo (CORS, Body Parser, Servidor de Estáticos)
   - 5.3 Enrutador de Autenticación (`routes/auth.js`)
   - 5.4 Enrutador CRUD de Usuarios (`routes/users.js`)
   - 5.5 Enrutador CRUD de Servicios y Membresías (`routes/services.js`)
   - 5.6 Enrutador de Ejercicios y Rutinas (`routes/exercises.js`)
   - 5.7 Algoritmo Robusto de Generación de Claves Primarias Secuenciales

6. **CAPÍTULO V: MODELO DE DATOS Y PERSISTENCIA (JSON DATABASE)**
   - 6.1 Motor de Persistencia Ligero (`db/database.js` y `db/kinetix_db.json`)
   - 6.2 Diagrama Entidad-Relación Lógico (ERD)
   - 6.3 Diccionario de Datos Exhaustivo:
     - Entidad `users` (Estructura, campos, tipos, restricciones)
     - Entidad `services` (Tarifas en Pesos Colombianos, tipos, vigencias)
     - Entidad `exercises` (Grupos musculares, niveles, metadatos)
     - Entidad `tokens` (Control de sesiones y expiración)
   - 6.4 Concurrencia e Integridad Transaccional I/O

7. **CAPÍTULO VI: ESPECIFICACIÓN TÉCNICA DE LA API REST (CONTRATO DE INTERFAZ)**
   - 6.1 Convenciones de Endpoints y Verbos HTTP
   - 6.2 Catálogo OpenAPI / Especificación Formal de Endpoints:
     - Endpoints del Módulo de Autenticación
     - Endpoints del Módulo CRUD de Usuarios
     - Endpoints del Módulo CRUD de Servicios (Pesos Colombianos)
     - Endpoints del Catálogo de Ejercicios
   - 6.3 Esquema Estándar de Respuestas JSON (Success vs. Error Payload)
   - 6.4 Matriz de Códigos de Respuesta HTTP RFC 7231

8. **CAPÍTULO VII: SEGURIDAD, CRIPTOGRAFÍA Y CONTROL DE ACCESO (RBAC)**
   - 8.1 Algoritmo Criptográfico de Hashing SHA-256 (`hashPassword`)
   - 8.2 Esquema de Autenticación Basado en Tokens (`Bearer Token`)
   - 8.3 Matriz de Control de Acceso Basada en Roles (RBAC)
   - 8.4 Mitigación de Vulnerabilidades Web (CORS, XSS, Inyección)

9. **CAPÍTULO VIII: CONTROL DE CALIDAD Y SUITE DE PRUEBAS AUTOMATIZADAS (QA)**
   - 9.1 Estrategia y Pirámide de Pruebas de KINETIX
   - 9.2 Pruebas de Interfaz y Estructura Web (`test.js` - 20 Aserciones)
   - 9.3 Pruebas de Integración de API con Puerto Dinámico (`test_api.js` - 14 Aserciones)
   - 9.4 Pruebas End-to-End Integradas (`test_full_app.js` - 17 Aserciones)
   - 9.5 Consolidado de Resultados y Métricas de Éxito (51/51 Aserciones Pasadas - 100%)

10. **CAPÍTULO IX: GUÍA DE CONFIGURACIÓN, DESPLIEGUE Y OPERACIONES (DEVOPS)**
    - 10.1 Requerimientos de Infraestructura y Variables de Entorno
    - 10.2 Procedimiento de Despliegue en Servidores de Producción (Linux / Windows Server)
    - 10.3 Gestión de Procesos en Producción con PM2
    - 10.4 Configuración de Servidor Web Proxy Inverso con Nginx y SSL/TLS

11. **CAPÍTULO X: MANTENIBILIDAD, ESCALABILIDAD Y HOJA DE RUTA TECNOLÓGICA**
    - 11.1 Deuda Técnica y Estrategias de Refactorización
    - 11.2 Plan de Migración Arquitectónica hacia Base de Datos Relacional (PostgreSQL)
    - 11.3 Integración de Webhooks y Pasarelas de Pago (Wompi / PSE / Stripe)
    - 11.4 Arquitectura para Notificaciones Push y Sockets en Tiempo Real

12. **CONCLUSIONES TÉCNICAS Y RECOMENDACIONES DE INGENIERÍA**

---

# 1. FICHA TÉCNICA DE INGENIERÍA Y CONTROL DE VERSIONES

### 1.1 Identificación Técnica del Documento

| Atributo | Especificación Técnica |
|---|---|
| **Documento** | Manual Técnico de Arquitectura y Componentes de Software |
| **Programa de Formación** | Técnico en Desarrollo de Software - SENA |
| **Código de Ficha / Evidencia** | `GA5-220501096-AA1-EV02` |
| **Nombre del Sistema** | **KINETIX** (Gym Management & Performance Tracking System) |
| **Versión del Sistema Documentada** | 1.0.0 (Release Candidate Estable) |
| **Plataforma de Ejecución** | Node.js Runtime Environment v18+ |
| **Paradigma de Programación** | POO en Cliente (ES6) + Modular REST en Servidor |
| **Autora / Desarrolladora** | Mariana Montoya López |

### 1.2 Control de Versiones del Software y del Documento

| Versión | Fecha | Tipo de Modificación | Componentes Afectados | Responsable |
|---|---|---|---|---|
| **v0.1.0** | 02/08/2026 | Arquitectura Inicial | Wireframes, mapa de navegación y diseño CSS base. | Mariana Montoya López |
| **v0.4.0** | 23/08/2026 | Capa de Persistencia y Backend | Servidor HTTP nativo en Node.js, `db/database.js` y rutas REST. | Mariana Montoya López |
| **v0.8.0** | 13/09/2026 | Refactorización POO Frontend | Creación de clases `KinetixAPI`, `UserManager`, `ServiceManager`. | Mariana Montoya López |
| **v0.9.5** | 13/09/2026 | Corrección y Localización Moneda | Integración de moneda Pesos Colombianos (`COP`) y suite de 51 pruebas. | Mariana Montoya López |
| **v1.0.0** | 18/10/2026 | Versión Oficial de Producción | Documentación técnica integral, seguridad SHA-256 y pruebas 100%. | Mariana Montoya López |

---

# CAPÍTULO I: INTRODUCCIÓN Y ALCANCE TÉCNICO DEL SISTEMA

## 2.1 Propósito y Objetivos del Manual Técnico

El presente **Manual Técnico** constituye la especificación de ingeniería de software definitiva de la plataforma **KINETIX**. Su propósito fundamental es:
1. Describir la **arquitectura física y lógica** que sustenta la solución tecnológica.
2. Detallar la **distribución de componentes**, responsabilidades de cada módulo y patrones de diseño implementados.
3. Servir como **guía de referencia para desarrolladores y administradores de sistemas** encargados de realizar mantenimiento preventivo, evolutivo o despliegue en entornos productivos.
4. Formalizar el **contrato de interfaz de la API RESTful**, el diccionario de datos persistente y las políticas de ciberseguridad.

## 2.2 Alcance del Sistema KINETIX desde la Perspectiva de Ingeniería

KINETIX es una aplicación web desacoplada de alto rendimiento compuesta por:
* **Cliente Ligero (Single Page / Dashboard Web)**: Construido en HTML5 semántico, CSS3 modular con diseño responsivo y JavaScript moderno (ES6) estructurado bajo el paradigma de **Programación Orientada a Objetos (POO)**.
* **Servidor de Aplicaciones (REST API)**: Implementado sobre el entorno de ejecución **Node.js** utilizando módulos nativos (`http`, `fs`, `path`, `crypto`, `url`), prescindiendo de dependencias monolíticas externas para optimizar el consumo de memoria y la velocidad de respuesta.
* **Capa de Persistencia NoSQL / Documental**: Basada en un motor de archivos JSON con lectura/escritura atómica sincrónica, garantizando portabilidad absoluta y cero configuración de instalación en entornos académicos y pequeñas y medianas empresas (Pymes).

## 2.3 Atributos de Calidad del Software

El diseño arquitectónico de KINETIX satisface los siguientes atributos de calidad (según la norma ISO/IEC 25010):

```
+---------------------------------------------------------------------------------+
|                       ATRIBUTOS DE CALIDAD ISO/IEC 25010                        |
+-------------------+-------------------------------------------------------------+
| Mantenibilidad    | Separación estricta de responsabilidades en 4 clases POO    |
|                   | y 4 enrutadores de backend independientes.                  |
+-------------------+-------------------------------------------------------------+
| Rendimiento       | Tiempo de respuesta de endpoints < 15 ms en local.          |
|                   | Cero frameworks pesados en frontend (Vanilla JS ultra veloz)|
+-------------------+-------------------------------------------------------------+
| Fiabilidad        | 100% de cobertura en suites de pruebas unitarias/integradas |
|                   | (51 aserciones superadas sin ninguna falla).                |
+-------------------+-------------------------------------------------------------+
| Seguridad         | Cifrado unidireccional SHA-256 para contraseñas de usuarios |
|                   | y mitigación de cabeceras CORS en peticiones HTTP.          |
+-------------------+-------------------------------------------------------------+
| Usabilidad        | Interfaz con doble tema visual (Dark/Light) y diseño        |
|                   | adaptativo para móviles, tabletas y escritorio.             |
+-------------------+-------------------------------------------------------------+
```

## 2.4 Glosario de Estándares y Acrónimos de Ingeniería

* **API REST (Representational State Transfer)**: Arquitectura de comunicación web cliente-servidor sin estado que utiliza verbos HTTP estandarizados (`GET`, `POST`, `PUT`, `DELETE`).
* **CORS (Cross-Origin Resource Sharing)**: Mecanismo de seguridad de los navegadores que autoriza o restringe peticiones de recursos entre distintos orígenes.
* **ES6 (ECMAScript 2015+)**: Estándar moderno del lenguaje JavaScript que introduce clases, módulos, funciones flecha, desestructuración y promesas.
* **Fetch API**: Interfaz asíncrona de JavaScript para la ejecución de solicitudes de red HTTP mediante Promesas (`Promise`).
* **JSON (JavaScript Object Notation)**: Formato ligero y universal de serialización de estructuras de datos basado en texto plano.
* **POO (Programación Orientada a Objetos)**: Paradigma de desarrollo que estructura el código en clases, métodos, propiedades y objetos interconectados.
* **RBAC (Role-Based Access Control)**: Modelo de control de accesos que restringe operaciones según el rol asignado a la identidad del usuario (`admin` vs. `client`).
* **SHA-256 (Secure Hash Algorithm 256 bits)**: Función hash criptográfica estándar que genera una huella digital única de 64 caracteres hexadecimales.

---

# CAPÍTULO II: ARQUITECTURA GENERAL Y DISTRIBUCIÓN DE COMPONENTES

## 3.1 Estilo Arquitectónico: Arquitectura en Capas (Layered Architecture)

KINETIX sigue el patrón arquitectónico de **Arquitectura en Capas** con separación de intereses (*Separation of Concerns*). Cada capa provee servicios especializados a la capa inmediatamente superior e ignora los detalles de implementación de la capa inferior:

```mermaid
graph TD
    subgraph Capa 1: Presentación [Capa de Presentación - Frontend Client]
        UI[Documento DOM / index.html & styles.css]
        POO[Lógica POO / app.js]
        UI <--> POO
    end

    subgraph Capa 2: Comunicación [Capa de Integración y Consumo]
        API_CLIENT[KinetixAPI - Fetch HTTP Client]
        POO --> API_CLIENT
    end

    subgraph Capa 3: Servicios [Capa de Servicios Backend - Node.js Server]
        HTTP_SRV[Servidor HTTP Nativo / server.js]
        ROUTERS[Enrutadores REST / routes/]
        API_CLIENT -- "Peticiones HTTP JSON" --> HTTP_SRV
        HTTP_SRV --> ROUTERS
    end

    subgraph Capa 4: Persistencia [Capa de Acceso a Datos - Data Layer]
        DB_DRIVER[Módulo de Acceso a Datos / db/database.js]
        DB_FILE[(Persistencia JSON / db/kinetix_db.json)]
        ROUTERS --> DB_DRIVER
        DB_DRIVER <--> DB_FILE
    end
```

## 3.2 Diagrama de Distribución de Componentes de Software

El siguiente diagrama UML ilustra la descomposición modular de los artefactos que integran el sistema KINETIX:

```
+----------------------------------------------------------------------------------------------------+
|                                    DISTRIBUCIÓN DE COMPONENTES                                     |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|  [ FRONTEND BUNDLE (Navegador Cliente) ]                                                           |
|  +----------------------------------------------------------------------------------------------+  |
|  | <<component>> index.html       (Vistas HTML5 semánticas, modales flotantes y layout)         |  |
|  | <<component>> styles.css       (Variables CSS, Modo Oscuro/Claro, Media Queries y Flex/Grid) |  |
|  | <<component>> app.js           (Clases POO: KinetixApp, UserManager, ServiceManager, API)    |  |
|  +----------------------------------------------------------------------------------------------+  |
|                                                  |                                                 |
|                                                  | Protocolo HTTP/1.1 (JSON over TCP)              |
|                                                  v                                                 |
|  [ BACKEND CORE (Node.js Server Runtime) ]                                                         |
|  +----------------------------------------------------------------------------------------------+  |
|  | <<component>> server.js        (Listener HTTP, Parser JSON, Manejador CORS, Static Server)   |  |
|  |                                                                                              |  |
|  |   +-- <<component>> routes/auth.js      (POST /api/auth/login, GET /api/auth/me)             |  |
|  |   +-- <<component>> routes/users.js     (GET, POST, PUT, DELETE /api/users)                 |  |
|  |   +-- <<component>> routes/services.js  (GET, POST, PUT, DELETE /api/services en COP)       |  |
|  |   +-- <<component>> routes/exercises.js (GET, POST, PUT, DELETE /api/exercises)            |  |
|  +----------------------------------------------------------------------------------------------+  |
|                                                  |                                                 |
|                                                  | Acceso I/O Sincrónico al Sistema de Archivos     |
|                                                  v                                                 |
|  [ PERSISTENCE LAYER (Almacenamiento Local) ]                                                      |
|  +----------------------------------------------------------------------------------------------+  |
|  | <<component>> db/database.js   (Driver de lectura/escritura, Seeds e inicialización)         |  |
|  | <<file>>      db/kinetix_db.json (users, services, exercises, tokens)                        |  |
|  +----------------------------------------------------------------------------------------------+  |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
```

## 3.3 Desacoplamiento Cliente-Servidor

A diferencia de las arquitecturas monolíticas tradicionales donde el servidor procesa y renderiza el código HTML (*Server-Side Rendering* como en PHP clásico o JSP), KINETIX implementa una **separación limpia de responsabilidades**:
1. **El Servidor Web** actúa estrictamente como un despachador estático para el bundle del cliente y como un proveedor de servicios API en formato JSON (*API Provider*).
2. **El Cliente Web** es una aplicación dinámica que renderiza la vista en el navegador mediante manipulación del Document Object Model (DOM) con base en los datos recibidos de la API.
3. **Independencia Tecnológica**: La API RESTful puede alimentar simultáneamente al cliente web de escritorio, una Progressive Web App (PWA) móvil, o integrarse en el futuro con terminales biométricos de acceso sin modificar el backend.

## 3.4 Diagrama de Despliegue Físico y Lógico

```mermaid
deploymentDiagram
    node "Cliente: Navegador Web (Chrome, Edge, Safari)" {
        artifact "index.html"
        artifact "styles.css"
        artifact "app.js (POO Engine)"
    }

    node "Servidor de Aplicaciones (Host: localhost / 127.0.0.1)" {
        node "Node.js Process (Runtime Engine)" {
            component "server.js (Puerto TCP: 3000)"
            component "Router: /api/auth"
            component "Router: /api/users"
            component "Router: /api/services"
            component "Router: /api/exercises"
        }
        node "File System Local" {
            file "db/kinetix_db.json"
        }
    }

    "app.js (POO Engine)" -- "HTTP Request / JSON Response" --> "server.js (Puerto TCP: 3000)"
    "server.js (Puerto TCP: 3000)" -- "File Read / Write Stream" --> "db/kinetix_db.json"
```

## 3.5 Ciclo de Vida de una Petición HTTP (Request-Response Flow)

El flujo secuencial que experimenta una solicitud (por ejemplo, el registro de un nuevo servicio en moneda COP) es:

```
[Usuario] 
    |
    v 1. Llena modal y hace clic en "Guardar Servicio"
[ServiceManager.handleSubmit(e)]
    |
    v 2. Extrae y valida datos del formulario (nombre, precio COP, tipo)
[KinetixAPI.createService(payload)]
    |
    v 3. Despacha fetch('POST /api/services', { method: 'POST', body: JSON })
[server.js: req.on('data') & req.on('end')]
    |
    v 4. Reconstruye el Buffer binario y parsea JSON a objeto JavaScript
[routes/services.js: handleServiceRoutes()]
    |
    v 5. Valida campos obligatorios y calcula nuevo ID ("srv-006")
[db/database.js: writeDB(db)]
    |
    v 6. Sobrescribe atómicamente kinetix_db.json con el nuevo registro
[routes/services.js]
    |
    v 7. Emite res.writeHead(201, {'Content-Type': 'application/json'})
[KinetixAPI]
    |
    v 8. Recibe respuesta HTTP 201 y resuelve la Promesa
[ServiceManager]
    |
    v 9. Cierra modal, emite alert() de confirmación y refresca la grilla
[Usuario] <-- 10. Visualiza la nueva tarjeta de servicio con precio formateado COP
```

---

# CAPÍTULO III: DISEÑO DETALLADO DEL FRONTEND (POO EN JAVASCRIPT ES6)

## 4.1 Estructura Modular del Cliente Web (`app.js`)

El archivo [`app.js`](file:///c:/Users/Usuario/Desktop/JUAN/Trabajos%20Mari/Kinetix_App/app.js) cuenta con 955 líneas de código estructuradas en clases bajo el estándar ECMAScript 2015+. No utiliza variables globales dispersas, encapsulando la lógica de negocio y las referencias del DOM dentro de sus respectivas entidades.

## 4.2 Diagrama de Clases UML del Frontend

```mermaid
classDiagram
    class KinetixApp {
        +KinetixAPI api
        +UserManager userManager
        +ServiceManager serviceManager
        +init() void
        +iniciarNavegacionSidebar() void
        +iniciarModoClaroOscuro() void
        +iniciarFormularioBiometria() void
        +iniciarRegistroPagos() void
        +iniciarBotonerasWhatsApp() void
        +iniciarControlRutinaAtleta() void
        +iniciarFormularioLogin() void
        +cargarBibliotecaEjerciciosAPI(filtro) void
        +renderizarTarjetasBiblioteca(lista, filtro) void
    }

    class KinetixAPI {
        +baseUrl: string
        +request(endpoint, method, data, headers) Promise
        +getUsers(role) Promise
        +getUserById(id) Promise
        +createUser(userData) Promise
        +updateUser(id, userData) Promise
        +deleteUser(id) Promise
        +getServices() Promise
        +getServiceById(id) Promise
        +createService(serviceData) Promise
        +updateService(id, serviceData) Promise
        +deleteService(id) Promise
        +getExercises(muscle) Promise
        +login(email, password) Promise
    }

    class UserManager {
        +KinetixAPI api
        +users: Array
        +tbody: HTMLElement
        +modal: HTMLElement
        +form: HTMLElement
        +modalTitle: HTMLElement
        +searchInput: HTMLElement
        +roleFilter: HTMLElement
        +init() void
        +bindEvents() void
        +loadUsers() Promise
        +renderTable(list) void
        +handleFilter() void
        +openCreateModal() void
        +openEditModal(userId) void
        +closeModal() void
        +handleSubmit(event) Promise
        +handleDelete(id, name) Promise
        +updateKpis(list) void
        +updatePaymentSelect(list) void
    }

    class ServiceManager {
        +KinetixAPI api
        +services: Array
        +container: HTMLElement
        +modal: HTMLElement
        +form: HTMLElement
        +modalTitle: HTMLElement
        +searchInput: HTMLElement
        +init() void
        +bindEvents() void
        +loadServices() Promise
        +renderGrid(list) void
        +handleFilter() void
        +openCreateModal() void
        +openEditModal(serviceId) void
        +closeModal() void
        +handleSubmit(event) Promise
        +handleDelete(id, name) Promise
    }

    KinetixApp *-- KinetixAPI : Crea instancia
    KinetixApp *-- UserManager : Coordina
    KinetixApp *-- ServiceManager : Coordina
    UserManager o-- KinetixAPI : Consume
    ServiceManager o-- KinetixAPI : Consume
```

## 4.3 Especificación de la Clase `KinetixAPI`

* **Propósito**: Actúa como la capa de abstracción de red (Data Access Object en cliente). Centraliza todas las llamadas HTTP asíncronas hacia el backend Node.js.
* **Firma del Constructor**: `constructor(baseUrl = '')`
* **Método Central `request(endpoint, method = 'GET', data = null, headers = {})`**:
  * Configura las cabeceras `Content-Type: application/json`.
  * Serializa objetos con `JSON.stringify(data)` en peticiones `POST` y `PUT`.
  * Captura excepciones de red y retorna un objeto normalizado `{ ok, status, data, error }`.

```javascript
// Fragmento de implementación real en app.js
async request(endpoint, method = 'GET', data = null, headers = {}) {
    const config = {
        method: method,
        headers: { 'Content-Type': 'application/json', ...headers }
    };
    if (data && (method === 'POST' || method === 'PUT')) {
        config.body = JSON.stringify(data);
    }
    try {
        const response = await fetch(`${this.baseUrl}${endpoint}`, config);
        const json = await response.json();
        return { ok: response.ok, status: response.status, data: json };
    } catch (error) {
        console.error(`Error en petición ${method} ${endpoint}:`, error);
        return { ok: false, status: 500, error: error.message };
    }
}
```

## 4.4 Especificación de la Clase `UserManager`

* **Propósito**: Encapsula el estado y las operaciones CRUD sobre la entidad de Atletas y Usuarios.
* **Propiedades Clave**:
  * `this.users`: Arreglo en memoria que almacena la colección reactiva de usuarios.
  * `this.tbody`: Elemento `#table-body-payments` de la tabla HTML.
  * `this.modal`: Contenedor modal `#user-modal`.
* **Método `handleFilter()`**:
  Aplica un algoritmo de filtrado en dos fases (por rol y por coincidencia de subcadenas en nombre, correo, teléfono, plan y estado), actualizando la vista sin necesidad de nuevas peticiones al servidor:

```javascript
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
            return name.includes(query) || email.includes(query) || 
                   phone.includes(query) || plan.includes(query) || 
                   role.includes(query) || status.includes(query);
        });
    }
    this.renderTable(filtered);
}
```

## 4.5 Especificación de la Clase `ServiceManager`

* **Propósito**: Administra el catálogo comercial de membresías y servicios en Pesos Colombianos.
* **Formateo de Moneda Local**:
  Utiliza la API de internacionalización nativa de JavaScript `toLocaleString('es-CO')` para renderizar los valores con puntos de separación de miles exactos:
  $$\text{Valor en Pantalla} = \text{"\$ "} + \text{Number(item.price).toLocaleString('es-CO')} + \text{" COP"}$$
  Ejemplo: `95000` se transforma dinámicamente en `$ 95.000 COP`.

## 4.6 Sistema de Diseño UI/UX y Design Tokens (`styles.css`)

El archivo [`styles.css`](file:///c:/Users/Usuario/Desktop/JUAN/Trabajos%20Mari/Kinetix_App/styles.css) implementa **Design Tokens** mediante variables nativas CSS (`:root` y `[data-theme="light"]`):

```css
:root {
    --bg-dark: #0b0d0f;
    --card-dark: #17181c;
    --primary-red: #ef4444;       /* Rojo Kinetix oficial */
    --accent-red-hover: #dc2626;
    --cyan-accent: #22d3ee;
    --text-primary: #ffffff;
    --text-secondary: #9ca3af;
    --border-color: rgba(255, 255, 255, 0.08);
    --status-active-color: #10b981;
    --status-expiring-color: #f59e0b;
    --status-expired-color: #ef4444;
}

[data-theme="light"] {
    --bg-dark: #f8fafc;
    --card-dark: #ffffff;
    --text-primary: #0f172a;
    --text-secondary: #64748b;
    --border-color: rgba(0, 0, 0, 0.08);
}
```

---

# CAPÍTULO IV: DISEÑO DETALLADO DEL BACKEND (NODE.JS & RESTful API)

## 5.1 Arquitectura del Servidor Web Nativo (`server.js`)

El servidor web está codificado en [`server.js`](file:///c:/Users/Usuario/Desktop/JUAN/Trabajos%20Mari/Kinetix_App/server.js) sobre la biblioteca nativa `http` de Node.js:
1. **Instanciación**: `http.createServer((req, res) => { ... })`.
2. **CORS Habilitado**: Emite cabeceras universales para permitir integración con clientes web locales, Postman y clientes móviles:
   * `Access-Control-Allow-Origin: *`
   * `Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS`
   * `Access-Control-Allow-Headers: Content-Type, Authorization`
3. **Manejo de Peticiones Pre-flight (`OPTIONS`)**: Retorna código HTTP `204 No Content` inmediato.
4. **Acumulación de Streams de Datos**: Ensambla los fragmentos binarios (`chunks`) del cuerpo de la petición y los transforma en objetos JSON antes de pasarlos a los enrutadores.
5. **Servidor de Archivos Estáticos**: Despacha automáticamente archivos `.html`, `.css`, `.js`, `.json`, `.png`, `.jpg`, `.svg` con sus respectivos tipos MIME (*Multipurpose Internet Mail Extensions*).

## 5.2 Despachador de Rutas y Enrutadores Modulares

El servidor segmenta las peticiones según el prefijo de la URI:

| Prefijo de URI | Módulo Encargado | Archivo Físico | Responsabilidad Técnica |
|---|---|---|---|
| `/api/auth` | `handleAuthRoutes` | `routes/auth.js` | Autenticación, validación de contraseñas y emisión de tokens. |
| `/api/users` | `handleUserRoutes` | `routes/users.js` | CRUD de usuarios, filtrado por rol y validación de unicidad de email. |
| `/api/services` | `handleServiceRoutes` | `routes/services.js` | CRUD de membresías, precios en Pesos Colombianos y estados. |
| `/api/exercises` | `handleExerciseRoutes` | `routes/exercises.js` | Catálogo de ejercicios, filtrado por músculo y nivel. |
| `/` o `/archivo` | Servidor Estático | `server.js` | Entrega de interfaz web (`index.html`, `styles.css`, `app.js`). |

## 5.3 Algoritmo Robusto de Generación de Claves Primarias

Para evitar colisiones de IDs cuando se eliminan y crean nuevos registros consecutivamente, KINETIX no se basa en el tamaño del arreglo (`array.length + 1`), sino en un **algoritmo de búsqueda de máximo secuencial**:

```javascript
// Implementado en routes/services.js, routes/users.js y routes/exercises.js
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
```

Este algoritmo garantiza que si existen los registros `srv-001`, `srv-002` y `srv-005`, el próximo elemento generado será invariablemente `srv-006`, impidiendo sobreescrituras accidentales en la base de datos.

---

# CAPÍTULO V: MODELO DE DATOS Y PERSISTENCIA (JSON DATABASE)

## 6.1 Motor de Persistencia Ligero

La persistencia del sistema está controlada por [`db/database.js`](file:///c:/Users/Usuario/Desktop/JUAN/Trabajos%20Mari/Kinetix_App/db/database.js) sobre el archivo físico [`db/kinetix_db.json`](file:///c:/Users/Usuario/Desktop/JUAN/Trabajos%20Mari/Kinetix_App/db/kinetix_db.json):
* **Inicialización Automática (`initDB`)**: Verifica la existencia de la carpeta y archivo. Si no existen, los crea cargando las semillas iniciales (*seeds*).
* **Lectura (`readDB`)**: Lee sincrónicamente mediante `fs.readFileSync(ruta, 'utf-8')` y parsea el contenido. Si ocurre una excepción de lectura, retorna la estructura inicial en memoria para proteger la disponibilidad.
* **Escritura (`writeDB`)**: Serializa el objeto completo con `JSON.stringify(datos, null, 2)` y escribe con `fs.writeFileSync()`, garantizando atomicidad y formato legible por humanos.

## 6.2 Diagrama Entidad-Relación Lógico (ERD)

```mermaid
erDiagram
    USERS {
        string id PK "usr-XXX"
        string name "Nombre completo"
        string email UK "Correo único"
        string passwordHash "SHA-256"
        string role "admin | client"
        string status "active | expiring | expired"
        string plan "Nombre del plan"
        string phone "Contacto telefónico"
        datetime createdAt "ISO 8601"
    }

    SERVICES {
        string id PK "srv-XXX"
        string name "Nombre del plan"
        string type "Tipo de suscripción"
        number price "Tarifa en Pesos COP"
        string period "Días de cobertura"
        string description "Detalles de beneficios"
        string status "activo | inactivo"
        datetime createdAt "ISO 8601"
    }

    EXERCISES {
        string id PK "ex-XXX"
        string name "Nombre del movimiento"
        string muscle "chest | back | legs | arms"
        string desc "Instrucción biomecánica"
        string category "Categoría anatómica"
        string level "Nivel de dificultad"
        string bg "URL fotografía"
        datetime createdAt "ISO 8601"
    }

    TOKENS {
        string token PK "kntx_token_HEX"
        string userId FK "Referencia a USERS"
        string email "Correo autenticado"
        string role "Rol autenticado"
        datetime createdAt "Marca de tiempo"
    }

    USERS ||--o{ TOKENS : genera
    USERS }o--|| SERVICES : suscribe
```

## 6.3 Diccionario de Datos Exhaustivo

### Tabla / Colección: `users`

| Campo | Tipo de Dato | Nulo | Restricción | Descripción Técnica |
|---|---|:---:|---|---|
| `id` | `VARCHAR(10)` | NO | PRIMARY KEY | Identificador secuencial (ej. `"usr-001"`). |
| `name` | `VARCHAR(100)` | NO | NOT NULL | Nombre y apellidos del usuario. |
| `email` | `VARCHAR(120)` | NO | UNIQUE | Correo electrónico en minúsculas y sin espacios. |
| `passwordHash` | `CHAR(64)` | NO | NOT NULL | Resumen hash criptográfico SHA-256 en hexadecimal. |
| `role` | `VARCHAR(10)` | NO | CHECK (`admin`, `client`) | Perfil de privilegios en el sistema. |
| `status` | `VARCHAR(10)` | NO | CHECK (`active`, `expiring`, `expired`) | Estado operativo de la suscripción. |
| `plan` | `VARCHAR(50)` | SÍ | DEFAULT `"Pro Performance"` | Denominación del plan suscrito por el usuario. |
| `phone` | `VARCHAR(20)` | SÍ | DEFAULT `"+573000000000"` | Línea celular con código de país para WhatsApp. |
| `createdAt` | `DATETIME` | NO | ISO 8601 | Marca temporal de registro en servidor. |

### Tabla / Colección: `services`

| Campo | Tipo de Dato | Nulo | Restricción | Descripción Técnica |
|---|---|:---:|---|---|
| `id` | `VARCHAR(10)` | NO | PRIMARY KEY | Identificador secuencial (ej. `"srv-001"`). |
| `name` | `VARCHAR(100)` | NO | NOT NULL | Nombre comercial del plan de entrenamiento. |
| `type` | `VARCHAR(50)` | NO | DEFAULT `"Membresía"` | Periodicidad (Mensual, Trimestral, Semestral). |
| `price` | `NUMERIC(12,2)` | NO | CHECK (`price >= 0`) | Tarifa oficial expresada en Pesos Colombianos (COP). |
| `period` | `VARCHAR(30)` | NO | NOT NULL | Vigencia en días del servicio (ej. `"30 Días"`). |
| `description` | `TEXT` | SÍ | - | Alcance, zonas autorizadas e instructores. |
| `status` | `VARCHAR(10)` | NO | CHECK (`activo`, `inactivo`) | Disponibilidad para venta en recepción. |
| `createdAt` | `DATETIME` | NO | ISO 8601 | Marca temporal de alta en el catálogo. |

### Tabla / Colección: `exercises`

| Campo | Tipo de Dato | Nulo | Restricción | Descripción Técnica |
|---|---|:---:|---|---|
| `id` | `VARCHAR(10)` | NO | PRIMARY KEY | Código del ejercicio (ej. `"ex-001"`). |
| `name` | `VARCHAR(100)` | NO | NOT NULL | Nombre común del ejercicio de fuerza. |
| `muscle` | `VARCHAR(20)` | NO | CHECK (`chest`, `back`, `legs`, `arms`) | Grupo muscular principal involucrado. |
| `desc` | `TEXT` | NO | NOT NULL | Instrucción técnica de ejecución. |
| `category` | `VARCHAR(30)` | SÍ | - | Categoría anatómica para el frontend. |
| `level` | `VARCHAR(20)` | SÍ | DEFAULT `"Intermedio"` | Nivel de destreza recomendado. |
| `bg` | `VARCHAR(255)` | SÍ | URL | Fotografía de demostración técnica en alta definición. |
| `createdAt` | `DATETIME` | NO | ISO 8601 | Marca temporal de inclusión en biblioteca. |

---

# CAPÍTULO VI: ESPECIFICACIÓN TÉCNICA DE LA API REST (CONTRATO DE INTERFAZ)

## 7.1 Catálogo OpenAPI / Especificación Formal de Endpoints

### 1. Módulo de Autenticación (`routes/auth.js`)

#### `POST /api/auth/login`
* **Descripción**: Valida credenciales de acceso y expide un token de sesión.
* **Cuerpo de la Petición (`Content-Type: application/json`)**:
```json
{
  "email": "alex@kinetix.com",
  "password": "miPasswordSeguro"
}
```
* **Respuesta Exitosa (`200 OK`)**:
```json
{
  "status": "success",
  "message": "Autenticación satisfactoria.",
  "token": "kntx_token_93443b38610ab4ab1f8eae852cf92d3b",
  "user": {
    "id": "usr-001",
    "name": "Coach Alex",
    "email": "alex@kinetix.com",
    "role": "admin"
  }
}
```
* **Respuesta de Error (`401 Unauthorized`)**:
```json
{
  "status": "error",
  "message": "Credenciales inválidas. Correo o contraseña incorrectos."
}
```

---

### 2. Módulo de Gestión de Usuarios (`routes/users.js`)

#### `GET /api/users`
* **Parámetros Query Opcionales**: `?role=client` o `?role=admin`.
* **Respuesta Exitosa (`200 OK`)**:
```json
{
  "status": "success",
  "total": 5,
  "data": [
    {
      "id": "usr-001",
      "name": "Coach Alex",
      "email": "alex@kinetix.com",
      "role": "admin",
      "status": "active",
      "plan": "Coach / Admin",
      "phone": "+573000000000",
      "createdAt": "2026-01-10T10:00:00.000Z"
    }
  ]
}
```

#### `GET /api/users/:id`
* **Parámetro Path**: `:id` (ej. `/api/users/usr-002`).
* **Respuesta Exitosa (`200 OK`)**: Retorna el objeto del usuario solicitado.
* **Respuesta de Error (`404 Not Found`)**: Si el usuario no existe.

#### `POST /api/users`
* **Descripción**: Registra un nuevo usuario con contraseña cifrada en SHA-256.
* **Cuerpo (`201 Created`)**:
```json
{
  "name": "Mariana Montoya López",
  "email": "cazyseon2325@gmail.com",
  "password": "Password123",
  "role": "admin",
  "status": "active",
  "plan": "Coach / Admin",
  "phone": "3103928252"
}
```

#### `PUT /api/users/:id`
* **Descripción**: Actualiza parcialmente los datos de un usuario existente.
* **Respuesta Exitosa (`200 OK`)**: Retorna los datos actualizados.

#### `DELETE /api/users/:id`
* **Descripción**: Elimina permanentemente al usuario de la base de datos.
* **Respuesta Exitosa (`200 OK`)**: Retorna confirmación e identificador eliminado.

---

### 3. Módulo de Gestión de Servicios y Membresías (`routes/services.js`)

#### `GET /api/services`
* **Descripción**: Consulta el portafolio comercial completo con precios en Pesos Colombianos (`COP`).
* **Respuesta Exitosa (`200 OK`)**:
```json
{
  "status": "success",
  "total": 5,
  "data": [
    {
      "id": "srv-001",
      "name": "Pro Performance",
      "type": "Membresía Mensual",
      "price": 95000,
      "period": "30 Días",
      "description": "Acceso ilimitado a zona de pesas, cardio y clases grupales guiadas.",
      "status": "activo",
      "createdAt": "2026-01-01T00:00:00.000Z"
    },
    {
      "id": "srv-002",
      "name": "Elite Prep",
      "type": "Membresía Trimestral",
      "price": 250000,
      "period": "90 Días",
      "description": "Plan de entrenamiento personalizado con seguimiento biométrico mensual.",
      "status": "activo",
      "createdAt": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

#### `POST /api/services`
* **Descripción**: Da de alta un nuevo plan comercial.
* **Cuerpo de Petición**:
```json
{
  "name": "Plan Semestral VIP",
  "type": "Membresía Semestral",
  "price": 480000,
  "period": "180 Días",
  "description": "Acceso total 24/7 con seguimiento y lockers incluidos.",
  "status": "activo"
}
```

---

# CAPÍTULO VII: SEGURIDAD, CRIPTOGRAFÍA Y CONTROL DE ACCESO (RBAC)

## 8.1 Cifrado Criptográfico de Contraseñas con SHA-256

KINETIX garantiza que las credenciales no viajen ni se guarden en texto claro. En [`db/database.js`](file:///c:/Users/Usuario/Desktop/JUAN/Trabajos%20Mari/Kinetix_App/db/database.js), se implementa la función criptográfica:

```javascript
const crypto = require('crypto');

function generarHash(password) {
    return crypto.createHash('sha256').update(password).digest('hex');
}
```

* **Propiedad Matemática**: Es determinista y unidireccional ($f(x) = y$, pero es computacionalmente inviable calcular $f^{-1}(y) = x$).
* **Seguridad de Almacenamiento**: Si un actor no autorizado tuviese acceso físico al archivo `kinetix_db.json`, únicamente observaría cadenas alfanuméricas de 64 caracteres como:
  `ef797c8118f02dfb649607dd5d3f8c7623048c9c063d532cc95c5ed7a898a64f`

## 8.2 Matriz de Control de Acceso Basada en Roles (RBAC)

```
+------------------------------------+-----------------------+-----------------------+
| Recurso / Operación en API         | Rol Administrador     | Rol Atleta / Cliente  |
+------------------------------------+-----------------------+-----------------------+
| POST /api/auth/login               | Permitido (Público)   | Permitido (Público)   |
| GET /api/users (Listado Global)    | Permitido             | Denegado              |
| POST /api/users (Crear Atletas)    | Permitido             | Denegado              |
| PUT /api/users/:id                 | Permitido             | Sólo su propio perfil |
| DELETE /api/users/:id              | Permitido             | Denegado              |
| GET /api/services (Catálogo COP)   | Permitido             | Permitido             |
| POST / PUT / DELETE /api/services  | Permitido             | Denegado              |
| GET /api/exercises (Catálogo)      | Permitido             | Permitido             |
+------------------------------------+-----------------------+-----------------------+
```

---

# CAPÍTULO VIII: CONTROL DE CALIDAD Y SUITE DE PRUEBAS AUTOMATIZADAS (QA)

## 9.1 Estrategia de Pruebas de KINETIX

Para cumplir con los más exigentes estándares de ingeniería de software, se diseñó una batería de pruebas dividida en tres niveles complementarios:

```
                      / \
                     / E2E \       --> test_full_app.js (17 Pruebas)
                    /-------\
                   /  INTEG  \     --> test_api.js (14 Pruebas)
                  /-----------\
                 /   UNIT & UI \   --> test.js (20 Pruebas)
                +---------------+
```

## 9.2 Suite 1: Pruebas de Interfaz y Estructura Web (`test.js`)

* **Comando**: `npm test`
* **Cobertura (20 Pruebas)**:
  * Existencia física de archivos base (`index.html`, `styles.css`, `app.js`, `package.json`, `server.js`).
  * Validación de tokens de estilo KINETIX (`#ef4444`, `--cyan-accent`, modo oscuro).
  * Estructura HTML5 semántica y etiquetas accesibles.
  * Presencia de funciones orquestadoras en JavaScript (`iniciarNavegacionSidebar`, `iniciarModoClaroOscuro`, `iniciarFormularioBiometria`, etc.).

## 9.3 Suite 2: Pruebas de Integración de API (`test_api.js`)

* **Comando**: `npm run test:api`
* **Cobertura (14 Pruebas)**:
  * Inicialización de servidor en puerto dinámico efímero (`port: 0`) para evitar conflictos de puertos (`EADDRINUSE`).
  * Autenticación exitosa y rechazo con código 401 para contraseñas erróneas.
  * Operaciones completas CRUD en `/api/users`.
  * Operaciones completas CRUD en `/api/services` con tarifas en Pesos Colombianos.
  * Operaciones en `/api/exercises`.

## 9.4 Suite 3: Pruebas Integradas End-to-End (`test_full_app.js`)

* **Comando**: `npm run test:app`
* **Cobertura (17 Pruebas)**:
  * Entrega correcta de archivos estáticos del frontend (`200 OK`).
  * Ciclo de vida completo del Módulo de Usuarios (Alta, Consulta por ID, Edición de estado, Borrado y Verificación 404).
  * Ciclo de vida completo del Módulo de Servicios en Pesos Colombianos (Alta, Consulta por ID, Ajuste de tarifa en COP, Borrado y Verificación 404).
  * Generación de tokens de sesión y filtros de ejercicios por grupo muscular.

## 9.5 Consolidado de Resultados de Pruebas

```
========================================================================================
                      CONSOLIDADO FINAL DE PRUEBAS DE SOFTWARE
========================================================================================
  Suite de Pruebas                  Total Ejecutadas   Pasadas (OK)   Fallidas
  -----------------------------------------------------------------------------
  1. Interfaz Web (test.js)                20               20           0
  2. API RESTful (test_api.js)             14               14           0
  3. App Integrada (test_full_app.js)      17               17           0
  -----------------------------------------------------------------------------
  TOTAL CONSOLIDADO                        51               51           0 (100% Éxito)
========================================================================================
```

---

# CAPÍTULO IX: GUÍA DE CONFIGURACIÓN, DESPLIEGUE Y OPERACIONES (DEVOPS)

## 10.1 Requerimientos de Infraestructura y Variables de Entorno

KINETIX admite configuración mediante variables de entorno del sistema operativo:
* `PORT`: Puerto TCP de escucha del servidor web (por defecto: `3000`).
* `NODE_ENV`: Entorno de ejecución (`development` o `production`).

## 10.2 Despliegue Continuo con Gestores de Procesos (PM2)

En un entorno de servidor de producción (Linux Ubuntu / Debian), se recomienda utilizar **PM2** para garantizar alta disponibilidad y reinicio automático ante eventualidades:

```bash
# 1. Instalar PM2 globalmente
npm install -g pm2

# 2. Iniciar el servidor de KINETIX como servicio demonio
pm2 start server.js --name "kinetix-app"

# 3. Configurar persistencia al reiniciar el servidor físico
pm2 startup
pm2 save

# 4. Monitoreo de recursos y logs
pm2 status
pm2 logs kinetix-app
```

## 10.3 Configuración de Proxy Inverso con Nginx y Certificado SSL

Para publicar la aplicación bajo un dominio seguro (`https://gym.kinetix.com`), se configura Nginx como proxy inverso:

```nginx
server {
    listen 80;
    server_name gym.kinetix.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name gym.kinetix.com;

    ssl_certificate /etc/letsencrypt/live/gym.kinetix.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/gym.kinetix.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

---

# CAPÍTULO X: MANTENIBILIDAD, ESCALABILIDAD Y HOJA DE RUTA TECNOLÓGICA

## 11.1 Plan de Migración hacia Base de Datos Relacional (PostgreSQL)

Para escalar la aplicación a cadenas de gimnasios con más de 10,000 atletas concurrentes, se proyecta reemplazar el driver `db/database.js` por un conector relacional como `pg` (PostgreSQL):
* Las tablas mantendrán exactamente las mismas columnas y restricciones definidas en el Capítulo V.
* Los enrutadores de `/routes/` no requerirán cambios sustanciales gracias al desacoplamiento de capas, sustituyendo las llamadas a `readDB()` y `writeDB()` por sentencias SQL parametrizadas (`SELECT`, `INSERT`, `UPDATE`, `DELETE`).

## 11.2 Integración de Pasarelas de Pago Electrónico en Colombia

Se tiene proyectada la integración con pasarelas de pago locales mediante webhooks:
* **Wompi / PSE**: Para cobros automáticos de mensualidades con tarjetas débito y crédito en Pesos Colombianos.
* **Flujo**: El servidor genera un enlace de pago firmado, el atleta realiza la transacción y la pasarela emite una notificación `POST /api/webhooks/payment` que actualiza automáticamente el estado del usuario de `expiring` a `active`.

---

# CONCLUSIONES TÉCNICAS Y RECOMENDACIONES DE INGENIERÍA

1. **Rigor y Cumplimiento Arquitectónico**: La aplicación web KINETIX cumple cabalmente con todos los requerimientos de ingeniería de software establecidos en la evidencia **GA5-220501096-AA1-EV02**, demostrando una arquitectura desacoplada, código limpio y mantenible.
2. **Eficiencia en la Implementación**: La decisión técnica de construir el backend en Node.js nativo sin sobrecarga de librerías innecesarias garantiza tiempos de respuesta de milisegundos y un despliegue ligero.
3. **Calidad Comprobada**: El 100% de éxito en las 51 pruebas automatizadas respalda la solidez del sistema ante operaciones CRUD concurrentes y casos borde de borrado y modificación.
4. **Documentación como Activo Estratégico**: Este manual técnico, complementado con el manual de usuario (EV01), asegura que el software pueda ser transferido, auditado o evolucionado por cualquier equipo de desarrollo sin fricciones.

---
```
                           FIN DEL MANUAL TÉCNICO
                  KINETIX - TECNOLOGÍA EN DESARROLLO DE SOFTWARE
                                   SENA 2026
```
