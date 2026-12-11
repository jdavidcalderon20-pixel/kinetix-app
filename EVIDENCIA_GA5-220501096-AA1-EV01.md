# 📑 DOCUMENTO DE EVIDENCIA: GA5-220501096-AA1-EV01
# MANUAL DE USUARIO Y DOCUMENTACIÓN TÉCNICA DEL SOFTWARE KINETIX

---

```
========================================================================================
                          SERVICIO NACIONAL DE APRENDIZAJE (SENA)
               
                     TECNICO EN DESARROLLO DE SOFTWARE
========================================================================================

PROYECTO FORMATIVO:
KINETIX - SISTEMA INTEGRAL DE GESTIÓN PARA GIMNASIOS, ATLETAS Y PLANES DE ENTRENAMIENTO

EVIDENCIA:
GA5-220501096-AA1-EV01: Documentos técnicos y de usuario del software.

PRODUCTO ENTREGABLE:
Manual de Usuario y Documentación Técnica del Sistema Web KINETIX.

AUTORA / APRENDIZ:
Mariana Montoya López

FECHA DE ELABORACIÓN:
Octubre de 2026

VERSIÓN DEL SOFTWARE:
Versión 1.0.0 (Producción Local / Entorno Web)
========================================================================================
```

---

## 📑 TABLA DE CONTENIDO GENERAL

1. **FICHA TÉCNICA DEL DOCUMENTO Y CONTROL DE VERSIONES**
   - 1.1 Identificación del Documento
   - 1.2 Historial de Revisiones
   - 1.3 Destinatarios y Audiencia Objetivo

2. **CAPÍTULO I: INTRODUCCIÓN Y GENERALIDADES DE KINETIX**
   - 2.1 Presentación de la Plataforma KINETIX
   - 2.2 Justificación y Planteamiento de la Solución
   - 2.3 Objetivos del Software (General y Específicos)
   - 2.4 Alcance Funcional del Sistema
   - 2.5 Perfiles de Usuario y Matriz de Roles (Coach/Admin vs. Atleta/Cliente)
   - 2.6 Convenciones Gráficas, Simbología y Tipografía del Manual

3. **CAPÍTULO II: REQUERIMIENTOS TÉCNICOS Y ARQUITECTURA DEL SISTEMA**
   - 3.1 Requisitos de Hardware del Cliente y Servidor
   - 3.2 Requisitos de Software y Compatibilidad de Navegadores
   - 3.3 Arquitectura de Software (Frontend POO + Backend RESTful Node.js)
   - 3.4 Modelo de Datos y Esquema de Base de Datos Persistente (`kinetix_db.json`)
   - 3.5 Topología de Comunicación y Protocolo HTTP/JSON

4. **CAPÍTULO III: GUÍA DE INSTALACIÓN, DESPLIEGUE Y PUESTA EN MARCHA**
   - 4.1 Preparación del Entorno de Ejecución (Node.js & NPM)
   - 4.2 Estructura de Carpetas y Archivos del Proyecto
   - 4.3 Puesta en Marcha del Servidor (`npm start`)
   - 4.4 Verificación de Conectividad Local (`http://localhost:3000`)
   - 4.5 Ejecución de Pruebas Automatizadas de Verificación (`npm test`, `npm run test:api`, `npm run test:app`)

5. **CAPÍTULO IV: SEGURIDAD, ACCESO Y CONTROL DE AUTENTICACIÓN**
   - 5.1 Pantalla de Acceso (Login KINETIX)
   - 5.2 Mecanismo de Cifrado y Hashing de Contraseñas (SHA-256)
   - 5.3 Proceso de Inicio de Sesión Paso a Paso
   - 5.4 Cuentas de Acceso Rápido de Prueba (Demo Credentials)
   - 5.5 Gestión y Persistencia de Sesión (Tokens KINETIX)
   - 5.6 Cierre de Sesión Seguro (Logout)

6. **CAPÍTULO V: MANUAL DE USUARIO - PANTALLA PRINCIPAL (DASHBOARD & MÉTRICAS KPI)**
   - 6.1 Estructura Visual del Entorno de Trabajo (Layout General)
   - 6.2 Barra de Navegación Lateral (Sidebar Dinámico)
   - 6.3 Alternador de Modo Visual (Modo Oscuro KINETIX vs. Modo Claro)
   - 6.4 Métrica KPI 1: Ingresos Totales en Pesos Colombianos (COP)
   - 6.5 Métrica KPI 2: Total de Usuarios Registrados y Gráfico de Barras
   - 6.6 Métrica KPI 3: Semáforo de Membresías por Vencer y Alertas
   - 6.7 Módulo Rápido de Registro de Pagos (Cobros en Pesos Colombianos)

7. **CAPÍTULO VI: MANUAL DE USUARIO - MÓDULO DE GESTIÓN DE USUARIOS Y ATLETAS (CRUD)**
   - 7.1 Descripción General del Módulo de Usuarios
   - 7.2 Exploración de la Tabla Interactiva de Atletas
   - 7.3 Filtro Avanzado por Rol (Todos, Atletas/Clientes, Coaches/Admins)
   - 7.4 Buscador en Vivo Multicriterio (Nombre, Email, Teléfono, Plan, Estado)
   - 7.5 Creación de un Nuevo Usuario (Operación POST Paso a Paso)
   - 7.6 Consulta y Detalle de Usuarios (Operación GET)
   - 7.7 Edición y Actualización de Fichas de Usuario (Operación PUT Paso a Paso)
   - 7.8 Eliminación Segura de Registros (Operación DELETE con Confirmación)
   - 7.9 Integración Directa con WhatsApp para Contacto y Renovación

8. **CAPÍTULO VII: MANUAL DE USUARIO - MÓDULO DE SERVICIOS Y PLANES DE MEMBRESÍA (CRUD)**
   - 8.1 Descripción General del Catálogo Comercial
   - 8.2 Estructura de las Tarjetas de Servicio
   - 8.3 Manejo de Precios Oficiales en Pesos Colombianos (`$ COP`)
   - 8.4 Registro de un Nuevo Servicio o Membresía (Operación POST)
   - 8.5 Actualización de Tarifas, Periodos y Descripciones (Operación PUT)
   - 8.6 Eliminación y Descontinuación de Planes (Operación DELETE)
   - 8.7 Búsqueda y Filtrado Instantáneo en el Catálogo de Servicios

9. **CAPÍTULO VIII: MANUAL DE USUARIO - MÓDULO DE BIOMETRÍA Y VALORACIÓN FÍSICA**
   - 9.1 Propósito del Módulo Biométrico
   - 9.2 Formulario de Captura Antropométrica (Peso y Estatura)
   - 9.3 Algoritmo de Cálculo del Índice de Masa Corporal (IMC)
   - 9.4 Espectro y Puntero Dinámico de Diagnóstico Corporal
   - 9.5 Escalas Nutricionales (Bajo Peso, Normal, Sobrepeso, Obesidad)

10. **CAPÍTULO IX: MANUAL DE USUARIO - BIBLIOTECA DE EJERCICIOS Y SEGUIMIENTO DE RUTINAS**
    - 10.1 Exploración Visual de la Biblioteca de Ejercicios
    - 10.2 Filtros por Grupo Muscular (Pecho, Espalda, Piernas, Hombros/Brazos)
    - 10.3 Buscador de Ejercicios por Nombre y Descripción
    - 10.4 Planificador y Checklist de Entrenamiento Diario para Atletas
    - 10.5 Confirmación de Rutina Finalizada y Contador de Ejercicios

11. **CAPÍTULO X: MANUAL DE USUARIO - PWA Y VISTA MÓVIL PARA ATLETAS**
    - 11.1 Experiencia Móvil Progresiva (PWA Ready)
    - 11.2 Acceso desde Dispositivos Móviles y Tablets
    - 11.3 Consulta del Carnet Digital de Atleta y Estado de Membresía
    - 11.4 Seguimiento de Hábitos y Recordatorios

12. **CAPÍTULO XI: GUÍA DE MENSAJES DEL SISTEMA, ALERTAS Y GESTIÓN DE ERRORES**
    - 12.1 Tipología de Mensajes (Éxito, Advertencia, Error Informativo)
    - 12.2 Validaciones de Integridad en Formularios del Frontend
    - 12.3 Códigos de Respuesta HTTP del Backend RESTful (200, 201, 400, 401, 404, 500)
    - 12.4 Preguntas Frecuentes (FAQ) y Resolución de Problemas (Troubleshooting)

13. **CAPÍTULO XII: MANTENIMIENTO, SEGURIDAD Y RESPALDOS DEL SISTEMA**
    - 13.1 Políticas de Respaldo de la Base de Datos JSON
    - 13.2 Procedimiento de Restauración de la Base de Datos Inicial
    - 13.3 Buenas Prácticas de Ciberseguridad y Manejo de Datos Sensibles
    - 13.4 Registro y Trazabilidad de Auditoría

14. **GLOSARIO DE TÉRMINOS TÉCNICOS Y FUNCIONALES**
15. **CONCLUSIONES Y RECOMENDACIONES FINALES**

---

# 1. FICHA TÉCNICA DEL DOCUMENTO Y CONTROL DE VERSIONES

### 1.1 Identificación del Documento

| Campo | Detalle descriptivo |
|---|---|
| **Nombre del Documento** | Manual de Usuario y Documentación Técnica de KINETIX |
| **Código del Programa** | 228118 - Técnico en Desarrollo de Software |
| **Código de la Evidencia** | GA5-220501096-AA1-EV01 |
| **Nombre del Proyecto** | KINETIX - Gestión Integral de Gimnasios y Entrenamiento |
| **Versión del Documento** | 1.0 - Edición Oficial |
| **Estado del Documento** | Aprobado para Entrega Académica |
| **Autora Principal** | Mariana Montoya López |
| **Institución** | Servicio Nacional de Aprendizaje (SENA) |

### 1.2 Historial de Revisiones

| Versión | Fecha | Autor(es) | Descripción del Cambio |
|---|---|---|---|
| **0.1** | Agosto 2026 | Mariana Montoya López | Creación inicial de wireframes, mapas de navegación y mockups (GA3-AA2-EV01 / EV02). |
| **0.5** | Agosto 2026 | Mariana Montoya López | Implementación de la API RESTful en Node.js y persistencia en base de datos JSON (GA4-AA1-EV01). |
| **0.9** | Septiembre 2026 | Mariana Montoya López | Construcción de la aplicación web funcional completa con arquitectura POO en Frontend y pruebas integradas (GA4-AA1-EV02). |
| **1.0** | Octubre 2026 | Mariana Montoya López | Consolidación del Manual de Usuario y Documentación Técnica Integral con moneda en Pesos Colombianos (COP) y guías visuales (GA5-AA1-EV01). |

### 1.3 Destinatarios y Audiencia Objetivo

El presente manual está concebido para tres perfiles de lectores:
1. **Instructores Técnicos del SENA**: Para evaluar el rigor arquitectónico, la calidad del código, la completitud de las operaciones CRUD, las validaciones de datos y las pruebas de software.
2. **Administradores y Entrenadores del Gimnasio (Coach / Admin)**: Como guía procedimental diaria para gestionar atletas, planes comerciales, registrar pagos y supervisar métricas.
3. **Atletas y Clientes del Gimnasio (Client / Atleta)**: Como manual instructivo para consultar su estado de suscripción, calcular su IMC y registrar sus entrenamientos.

---

# CAPÍTULO I: INTRODUCCIÓN Y GENERALIDADES DE KINETIX

## 2.1 Presentación de la Plataforma KINETIX

**KINETIX** es una solución tecnológica web concebida para modernizar, agilizar y centralizar la administración operativa y comercial de centros de acondicionamiento físico, gimnasios y boxes de entrenamiento funcional.

La plataforma resuelve la problemática histórica del registro manual de usuarios en hojas de cálculo o fichas físicas de papel, eliminando riesgos de extravío de información, falta de control en los vencimientos de membresías y demoras en la comunicación con los atletas. KINETIX proporciona un entorno intuitivo con diseño de alto rendimiento (*dark mode* nativo con acentos en Rojo Kinetix `#ef4444` y soporte para modo claro), garantizando una experiencia visual agradable y profesional.

## 2.2 Justificación y Planteamiento de la Solución

En el sector del fitness en Colombia, la retención de usuarios depende críticamente de la puntualidad en los cobros y el acompañamiento personalizado del progreso físico. KINETIX fue diseñada a partir del levantamiento de requerimientos reales, implementando:
* **Control Automatizado de Estados**: Distinción inmediata entre atletas *Activos*, *Por Vencer* y *Vencidos*.
* **Economía Localizada**: Tarifas y cobros expresados en **Pesos Colombianos (COP)** con separadores de miles estándar (`$ 95.000 COP`, `$ 250.000 COP`, `$ 4.850.000 COP`).
* **Comunicación Inmediata**: Enlace directo con la API de WhatsApp para enviar comprobantes de renovación y avisos de cobro con un solo clic.
* **Seguimiento Físico**: Módulo biométrico con cálculo inmediato de IMC y categorización nutricional.

## 2.3 Objetivos del Software

### Objetivo General
Desarrollar una aplicación web funcional, robusta y accesible que integre la gestión de usuarios, catálogo de servicios, biometría y biblioteca de ejercicios en una arquitectura desacoplada basada en Programación Orientada a Objetos (Frontend) y servicios web RESTful (Backend en Node.js).

### Objetivos Específicos
1. Proporcionar un módulo de gestión de usuarios con operaciones CRUD completas, búsqueda predictiva y filtrado por roles.
2. Administrar el portafolio comercial de membresías y servicios con soporte integral para moneda local colombiana.
3. Incorporar herramientas de autocuidado y entrenamiento para atletas, incluyendo checklist de rutinas y calculadora antropométrica.
4. Implementar mecanismos de seguridad informática que garanticen la confidencialidad de las credenciales mediante funciones hash criptográficas (SHA-256).
5. Documentar técnica y funcionalmente cada módulo del sistema para facilitar el traspaso del conocimiento y la escalabilidad del producto.

## 2.4 Alcance Funcional del Sistema

El software abarca los siguientes módulos operativos:

```mermaid
graph TD
    A[Plataforma KINETIX] --> B[Módulo de Seguridad y Autenticación]
    A --> C[Dashboard y Métricas KPI]
    A --> D[Gestión de Usuarios y Atletas CRUD]
    A --> E[Gestión de Servicios y Membresías CRUD]
    A --> F[Módulo Biométrico e IMC]
    A --> G[Biblioteca de Ejercicios y Rutinas]
    A --> H[Interfaz Adaptativa PWA para Atletas]

    B --> B1[Login con Hash SHA-256]
    B --> B2[Control de Roles]
    C --> C1[KPI Ingresos COP]
    C --> C2[KPI Usuarios]
    C --> C3[Registro Rápido Pagos]
    D --> D1[Alta, Baja, Modificación]
    D --> D2[Buscador y Filtro]
    D --> D3[Contacto WhatsApp]
    E --> E1[Catálogo de Precios COP]
    E --> E2[Modales Interactivos]
    F --> F1[Cálculo IMC]
    F --> F2[Semáforo Nutricional]
    G --> G1[Catálogo por Grupo Muscular]
    G --> G2[Checklist de Entrenamiento]
```

## 2.5 Perfiles de Usuario y Matriz de Roles

KINETIX clasifica a sus usuarios en dos perfiles diferenciados:

| Característica / Permiso | Coach / Administrador (`admin`) | Atleta / Cliente (`client`) |
|---|:---:|:---:|
| **Acceso al Dashboard y KPIs de Ingresos** | ✅ Permitido | ❌ Restringido |
| **Crear, Modificar y Borrar Atletas (CRUD Usuarios)** | ✅ Permitido | ❌ Restringido |
| **Crear, Modificar y Borrar Planes (CRUD Servicios)** | ✅ Permitido | ❌ Restringido |
| **Registrar Pagos de Membresías en COP** | ✅ Permitido | ❌ Restringido |
| **Enviar Recordatorios por WhatsApp** | ✅ Permitido | ❌ Restringido |
| **Registrar Mediciones Biométricas (IMC)** | ✅ Permitido | ✅ Permitido |
| **Consultar Biblioteca de Ejercicios y Rutinas** | ✅ Permitido | ✅ Permitido |
| **Marcar Checklist de Entrenamiento Diario** | ✅ Permitido | ✅ Permitido |
| **Alternar Tema Claro / Oscuro** | ✅ Permitido | ✅ Permitido |

## 2.6 Convenciones Gráficas, Simbología y Tipografía del Manual

A lo largo de este manual se emplean cajas de advertencia estandarizadas para orientar al lector:

> [!NOTE]
> **Nota Informativa**: Aclara el funcionamiento interno de una característica técnica o contexto de negocio.

> [!TIP]
> **Consejo Práctico**: Sugerencia para mejorar la productividad o acelerar tareas operativas en la aplicación.

> [!IMPORTANT]
> **Punto Crítico**: Requisito indispensable que debe cumplirse para evitar errores o inconsistencias en los datos.

> [!WARNING]
> **Advertencia de Seguridad**: Acción que puede generar cambios permanentes, como eliminación de registros en la base de datos.

---

# CAPÍTULO II: REQUERIMIENTOS TÉCNICOS Y ARQUITECTURA DEL SISTEMA

## 3.1 Requisitos de Hardware del Cliente y Servidor

### Entorno Servidor (Node.js)
* **Procesador**: 1.6 GHz o superior (x86_64 o ARM64).
* **Memoria RAM**: 2 GB mínimo (4 GB recomendados).
* **Almacenamiento Libre**: 250 MB para la aplicación, base de datos JSON y dependencias.
* **Conectividad de Red**: Interfaz de red Ethernet o Wi-Fi para comunicación HTTP en puerto TCP (por defecto `3000`).

### Entorno Cliente (Navegador Web / Dispositivo Móvil)
* **Computador de Escritorio o Portátil**: Resolución de pantalla mínima de 1280x720 píxeles.
* **Dispositivo Móvil o Tablet**: Pantalla táctil de al menos 4.7 pulgadas, resolución mínima 375x667 píxeles.
* **Periféricos**: Teclado, ratón o interfaz táctil compatible.

## 3.2 Requisitos de Software y Compatibilidad de Navegadores

* **Sistema Operativo del Servidor**: Windows 10/11, macOS 12+ o cualquier distribución Linux moderna (Ubuntu, Debian, Fedora).
* **Motor de Ejecución**: **Node.js versión 18.0.0 LTS** o superior (probado en Node.js v22.14.0).
* **Navegadores Web Certificados**:
  * Google Chrome v100 o superior (Recomendado).
  * Microsoft Edge v100 o superior.
  * Mozilla Firefox v100 o superior.
  * Apple Safari v15 o superior.
  * Navegadores móviles Chrome para Android y Safari Mobile en iOS.

## 3.3 Arquitectura de Software (Frontend POO + Backend RESTful)

KINETIX adopta un modelo por capas con desacoplamiento limpio:

```
+-------------------------------------------------------------------------+
|                         CAPA DE PRESENTACIÓN (CLIENTE WEB)              |
|   HTML5 Semántico + CSS3 Responsive (Variables & Themes) + JS ES6 POO   |
|                                                                         |
|   [KinetixApp]  -------->  [UserManager]  --------> [ServiceManager]     |
|         |                        |                          |           |
|         +------------------------+--------------------------+           |
|                                  |                                      |
|                                  v                                      |
|                            [KinetixAPI] (Fetch HTTP Asíncrono)          |
+----------------------------------+--------------------------------------+
                                   | Peticiones HTTP / JSON (REST)
                                   v
+-------------------------------------------------------------------------+
|                         CAPA DE SERVICIOS (BACKEND NODE.JS)             |
|   Servidor HTTP Nativo (server.js) + Enrutadores Modulares (/routes/)    |
|                                                                         |
|   [/api/auth]      [/api/users]      [/api/services]     [/api/exercises] |
|   (Auth & Token)    (CRUD Usuario)    (CRUD Membresías)   (Catálogo)    |
+----------------------------------+--------------------------------------+
                                   | Operaciones I/O atómicas
                                   v
+-------------------------------------------------------------------------+
|                         CAPA DE PERSISTENCIA (BASE DE DATOS)            |
|   Módulo de Acceso a Datos (db/database.js) + Archivo JSON Persistente   |
|   [kinetix_db.json: users, services, exercises, tokens]                 |
+-------------------------------------------------------------------------+
```

### Principios de Programación Orientada a Objetos en el Frontend (`app.js`):
1. **Clase `KinetixAPI`**: Encapsula todas las peticiones asíncronas con `fetch()`, gestionando cabeceras `Content-Type: application/json`, serialización de objetos y control de excepciones.
2. **Clase `UserManager`**: Mantiene en memoria el estado reactivo de los atletas, maneja el filtrado multicriterio, la renderización dinámica de filas en la tabla y los modales de creación/edición.
3. **Clase `ServiceManager`**: Administra la grilla de tarjetas del catálogo comercial, realiza el formateo de precios en pesos colombianos (`es-CO`) y procesa el CRUD de servicios.
4. **Clase `KinetixApp`**: Controlador central que orquesta la barra de navegación lateral, el alternador de temas claro/oscuro, el módulo de biometría y el checklist de rutinas.

## 3.4 Modelo de Datos y Esquema de Base de Datos Persistente

La información reside en `db/kinetix_db.json`. Su estructura formal en esquema relacional lógico es:

### Entidad: `users`
* `id` (String, PK): Identificador único auto-incremental formateado (ej. `"usr-001"`).
* `name` (String, Requerido): Nombre y apellidos completos del usuario.
* `email` (String, Requerido, Único): Correo electrónico de acceso.
* `passwordHash` (String, Requerido): Resumen criptográfico SHA-256 de la contraseña.
* `role` (String, Enum: `"admin" | "client"`): Perfil de seguridad y autorización.
* `status` (String, Enum: `"active" | "expiring" | "expired"`): Estado de la membresía.
* `plan` (String): Denominación del plan suscrito (ej. `"Pro Performance"`).
* `phone` (String): Número telefónico con indicativo para contacto por WhatsApp.
* `createdAt` (ISO DateTime): Marca de tiempo de registro.

### Entidad: `services`
* `id` (String, PK): Identificador único auto-incremental formateado (ej. `"srv-001"`).
* `name` (String, Requerido): Nombre comercial del plan o servicio.
* `type` (String): Tipo de servicio (Mensual, Trimestral, Semestral, Individual).
* `price` (Number, Requerido): Tarifa oficial expresada en Pesos Colombianos (COP).
* `period` (String): Vigencia temporal (ej. `"30 Días"`, `"90 Días"`).
* `description` (String): Beneficios e instalaciones cubiertas.
* `status` (String, Enum: `"activo" | "inactivo"`): Disponibilidad comercial.
* `createdAt` (ISO DateTime): Marca de tiempo de alta en catálogo.

### Entidad: `exercises`
* `id` (String, PK): Código del ejercicio (ej. `"ex-001"`).
* `name` (String): Nombre técnico de la disciplina o movimiento.
* `muscle` (String, Enum: `"chest" | "back" | "legs" | "arms"`): Zona anatómica objetivo.
* `desc` (String): Guía biomecánica de ejecución.
* `level` (String): Nivel de exigencia (Principiante, Intermedio, Avanzado).
* `bg` (URL): Enlace a imagen ilustrativa en alta resolución.

---

# CAPÍTULO III: GUÍA DE INSTALACIÓN, DESPLIEGUE Y PUESTA EN MARCHA

## 4.1 Preparación del Entorno de Ejecución

Para ejecutar KINETIX en una estación local o servidor de desarrollo, verifique la instalación de Node.js abriendo una consola de comandos (PowerShell, CMD o Terminal de Linux/Mac):

```bash
node -v
npm -v
```

Debe obtener una salida similar a `v18.x.x` o superior (por ejemplo, `v22.14.0`).

## 4.2 Estructura de Carpetas del Proyecto

El árbol de directorios de la solución es:

```
Kinetix_App/
├── db/
│   ├── database.js            # Lógica de I/O, hash SHA-256 y seeds
│   └── kinetix_db.json        # Base de datos persistente en formato JSON
├── routes/
│   ├── auth.js                # Enrutador de autenticación (/api/auth)
│   ├── users.js               # Enrutador CRUD de usuarios (/api/users)
│   ├── services.js            # Enrutador CRUD de membresías (/api/services)
│   └── exercises.js           # Enrutador del catálogo (/api/exercises)
├── index.html                 # Estructura semántica HTML5 de la aplicación
├── styles.css                 # Hoja de estilos KINETIX (Dark/Light + Responsive)
├── app.js                     # Controlador Frontend en Programación Orientada a Objetos
├── server.js                  # Servidor web nativo Node.js y despachador REST
├── package.json               # Manifiesto del proyecto y scripts NPM
├── test.js                    # Pruebas automatizadas de interfaz web (20 pruebas)
├── test_api.js                # Pruebas automatizadas de la API REST (14 pruebas)
├── test_full_app.js           # Pruebas integradas extremo a extremo (17 pruebas)
└── README.md                  # Guía rápida de uso del repositorio
```

## 4.3 Puesta en Marcha del Servidor

Navegue en su terminal hasta la carpeta raíz del proyecto y ejecute:

```bash
npm start
```

El servidor web se inicializará mostrando en consola:
```
Servidor de KINETIX iniciado correctamente.
Acceso web en: http://localhost:3000
API disponible en: http://localhost:3000/api/
```

> [!TIP]
> Si el puerto 3000 se encuentra ocupado por otra aplicación, puede definir un puerto alternativo antes de ejecutar:
> En PowerShell: `$env:PORT=3001; npm start`
> En Linux/Mac: `PORT=3001 npm start`

## 4.4 Verificación de Conectividad Local

Abra su navegador de preferencia e ingrese la dirección:
`http://localhost:3000`

Deberá observar la pantalla principal de KINETIX en modo oscuro con la barra lateral, las tarjetas KPI y la tabla de atletas cargada en tiempo real.

## 4.5 Ejecución de Pruebas Automatizadas

KINETIX cuenta con tres suites de pruebas unitarias e integradas para garantizar cero defectos antes de entrar a producción:

### 1. Pruebas de Interfaz Web (`npm test`):
Valida la existencia de archivos clave, maquetación HTML5, reglas de estilos CSS KINETIX y firmas de funciones en JavaScript.
```bash
npm test
# Resultado esperado: 20 Pruebas Pasadas | 0 Fallidas
```

### 2. Pruebas de la API REST (`npm run test:api`):
Valida los endpoints HTTP de Login, Usuarios, Servicios y Ejercicios montando un servidor de pruebas efímero con puerto dinámico.
```bash
npm run test:api
# Resultado esperado: 14 Pruebas Pasadas | 0 Fallidas
```

### 3. Pruebas Integradas Extremo a Extremo (`npm run test:app`):
Valida el ciclo de vida completo: entrega de archivos estáticos (`index.html`, `styles.css`, `app.js`), operaciones completas de creación, consulta por ID, edición y borrado verificado (404 Not Found) en ambos módulos CRUD.
```bash
npm run test:app
# Resultado esperado: 17 Pruebas Pasadas | 0 Fallidas
```

---

# CAPÍTULO IV: SEGURIDAD, ACCESO Y CONTROL DE AUTENTICACIÓN

## 5.1 Pantalla de Acceso (Login KINETIX)

Para ingresar a la pantalla de autenticación, pulse sobre el ícono **"Acceso"** en la parte inferior de la barra de navegación lateral.

```
+-------------------------------------------------------------+
|                       KINETIX LOGIN                         |
|             Centro de Acceso y Gestión Segura               |
+-------------------------------------------------------------+
| Correo Electrónico:                                         |
| [ alex@kinetix.com                                        ] |
|                                                             |
| Contraseña:                                                 |
| [ ********                                                ] |
|                                                             |
| Seleccionar Rol de Acceso:                                  |
| [ Coach / Administrador                                v ]  |
|                                                             |
|                    [ INICIAR SESIÓN ]                       |
|                                                             |
| Accesos Rápidos de Demostración:                            |
| [ Demo Coach (Admin) ]         [ Demo Atleta (Cliente) ]    |
+-------------------------------------------------------------+
```

## 5.2 Mecanismo de Cifrado y Hashing de Contraseñas (SHA-256)

La seguridad de KINETIX cumple con los estándares de la industria al no almacenar contraseñas en texto plano:
* Cuando un usuario se registra o inicia sesión, la contraseña suministrada se procesa con el algoritmo criptográfico **SHA-256** mediante el módulo nativo `crypto` de Node.js:
  $$\text{Hash} = \text{SHA256}(\text{contraseña})$$
* En el archivo `db/kinetix_db.json`, únicamente se almacena la cadena hexadecimal resultante de 64 caracteres.
* Las comparaciones durante el login se realizan confrontando hashes criptográficos, impidiendo que administradores u operadores visualicen las contraseñas originales.

## 5.3 Cuentas de Acceso Rápido de Prueba (Demo)

Para agilizar las jornadas de capacitación y sustentación ante el instructor del SENA, se incluyeron credenciales preconfiguradas:

| Perfil | Nombre de Usuario | Correo Electrónico | Contraseña | Rol en Sistema |
|---|---|---|---|---|
| **Administrador** | Coach Alex | `alex@kinetix.com` | `12345678` | `admin` |
| **Administrador** | Mariana Montoya López | `cazyseon2325@gmail.com` | `12345678` | `admin` |
| **Atleta / Cliente** | Carlos Rodríguez | `carlos.r@kinetix.com` | `12345678` | `client` |
| **Atleta / Cliente** | María Gómez | `maria.g@kinetix.com` | `12345678` | `client` |

Al pulsar los botones de demostración **`Demo Coach`** o **`Demo Atleta`**, el formulario se diligencia y valida automáticamente, actualizando la insignia del perfil en la esquina superior derecha del encabezado.

---

# CAPÍTULO V: MANUAL DE USUARIO - PANTALLA PRINCIPAL (DASHBOARD & MÉTRICAS KPI)

## 6.1 Estructura Visual del Entorno de Trabajo

La interfaz de usuario de KINETIX está diseñada para maximizar la visibilidad y minimizar los clics del usuario:

```
+-----------------------------------------------------------------------------------------------+
| [K] KINETIX    | Dashboard Principal                     | (Modo) [Coach Alex - ADMIN] (Salir)|
+----------------+-----------------------------------------+------------------------------------+
| [Inicio]       | Métricas de rendimiento, administración de usuarios y cobros en tiempo real. |
| [Servicios]    |                                                                              |
| [Atletas]      | +-------------------+  +-------------------+  +----------------------------+ |
| [Rutinas]      | | INGRESOS TOTALES  |  | USUARIOS ACTIVOS  |  | MEMBRESÍAS POR VENCER      | |
| [Ejercicios]   | | $ 4.850.000 COP   |  | 5 Registrados     |  | 1 Requiere Gestión         | |
| [Biometría]    | | ↗ +12.5% vs mes   |  | ● Activos en base |  | ! Seguimiento inmediato    | |
| [Configuración]| +-------------------+  +-------------------+  +----------------------------+ |
| [Acceso]       |                                                                              |
|                | [ + Nuevo Usuario ]   [ $ Registrar Pago ]                                   |
|                |                                                                              |
|                | TABLA DE GESTIÓN DE ATLETAS (CRUD CONECTADO A API REST)                      |
|                | [ Buscar atleta... ]  [ Filtro: Todos los Roles v ]  [ (Refrescar) ]         |
+----------------+------------------------------------------------------------------------------+
```

## 6.2 Alternador de Modo Visual (Modo Oscuro vs. Modo Claro)

KINETIX incluye soporte nativo para dos temas cromáticos:
* **Modo Oscuro (Por Defecto)**: Fondo `#0b0d0f`, tarjetas en gris grafito `#17181c` y textos en blanco de alta legibilidad. Ideal para reducir la fatiga visual en ambientes con iluminación tenue.
* **Modo Claro**: Fondo gris suave `#f8fafc`, tarjetas blancas y textos en alto contraste.
* **Activación**: Haga clic sobre el botón circular con el ícono de sol/luna ubicado en la esquina superior derecha del encabezado principal o en el panel de configuración.

## 6.3 Métricas KPI en Tiempo Real

El panel superior presenta tres tarjetas clave de diagnóstico empresarial:
1. **INGRESOS TOTALES**: Informa la suma consolidada de ventas y suscripciones vigentes expresada en Pesos Colombianos:
   $$\mathbf{\$ 4.850.000\text{ COP}}$$
   Incluye una curva gráfica de tendencia (*sparkline*) indicando un crecimiento positivo del +12.5%.
2. **USUARIOS REGISTRADOS**: Muestra el total de atletas y entrenadores dados de alta en el sistema (ej. `5`). Contiene un gráfico de barras proporcionales que refleja la afluencia semanal.
3. **MEMBRESÍAS POR VENCER**: Alerta al administrador con un distintivo ámbar sobre cuántos atletas tienen su suscripción a menos de 5 días de expirar, permitiendo accionar la cobranza preventiva.

## 6.4 Módulo Rápido de Registro de Pagos

Para asentar el pago de una mensualidad sin necesidad de navegar a pantallas externas:
1. En la parte superior derecha de la pantalla de inicio, haga clic en el botón rojo **"Registrar Pago"** (`#btn-open-payment-modal`).
2. Se desplegará el modal interactivo de cobro:

```
+----------------------------------------------------------+
|                   REGISTRAR PAGO (COP)                   |
+----------------------------------------------------------+
| SELECCIONAR ATLETA:                                      |
| [ Carlos Rodríguez (usr-002)                          v] |
|                                                          |
| MONTO PAGO ($ COP):                                      |
| [ 95000                                                ] |
|                                                          |
| PLAN SUSCRITO:                                           |
| [ Pro Performance (Mensual)                           v] |
|                                                          |
|         [ Cancelar ]             [ Confirmar Pago ]      |
+----------------------------------------------------------+
```

3. Seleccione el atleta en la lista desplegable.
4. Digite el valor recibido en pesos colombianos (valor sugerido por defecto: `$ 95.000 COP`).
5. Haga clic en **"Confirmar Pago"**.
6. El sistema desplegará la notificación:
   `✅ Pago de $ 95.000 COP registrado exitosamente para Carlos Rodríguez (Pro Performance).`
7. La tabla de usuarios y las métricas se sincronizarán inmediatamente.

---

# CAPÍTULO VI: MANUAL DE USUARIO - MÓDULO DE GESTIÓN DE USUARIOS Y ATLETAS (CRUD)

## 7.1 Descripción General del Módulo

Ubicado en el panel principal de inicio, este módulo permite a la administración del gimnasio realizar el ciclo completo de vida de un atleta o entrenador: Registro, Búsqueda, Modificación de Datos y Eliminación.

## 7.2 Exploración de la Tabla Interactiva de Atletas

La tabla organiza la información en cinco columnas estandarizadas:
* **USUARIO / ATLETA**: Muestra un avatar circular generado dinámicamente con las iniciales del nombre (ej. `CR` para Carlos Rodríguez), el nombre completo en negrita y el correo electrónico en subtítulo gris.
* **PLAN / ROL**: Nombre del plan suscrito y rol del usuario (`client` o `admin`).
* **ESTADO**: Píldora de estado cromática:
  * Verde (`• ACTIVO`): Membresía al día.
  * Naranja (`• POR VENCER`): Requiere renovación inmediata.
  * Rojo (`• VENCIDO`): Membresía caducada.
* **CONTACTO**: Número telefónico celular registrado.
* **ACCIONES CRUD**: Botones de acción directa: **Editar**, **Borrar** y botón verde de **WhatsApp**.

## 7.3 Filtro Avanzado por Rol y Buscador Multicriterio

Para localizar un atleta entre cientos de registros en menos de un segundo:
1. **Filtro por Rol**: Utilice la lista desplegable superior:
   * *Todos los Roles*: Muestra la totalidad de usuarios.
   * *Atletas / Clientes*: Muestra únicamente los miembros inscritos.
   * *Coaches / Admins*: Muestra el cuerpo técnico y administradores.
2. **Buscador Predictivo**: En el campo de texto `Buscar usuario...`, escriba cualquier término. El sistema busca simultáneamente por:
   * Nombre completo (ej. `"Mariana"`, `"Carlos"`).
   * Dirección de correo electrónico (ej. `"gmail.com"`, `"kinetix.com"`).
   * Teléfono de contacto (ej. `"310"`, `"300"`).
   * Rol o alias (ej. `"coach"`, `"admin"`, `"cliente"`).
   * Estado de la suscripción (ej. `"activo"`, `"vencido"`, `"expiring"`).

## 7.4 Creación de un Nuevo Usuario (Operación POST Paso a Paso)

```
[Inicio] -> Botón [+ Nuevo Usuario] -> Completar Formulario -> [Guardar Usuario] -> API REST -> DB
```

### Procedimiento detallado:
1. Haga clic en el botón con borde **"+ Nuevo Usuario"** (`#btn-open-user-modal`).
2. Se abrirá el modal flotante **"Registrar Nuevo Usuario"**:

```
+--------------------------------------------------------------------+
|                     REGISTRAR NUEVO USUARIO                        |
+--------------------------------------------------------------------+
| NOMBRE COMPLETO (*):                                               |
| [ Laura Marcela Fernández                                        ] |
|                                                                    |
| CORREO ELECTRÓNICO (*):                                            |
| [ laura.f@kinetix.com                                            ] |
|                                                                    |
| CONTRASEÑA DE ACCESO (*):                                          |
| [ **********                                                     ] |
|                                                                    |
| ROL DE USUARIO:                          ESTADO DE MEMBRESÍA:      |
| [ Atleta / Cliente          v ]          [ Activo             v ]  |
|                                                                    |
| PLAN DE MEMBRESÍA:                       TELÉFONO / WHATSAPP:      |
| [ Pro Performance           v ]          [ +573109876543         ] |
|                                                                    |
|           [ Cancelar ]                 [ Guardar Usuario ]         |
+--------------------------------------------------------------------+
```

3. Ingrese los datos obligatorios marcados con asterisco (*).
4. Seleccione el plan suscrito (ej. *Pro Performance*, *Elite Prep*, *Base Access* o *VIP Total*).
5. Ingrese el número telefónico incluyendo indicativo o celular directo a 10 dígitos.
6. Haga clic en **"Guardar Usuario"**.
7. El cliente POO enviará una petición asíncrona `POST /api/users`.
8. Al confirmarse el almacenamiento, el sistema mostrará la notificación:
   `✅ Usuario Laura Marcela Fernández creado exitosamente.`
9. El modal se cerrará automáticamente y la tabla presentará la nueva fila de inmediato.

## 7.5 Edición y Actualización de Fichas de Usuario (Operación PUT Paso a Paso)

1. En la fila del atleta que desea modificar, haga clic en el botón con ícono de lápiz **"Editar"**.
2. El modal se abrirá con el título dinámico `Editar Usuario: [Nombre]` y los campos vendrán precargados con los valores actuales.
3. El campo de contraseña se ocultará automáticamente para preservar la seguridad de la credencial existente.
4. Modifique los campos necesarios (por ejemplo, cambiar el estado de *Vencido* a *Activo* tras una renovación o actualizar el número de celular).
5. Haga clic en **"Guardar Usuario"**.
6. El cliente POO ejecutará la petición `PUT /api/users/:id`.
7. El sistema alertará: `✅ Usuario [Nombre] actualizado correctamente.` y refrescará la vista.

## 7.6 Eliminación Segura de Registros (Operación DELETE)

1. En la fila del usuario a eliminar, haga clic en el botón rojo con ícono de papelera **"Borrar"**.
2. Se desplegará un cuadro de diálogo nativo de confirmación:
   `¿Estás seguro de que deseas eliminar permanentemente a [Nombre]?`
3. Si pulsa **Cancelar**, la operación se aborta sin afectar la base de datos.
4. Si pulsa **Aceptar**, se envía la petición `DELETE /api/users/:id`.
5. El servidor removerá el registro del archivo `kinetix_db.json` y responderá con código HTTP 200.
6. El sistema informará: `✅ Usuario [Nombre] eliminado con éxito.` y descontará la cifra del KPI de usuarios.

## 7.7 Integración Directa con WhatsApp

En la columna de acciones de cada fila, se dispone de un botón circular con el ícono de mensaje de WhatsApp:
1. Haga clic sobre el botón de chat del atleta.
2. El sistema sanitiza el número telefónico, retirando espacios y caracteres especiales.
3. Se abre automáticamente una pestaña hacia la API web de WhatsApp (`https://wa.me/57...`) con el mensaje precargado:
   `"Hola [Nombre], confirmamos la renovación de tu membresía KINETIX. ¡Gracias por entrenar con nosotros! 🏋️‍♂️"`
4. Esto ahorra tiempo operativo al entrenador, profesionalizando la atención al cliente.

---

# CAPÍTULO VII: MANUAL DE USUARIO - MÓDULO DE SERVICIOS Y PLANES DE MEMBRESÍA (CRUD)

## 8.1 Descripción General del Catálogo Comercial

Al seleccionar **"Servicios"** en la barra de navegación lateral, el usuario accede a la vitrina comercial de KINETIX. En este módulo, el gimnasio define sus tarifas oficiales en **Pesos Colombianos (COP)**, sus periodos de facturación y las características de cada plan.

## 8.2 Estructura de las Tarjetas de Servicio

Cada servicio se renderiza como una tarjeta tridimensional con el siguiente esquema:

```
+-----------------------------------------------------------+
| [ MEMBRESÍA MENSUAL ]                      ● ACTIVO       |
|                                                           |
| Pro Performance                                           |
|                                                           |
| $ 95.000 COP / 30 Días                                    |
|                                                           |
| Acceso ilimitado a zona de pesas, cardio y clases         |
| grupales guiadas.                                         |
|                                                           |
|           [ Editar Plan ]          [ Eliminar Plan ]      |
+-----------------------------------------------------------+
```

### Catálogo Oficial de Precios en Pesos Colombianos (COP):
* **Pro Performance**: `$ 95.000 COP` / Vigencia: 30 Días (Mensual).
* **Elite Prep**: `$ 250.000 COP` / Vigencia: 90 Días (Trimestral).
* **Base Access**: `$ 65.000 COP` / Vigencia: 30 Días (Pase Básico Valle).
* **Sesión Personalizada Coach**: `$ 40.000 COP` / Vigencia: Por Sesión.
* **Plan Semestral VIP**: `$ 480.000 COP` / Vigencia: 180 Días (Semestral).

## 8.3 Creación de un Nuevo Servicio o Membresía (Operación POST)

1. En la parte superior derecha de la vista de Servicios, haga clic en el botón rojo **"+ Nuevo Servicio"** (`#btn-open-service-modal`).
2. Se abrirá el modal de configuración de planes:

```
+--------------------------------------------------------------------+
|                   REGISTRAR NUEVO SERVICIO / PLAN                  |
+--------------------------------------------------------------------+
| NOMBRE DEL SERVICIO / PLAN (*):                                    |
| [ Black Pass Anual Todo Incluido                                 ] |
|                                                                    |
| TIPO DE SERVICIO:                        PRECIO ($ COP) (*):       |
| [ Membresía Anual           v ]          [ 890000                ] |
|                                                                    |
| DURACIÓN / PERIODO (*):                  ESTADO:                   |
| [ 365 Días                    ]          [ Activo             v ]  |
|                                                                    |
| DESCRIPCIÓN Y BENEFICIOS:                                          |
| [ Acceso VIP total las 24 horas, casillero privado y nutrición.  ] |
|                                                                    |
|           [ Cancelar ]                 [ Guardar Servicio ]        |
+--------------------------------------------------------------------+
```

3. Ingrese el nombre comercial y seleccione el tipo de plan.
4. Especifique el valor en Pesos Colombianos sin puntos ni comas (ej. `890000`).
5. Ingrese el periodo de días de cobertura.
6. Haga clic en **"Guardar Servicio"**.
7. El sistema ejecutará `POST /api/services` y desplegará:
   `✅ Servicio "Black Pass Anual Todo Incluido" creado exitosamente.`

## 8.4 Edición de Tarifas y Periodos (Operación PUT)

1. En la tarjeta del plan que requiera ajuste de tarifa o cambio de beneficios, pulse en **"Editar"**.
2. El modal cargará los datos existentes permitiendo modificar el precio en COP, el nombre o alternar el estado a *Inactivo*.
3. Pulse en **"Guardar Servicio"**.
4. Se despachará `PUT /api/services/:id` y el precio se actualizará con el formato colombiano correspondiente: `$ 890.000 COP`.

## 8.5 Eliminación de Planes Descontinuados (Operación DELETE)

1. Haga clic en el botón **"Eliminar"** de la tarjeta del plan respectivo.
2. Confirme la advertencia de borrado:
   `¿Estás seguro de que deseas eliminar el servicio "[Nombre]" del catálogo?`
3. Al aceptar, la API REST ejecutará `DELETE /api/services/:id`, removiendo el servicio de la persistencia y actualizando la cuadrícula de forma inmediata.

---

# CAPÍTULO VIII: MANUAL DE USUARIO - MÓDULO DE BIOMETRÍA Y VALORACIÓN FÍSICA

## 9.1 Propósito del Módulo Biométrico

Ubicado en la pestaña **"Biometría"**, este módulo faculta a atletas y entrenadores para realizar diagnósticos antropométricos rápidos mediante el estándar internacional del **Índice de Masa Corporal (IMC)** avalado por la Organización Mundial de la Salud (OMS).

## 9.2 Formulario de Captura Antropométrica

El atleta o entrenador debe suministrar dos magnitudes corporales básicas:
1. **Peso Corporal**: Expresado en kilogramos con decimales (ej. `74.5 kg`).
2. **Estatura**: Expresada en centímetros enteros (ej. `175 cm`).

```
+---------------------------------------------------------------+
|                    REGISTRO BIOMÉTRICO                        |
|                                                               |
| Peso Actual (kg):                 Estatura (cm):              |
| [ 74.5                          ] [ 175                     ] |
|                                                               |
|                  [ CALCULAR Y GUARDAR ]                       |
|                                                               |
| DIAGNÓSTICO RESULTANTE:                                       |
| IMC Calculado:  24.3  |  Categoría:  [ NORMAL ]               |
|                                                               |
| Espectro Visual:                                              |
| [ Bajo Peso |     NORMAL      | Sobrepeso | Obesidad ]        |
|                   ▲ (Puntero en 45%)                          |
+---------------------------------------------------------------+
```

## 9.3 Algoritmo de Cálculo y Fórmulas Matemáticas

La aplicación ejecuta la conversión de estatura a metros y aplica la fórmula cuadrática:
$$\text{Estatura en metros } (h) = \frac{\text{Estatura en cm}}{100}$$
$$\text{IMC} = \frac{\text{Peso en kg}}{h^2}$$

### Escala de Categorización Clínica y Posicionamiento del Puntero:

| Rango de IMC ($kg/m^2$) | Clasificación Diagnóstica | Color de Alerta | Posición del Puntero Visual |
|---|---|:---:|:---:|
| Menor a 18.5 | **Bajo Peso** | Azul Celeste | 15% (Extremo izquierdo) |
| Entre 18.5 y 24.9 | **Normal (Saludable)** | Verde Esmeralda | 45% (Zona central óptima) |
| Entre 25.0 y 29.9 | **Sobrepeso** | Naranja Ámbar | 75% (Zona de atención) |
| Igual o mayor a 30.0 | **Obesidad** | Rojo Kinetix | 95% (Zona de riesgo) |

Al pulsar **"Calcular y Guardar"**, el puntero gráfico `#imc-pointer` se desplaza con animación fluida hacia el sector exacto de la barra cromática y se emite la notificación:
`✅ Registro guardado. Tu IMC calculado es 24.3 (Normal).`

---

# CAPÍTULO IX: MANUAL DE USUARIO - BIBLIOTECA DE EJERCICIOS Y SEGUIMIENTO DE RUTINAS

## 10.1 Exploración Visual del Catálogo de Ejercicios

Al pulsar en **"Biblioteca de Ejercicios"**, la aplicación consume el endpoint `GET /api/exercises` para desplegar un catálogo interactivo con fotografías ilustrativas, etiquetas anatómicas y recomendaciones técnicas.

```
+---------------------------------------------------------------------------------------+
| BIBLIOTECA DE EJERCICIOS KINETIX                                                      |
| [ Buscar ejercicio... ]      [ Grupo Muscular: Todos v ]       [ (Recargar API) ]     |
+---------------------------------------------------------------------------------------+
|  +---------------------------+  +---------------------------+  +--------------------+ |
|  | [IMAGEN FOTOGRÁFICA]      |  | [IMAGEN FOTOGRÁFICA]      |  | [IMAGEN FOTO]      | |
|  | Tag: PECHO                |  | Tag: ESPALDA              |  | Tag: PIERNAS       | |
|  | Press de Banca con Barra  |  | Dominadas Pronadas        |  | Sentadilla Trasera | |
|  | Multiarticular pectoral.  |  | Amplitud dorsal cuerpo.   |  | Fuerza cuadriceps. | |
|  | • BARRA • FUERZA          |  | • PESO CORPORAL • HIPERT. |  | • BARRA • POTENCIA | |
|  +---------------------------+  +---------------------------+  +--------------------+ |
+---------------------------------------------------------------------------------------+
```

## 10.2 Filtros por Grupo Muscular

La lista desplegable superior permite aislar de inmediato ejercicios específicos:
* **Pecho (`chest`)**: Press de banca plano, declinado, aperturas con mancuernas.
* **Espalda (`back`)**: Dominadas pronadas, remo con barra, jalón al pecho.
* **Piernas (`legs`)**: Sentadilla libre trasera, prensa de piernas, zancadas.
* **Hombros / Brazos (`arms`)**: Press militar, elevaciones laterales, curl de bíceps.

## 10.3 Planificador y Checklist de Entrenamiento Diario

En la pestaña **"Planificador de Rutinas"**, el atleta dispone de una lista de verificación diaria con casillas interactivas (`checkbox`):
1. Cada ejercicio asignado cuenta con su casilla de marcado al culminar las series programadas.
2. Al terminar la sesión, el atleta hace clic en el botón rojo **"Finalizar Entrenamiento"** (`#btn-start-workout`).
3. El sistema contabiliza las casillas activas y emite la felicitación:
   `🏆 ¡Entrenamiento completado! Registraste 4 de 4 ejercicios finalizados.`

---

# CAPÍTULO X: MANUAL DE USUARIO - PWA Y VISTA MÓVIL PARA ATLETAS

## 11.1 Experiencia Móvil Progresiva (PWA Ready)

KINETIX fue construida bajo la filosofía *Mobile First*, asegurando que la interfaz sea plenamente operativa desde navegadores móviles en smartphones Android y iPhone.

## 11.2 Carnet Digital del Atleta

En la sección **"Atletas / PWA"**, el cliente del gimnasio puede consultar su ficha digital personalizada:
* **Insignia de Membresía**: Muestra el nombre del plan activo (ej. *Pro Performance*).
* **Días Restantes de Acceso**: Contador regresivo para la próxima fecha de corte.
* **Código de Atleta**: Identificador alfanumérico para ingreso rápido por torniquetes o recepción.
* **Registro de Asistencias**: Histórico de accesos semanales.

---

# CAPÍTULO XI: GUÍA DE MENSAJES DEL SISTEMA, ALERTAS Y GESTIÓN DE ERRORES

## 12.1 Tipología de Alertas en KINETIX

La plataforma utiliza un lenguaje visual claro y no invasivo para guiar al usuario:

| Icono | Tipo de Mensaje | Ejemplo de Notificación | Causa / Acción Requerida |
|:---:|---|---|---|
| ✅ | **Éxito / Confirmación** | `✅ Usuario Laura Fernández creado exitosamente.` | La operación en base de datos se ejecutó a satisfacción. |
| ⚠️ | **Advertencia de Validación** | `⚠️ Por favor ingresa un precio válido.` | El usuario omitió un campo numérico obligatorio o ingresó texto no válido. |
| ❌ | **Error Operativo** | `❌ Este correo electrónico ya está registrado.` | Conflicto de unicidad en la base de datos (clave duplicada). |
| 🔓 | **Autenticación Exitosa** | `🔓 Sesión iniciada como Coach / Admin.` | Acceso autorizado al sistema tras verificar credenciales. |
| 🏆 | **Logro / Rutina** | `🏆 ¡Entrenamiento completado!` | El atleta completó las series marcadas en su checklist. |

## 12.2 Códigos de Estado HTTP de la API REST

Para el personal técnico, la API responde con códigos estandarizados RFC:

* **`200 OK`**: Petición de lectura (`GET`), actualización (`PUT`) o eliminación (`DELETE`) exitosa.
* **`201 Created`**: Creación exitosa de un nuevo recurso (`POST /api/users` o `POST /api/services`).
* **`400 Bad Request`**: Parámetros faltantes en el cuerpo de la petición (JSON incompleto).
* **`401 Unauthorized`**: Contraseña o correo erróneo en el login de acceso.
* **`404 Not Found`**: El ID del usuario o servicio solicitado no existe en la base de datos.
* **`500 Internal Server Error`**: Falla inesperada en el servidor o archivo de persistencia bloqueado.

## 12.3 Preguntas Frecuentes (FAQ) y Solución de Problemas

### 1. El servidor arrojó el error `Error: listen EADDRINUSE: address already in use :::3000`
* **Causa**: Ya existe una instancia previa de Node.js ejecutándose en segundo plano en el puerto 3000.
* **Solución**: Cierre las ventanas de terminal previas o ejecute en PowerShell:
  `Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force` y reinicie con `npm start`.

### 2. Creé un usuario pero no lo encuentro en la tabla de inicio
* **Causa**: Puede tener un filtro activo por rol o texto de búsqueda en la barra superior.
* **Solución**: Limpie el campo de búsqueda de texto y asegúrese de que el selector de rol esté en **"Todos los Roles"**.

### 3. ¿Cómo cambio los precios de dólares a pesos colombianos?
* **Causa**: Todas las versiones a partir de la v1.0.0 operan exclusivamente en Pesos Colombianos (`COP`).
* **Solución**: Si requiere editar un precio antiguo, pulse en **"Editar"** sobre la tarjeta del servicio en la pantalla de Servicios e ingrese el valor en COP (ej. `95000`).

---

# CAPÍTULO XII: MANTENIMIENTO, SEGURIDAD Y RESPALDOS DEL SISTEMA

## 13.1 Políticas de Respaldo de la Base de Datos

La base de datos completa de KINETIX reside en un único archivo JSON:
`Kinetix_App/db/kinetix_db.json`

### Procedimiento de Respaldo Manual (Backup):
1. Detenga momentáneamente el servidor pulsando `Ctrl + C` en la terminal.
2. Copie el archivo `kinetix_db.json` y renómbrelo con la fecha actual, por ejemplo:
   `kinetix_db_backup_2026_10_18.json`
3. Almacene la copia en una unidad externa, servicio en la nube o repositorio seguro.

## 13.2 Restauración de Fábrica (Reset a Datos Iniciales)

Si por error se borran datos críticos durante una sesión de prueba y se desea volver a la configuración inicial:
1. Abra el archivo `db/database.js`.
2. El sistema cuenta con la función `initDB()`, que si detecta la ausencia del archivo `kinetix_db.json`, lo regenera inmediatamente con los usuarios semilla (`Coach Alex`, `Carlos Rodríguez`, etc.) y los planes oficiales en pesos colombianos.
3. Para forzar la restauración, simplemente elimine `db/kinetix_db.json` y ejecute `npm start`.

---

# GLOSARIO DE TÉRMINOS TÉCNICOS Y FUNCIONALES

* **API (Application Programming Interface)**: Interfaz de programación que permite la comunicación estandarizada entre el frontend web y el backend en Node.js mediante peticiones HTTP.
* **Asíncrono (Async / Await)**: Mecanismo de JavaScript que permite ejecutar operaciones demoradas (como consultas de red o I/O) sin congelar la interfaz de usuario.
* **CRUD**: Acrónimo en inglés de las cuatro operaciones fundamentales sobre datos persistentes: *Create* (Crear), *Read* (Consultar), *Update* (Actualizar) y *Delete* (Eliminar).
* **Endpoint**: Dirección URL específica expuesta por el servidor para realizar una acción de la API (ejemplo: `/api/users`).
* **Hash Criptográfico**: Función unidireccional que convierte una entrada de texto (como una contraseña) en una cadena alfanumérica de longitud fija (SHA-256), imposible de revertir.
* **IMC (Índice de Masa Corporal)**: Razón matemática entre la masa corporal y el cuadrado de la estatura, utilizada como indicador del estado nutricional.
* **JSON (JavaScript Object Notation)**: Formato ligero de intercambio de datos basado en texto plano, ampliamente legible tanto por humanos como por computadores.
* **KPI (Key Performance Indicator)**: Indicador clave de rendimiento que refleja el éxito comercial o la actividad operativa del negocio.
* **POO (Programación Orientada a Objetos)**: Paradigma de desarrollo de software estructurado en clases, objetos, encapsulamiento y métodos para modelar problemas del mundo real.
* **PWA (Progressive Web App)**: Aplicación web que incorpora capacidades de aplicaciones nativas, como diseño responsivo, almacenamiento local y acceso ágil en dispositivos móviles.
* **REST (Representational State Transfer)**: Estilo de arquitectura de software para sistemas hipermedia distribuidos que se fundamenta en verbos HTTP (`GET`, `POST`, `PUT`, `DELETE`).

---

# CONCLUSIONES Y RECOMENDACIONES FINALES

1. **Cumplimiento Integral de la Evidencia**: El presente manual compila de forma exhaustiva tanto la documentación técnica arquitectónica como los manuales operacionales de usuario para los perfiles de Administrador y Atleta de la aplicación **KINETIX**, dando estricto cumplimiento a los lineamientos de la evidencia **GA5-220501096-AA1-EV01**.
2. **Robustez y Usabilidad Demostrada**: El software KINETIX no es una maqueta conceptual, sino una aplicación web plenamente funcional construida en JavaScript ES6 con POO, conectada a una API REST en Node.js y validada mediante 51 pruebas automatizadas con 100% de éxito.
3. **Localización Exitosa a la Realidad Colombiana**: La adecuación de todos los módulos comerciales, tarjetas KPI y formularios a **Pesos Colombianos (COP)** garantiza una experiencia de usuario idónea para los gimnasios de nuestro entorno nacional.
4. **Recomendación de Escalabilidad**: Para versiones futuras (v2.0), se recomienda la migración del motor de persistencia desde JSON plano hacia un motor relacional formal (como PostgreSQL o MySQL) y la integración de pasarelas de pago virtuales (como Wompi o PSE) mediante webhooks.

---
```
                           FIN DEL MANUAL DE USUARIO
                  KINETIX - TECNOLOGÍA EN DESARROLLO DE SOFTWARE
                                   SENA 2026
```
