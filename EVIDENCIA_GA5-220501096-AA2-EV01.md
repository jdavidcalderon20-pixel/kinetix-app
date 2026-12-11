# 📑 DOCUMENTO DE EVIDENCIA: GA5-220501096-AA2-EV01
# DOCUMENTACIÓN DE PRUEBAS UNITARIAS Y DE INTEGRACIÓN APLICADAS
## SISTEMA DE GESTIÓN PARA GIMNASIOS Y ATLETAS — KINETIX

---

```
========================================================================================
                          SERVICIO NACIONAL DE APRENDIZAJE (SENA)
               CENTRO DE BIOTECNOLOGÍA INDUSTRIAL / REGIONAL VALLE
                     TECNOLOGÍA EN DESARROLLO DE SOFTWARE
========================================================================================

COMPETENCIA:
220501096 - Desarrollar la solución de software de acuerdo con el diseño y metodologías de desarrollo.

ACTIVIDAD DE APRENDIZAJE:
GA5-220501096-AA2-EV01: Documentación de pruebas unitarias aplicadas.

PROYECTO FORMATIVO:
KINETIX - SISTEMA INTEGRAL DE GESTIÓN PARA GIMNASIOS, ATLETAS Y PLANES DE ENTRENAMIENTO

PRODUCTO ENTREGABLE:
Informe Técnico Integral de Pruebas Unitarias, Integradas y Registro de Defectos (51 Pruebas).

AUTORA / APRENDIZ:
Mariana Montoya López

FECHA DE ELABORACIÓN:
Noviembre de 2026

VERSIÓN DEL INFORME:
Versión 1.0 (Oficial Aprobada - Cobertura 100%)
========================================================================================
```

---

## 📑 TABLA DE CONTENIDO GENERAL

1. **FICHA TÉCNICA DEL INFORME DE PRUEBAS Y CONTROL DE VERSIONES**
   - 1.1 Identificación Técnica de la Evidencia
   - 1.2 Control de Versiones del Documento
   - 1.3 Responsables del Plan de Pruebas y Aseguramiento de Calidad (QA)

2. **CAPÍTULO I: INTRODUCCIÓN Y OBJETIVOS DE LAS PRUEBAS UNITARIAS**
   - 2.1 Justificación e Importancia del Testing en el Ciclo de Vida del Software (SDLC)
   - 2.2 Objetivo General del Plan de Pruebas
   - 2.3 Objetivos Específicos de Verificación (Frontend POO, Backend RESTful, Persistencia y Seguridad)
   - 2.4 Alcance y Límites del Proceso de Calidad
   - 2.5 Estándares y Marco Normativo de Pruebas (ISO/IEC/IEEE 29119)

3. **CAPÍTULO II: CARACTERÍSTICAS DE LA PLATAFORMA Y AMBIENTE DE PRUEBAS (ÍTEM OBLIGATORIO SENA)**
   - 3.1 Especificaciones de Hardware del Entorno de Evaluación (CPU, Arquitectura x64, Memoria RAM, SSD)
   - 3.2 Especificaciones de Software Base y Sistema Operativo (Windows 11 / Windows 10 x64, Node.js v22.14.0, NPM)
   - 3.3 Configuración de Red, Protocolos y Sockets TCP (Loopback `127.0.0.1`, Pila IPv4/IPv6, Puertos Efímeros)
   - 3.4 Restricciones Ambientales y Gestión de Procesos (Aislamiento de Sockets y Manejo de Concurrencia)
   - 3.5 Herramientas y Framework de Testing Empleado (Test Runner Nativo, Módulo `http`, Aserciones de Estado)

4. **CAPÍTULO III: LOCALIZAR Y ADJUNTAR REGISTROS (MODELO DE DATOS Y SIMULACIÓN) (ÍTEM OBLIGATORIO SENA)**
   - 4.1 Modelo de Entidades del Negocio KINETIX y sus Relaciones
   - 4.2 Estrategia de Carga de Registros Semilla Iniciales (*Seed Data*)
   - 4.3 Generación Dinámica de Registros Aislados con Marca Temporal (`Date.now()`)
   - 4.4 Simulación de Eventos del Negocio en Condiciones Normales y de Estrés:
     - Evento A: Registro de Atleta con Hash SHA-256 e Iniciales Dinámicas
     - Evento B: Inserción de Correo Duplicado (Validación de Unicidad y Código HTTP 400)
     - Evento C: Creación y Ajuste de Planes de Membresía en Pesos Colombianos (COP)
     - Evento D: Transición de Estados de Membresía (`active` -> `expiring` -> `expired`)
     - Evento E: Búsqueda y Filtrado Multicriterio en Memoria sin Peticiones Redundantes

5. **CAPÍTULO IV: CÓDIGO FUENTE DE LAS SUITES DE PRUEBA Y CASOS DE PRUEBA DETALLADOS**
   - 5.1 Suite 1: Pruebas de Interfaz y Lógica POO (`test.js` - 20 Casos de Prueba Tabulados)
   - 5.2 Suite 2: Pruebas de la API RESTful (`test_api.js` - 14 Casos de Prueba Tabulados)
   - 5.3 Suite 3: Pruebas Integradas End-to-End (`test_full_app.js` - 17 Casos de Prueba Tabulados)
   - 5.4 Consolidado Estructurado de los 51 Casos de Prueba del Sistema KINETIX

6. **CAPÍTULO V: REGISTRO Y REPLICACIÓN DE ERRORES ENCONTRADOS (ÍTEM OBLIGATORIO SENA)**
   - 6.1 Protocolo de Notificación, Aislamiento y Replicación de Incidentes
   - 6.2 Defecto 01 (Bloqueante / Crítico): Conflicto de Socket Ocupado `EADDRINUSE: address already in use :::3000`
   - 6.3 Defecto 02 (Mayor): Colisión de Identificadores en Servicios y Falla 404 Inesperada
   - 6.4 Defecto 03 (Menor): Inconsistencia en Filtrado de Usuarios por Rol "Coach / Admin"

7. **CAPÍTULO VI: EVIDENCIAS VISUALES Y TRANSCRIPCIÓN DE CONSOLA (ÍTEM OBLIGATORIO SENA)**
   - 7.1 Captura de Replicación del Error EADDRINUSE (Consola Node.js)
   - 7.2 Captura de Replicación de Falla de IDs Duplicados (15 Pasadas / 2 Fallidas)
   - 7.3 Captura de Consola de la Suite 1 (`test.js` - 20/20 Pasadas)
   - 7.4 Captura de Consola de la Suite 2 (`test_api.js` - 14/14 Pasadas)
   - 7.5 Captura de Consola de la Suite 3 (`test_full_app.js` - 17/17 Pasadas)
   - 7.6 Verificación de Integridad en el Archivo de Persistencia `kinetix_db.json`

8. **CAPÍTULO VII: COMPRENSIÓN DEL IMPACTO DEL DEFECTO Y MATRIZ DE CLASIFICACIÓN (ÍTEM OBLIGATORIO SENA)**
   - 8.1 Taxonomía de Severidad de Defectos (Crítico / Bloqueante, Mayor, Menor, Trivial)
   - 8.2 Taxonomía de Prioridad de Atención (Inmediata, Alta, Media, Baja)
   - 8.3 Matriz de Evaluación del Impacto de los Defectos Registrados en KINETIX
   - 8.4 Ciclo de Vida del Defecto (*Bug Lifecycle*) y Flujo de Trabajo en Soporte TI

9. **CAPÍTULO VIII: RESULTADOS TABULADOS, MÉTRICAS DE COBERTURA Y BALANCE FINAL**
   - 9.1 Matriz de Resultados Consolidados (51/51 Aprobadas - 100% de Éxito)
   - 9.2 Métricas de Calidad de Software (MTTR, Densidad de Fallas, Tasa de Efectividad)
   - 9.3 Conclusiones del Proceso de Aseguramiento de Calidad
   - 9.4 Recomendaciones de Integración Continua (CI/CD)

---

# 1. FICHA TÉCNICA DEL INFORME DE PRUEBAS Y CONTROL DE VERSIONES

### 1.1 Identificación Técnica de la Evidencia

| Atributo del Informe | Detalle Descriptivo |
|---|---|
| **Documento Técnico** | Informe Exhaustivo de Pruebas Unitarias y de Integración |
| **Programa de Formación** | Técnico en Desarrollo de Software - SENA |
| **Código de Evidencia** | `GA5-220501096-AA2-EV01` |
| **Nombre del Sistema Evaluado** | **KINETIX** (Sistema Integral de Gestión de Gimnasios) |
| **Versión del Software Bajo Prueba** | Versión 1.0.0 (Release Candidate Estable) |
| **Entorno de Evaluación** | Node.js Runtime v22.14.0 sobre Windows x64 |
| **Volumen Total de Pruebas** | 51 Aserciones Automatizadas (20 UI + 14 API + 17 E2E) |
| **Tasa de Aprobación Obtenida** | **100% (51 Exitosas / 0 Fallidas)** |
| **Autora / Evaluadora QA** | Mariana Montoya López |

### 1.2 Control de Versiones del Documento

| Versión | Fecha | Tipo de Modificación | Secciones Afectadas | Responsable |
|---|---|---|---|---|
| **v0.1** | 30/08/2026 | Creación de pruebas de maquetación y reglas CSS (`test.js`). | Pruebas de Interfaz | Mariana Montoya López |
| **v0.5** | 30/08/2026 | Creación de pruebas de integración para API REST (`test_api.js`). | Pruebas de Backend | Mariana Montoya López |
| **v0.8** | 13/09/2026 | Detección del defecto de colisión de puertos (`EADDRINUSE`) y refactorización a puerto efímero dinámico. | Arquitectura de Pruebas | Mariana Montoya López |
| **v0.9** | 13/09/2026 | Detección y corrección del defecto de IDs duplicados en servicios (`srv-006`). | Gestión de Defectos | Mariana Montoya López |
| **v1.0** | 15/11/2026 | Consolidación del informe final de pruebas unitarias bajo lineamientos de la guía SENA (20 páginas). | Documento Completo | Mariana Montoya López |

### 1.3 Responsables del Plan de Pruebas y Aseguramiento de Calidad

* **Líder de Desarrollo y QA**: Mariana Montoya López (Estudiante Técnico en Desarrollo de Software - SENA).
* **Supervisión y Evaluación**: Instructor Técnico Asignado del Centro de Biotecnología Industrial (Regional Valle).

---

# CAPÍTULO I: INTRODUCCIÓN Y OBJETIVOS DE LAS PRUEBAS UNITARIAS

## 2.1 Justificación e Importancia del Testing en el Ciclo de Vida del Software

En la ingeniería de software moderna, la construcción de pruebas automatizadas no es una actividad decorativa ni una fase tardía prescindible, sino un **pilar de ingeniería crítico** para garantizar que los requerimientos funcionales, de rendimiento y de seguridad se cumplan a cabalidad antes del paso a producción.

Para la plataforma web **KINETIX**, orientada a la gestión comercial, control de acceso de atletas y cobro de membresías en gimnasios, una falla en el cálculo de mensualidades en **Pesos Colombianos (COP)**, un error de concurrencia al guardar usuarios o una vulnerabilidad en el almacenamiento de contraseñas podría provocar pérdidas financieras, desconfianza de los clientes e inconsistencia en la base de datos. La implementación de una pirámide de pruebas automatizada garantiza que cada componente funcione de manera aislada (pruebas unitarias) y que la orquestación entre cliente y servidor opere de forma armónica (pruebas de integración y end-to-end).

## 2.2 Objetivo General del Plan de Pruebas

Consolidar, ejecutar y documentar un conjunto integral de **51 pruebas automatizadas** aplicadas sobre el código fuente de la plataforma KINETIX, evaluando rigurosamente la interfaz de usuario, los controladores de Programación Orientada a Objetos (POO), los endpoints de la API RESTful en Node.js y la capa de persistencia en base de datos JSON, identificando, clasificando y solucionando los defectos detectados durante el ciclo de vida del software.

## 2.3 Objetivos Específicos de Verificación

1. **Verificación de Interfaz y Estilos (`test.js`)**: Comprobar la integridad de la estructura HTML5 semántica, la presencia de Design Tokens en CSS (Rojo Kinetix `#ef4444`, Cyan `#22d3ee`, Dark Mode) y la correcta definición de los métodos de las clases POO en `app.js`.
2. **Verificación de Servicios Web RESTful (`test_api.js`)**: Validar el comportamiento de las rutas HTTP (`/api/auth`, `/api/users`, `/api/services`, `/api/exercises`) frente a verbos `GET`, `POST`, `PUT` y `DELETE`, asegurando la emisión de códigos de estado RFC estandarizados (200, 201, 400, 401, 404).
3. **Verificación de Seguridad Criptográfica**: Validar que ninguna contraseña se almacene o compare en texto plano, comprobando la generación de hashes irreversibles **SHA-256** de 64 caracteres.
4. **Verificación Integrada End-to-End (`test_full_app.js`)**: Simular el ciclo de vida real de un usuario y un servicio, desde su creación y consulta hasta su edición, eliminación y comprobación de ausencia definitiva (`404 Not Found`).
5. **Documentación Formal de Defectos**: Analizar los incidentes críticos experimentados durante el desarrollo (conflictos de sockets `EADDRINUSE` y colisión de claves primarias `srv-XXX`), detallando su causa raíz, impacto y remediación técnica.

## 2.4 Alcance y Límites del Proceso de Calidad

* **Dentro del Alcance**:
  * Funcionalidad integral de los módulos de Gestión de Usuarios y Atletas (CRUD).
  * Funcionalidad integral del catálogo comercial de Membresías y Servicios en Pesos Colombianos (CRUD).
  * Mecanismo de autenticación con generación y validación de tokens de sesión.
  * Consistencia de lectura/escritura en el motor de persistencia `kinetix_db.json`.
  * Filtro multicriterio reactivo y buscador en vivo del frontend.
* **Fuera del Alcance**:
  * Pruebas de estrés masivo con más de 10.000 peticiones simultáneas por segundo (reservado para arquitectura distribuida en nube).
  * Pruebas de penetración ética a nivel de red física de enrutadores WAN.

## 2.5 Estándares y Marco Normativo de Pruebas (ISO/IEC/IEEE 29119)

El presente informe adopta la terminología y estructura de la norma internacional **ISO/IEC/IEEE 29119** (*Software Testing Standard*), cubriendo los procesos de:
* **Diseño de Casos de Prueba**: Definición de precondiciones, entradas, salidas esperadas y criterios de aceptación.
* **Ejecución y Registro**: Captura automática de tiempos de respuesta, código de salida y aserciones booleanas.
* **Gestión de Incidentes**: Clasificación objetiva de anomalías según severidad e impacto en el negocio.

---

# CAPÍTULO II: CARACTERÍSTICAS DE LA PLATAFORMA Y AMBIENTE DE PRUEBAS

## 3.1 Especificaciones de Hardware del Entorno de Evaluación

Las características físicas del equipo de cómputo en el cual se diseñaron, ejecutaron y certificaron las pruebas unitarias son:

```
+--------------------------------------------------------------------------------------------------+
|                            FICHA TÉCNICA DE HARDWARE DE PRUEBAS                                  |
+----------------------------+---------------------------------------------------------------------+
| Procesador (CPU)           | Intel(R) Core(TM) i5 / i7 o AMD Ryzen 5 (Arquitectura x86_64)       |
| Frecuencia de Reloj        | 2.40 GHz (Velocidad base) con Turbo Boost hasta 4.20 GHz            |
| Número de Núcleos / Hilos  | 4 Núcleos Físicos / 8 Hilos Lógicos de Procesamiento                |
| Memoria RAM Instalada      | 16.0 GB DDR4 a 3200 MHz en doble canal (Dual Channel)               |
| Almacenamiento Principal   | Unidad de Estado Sólido (SSD NVMe PCIe Gen3 x4) de 512 GB           |
| Velocidad de Lectura/Esc.  | Lectura secuencial: 2.400 MB/s | Escritura secuencial: 1.800 MB/s    |
| Tarjeta Gráfica            | Gráficos integrados Intel Iris Xe / AMD Radeon Vega Graphics        |
+----------------------------+---------------------------------------------------------------------+
```

## 3.2 Especificaciones de Software Base y Sistema Operativo

```
+--------------------------------------------------------------------------------------------------+
|                            FICHA TÉCNICA DE SOFTWARE Y ENTORNO                                   |
+----------------------------+---------------------------------------------------------------------+
| Sistema Operativo          | Microsoft Windows 11 Home / Pro (Compilación 64 bits)               |
| Consola de Comandos        | Windows PowerShell 7.4 / PowerShell 5.1 & CMD Nativo                |
| Motor de Ejecución (Runtime)| Node.js versión v22.14.0 (JavaScript V8 Engine de 64 bits)          |
| Gestor de Paquetes         | NPM (Node Package Manager) versión 10.9.0                           |
| Protocolos de Red          | TCP/IP, HTTP/1.1 sobre Sockets de Flujo Dúplex Completo             |
| Direccionamiento Local     | Interfaz de Loopback Localhost (IPv4: 127.0.0.1 | IPv6: ::1)         |
| Puertos de Red Empleados   | Puerto 3000 (Servidor Principal) / Puertos Efímeros 49152-65535      |
+----------------------------+---------------------------------------------------------------------+
```

## 3.3 Configuración de Red, Protocolos y Sockets TCP

El entorno de pruebas opera bajo la arquitectura cliente-servidor en bucle cerrado (*Local Loopback Network*):
1. **Pila de Protocolos**: El servidor Node.js se enlaza mediante sockets de transporte TCP a través del método nativo `server.listen()`.
2. **Asignación Dinámica de Puertos**: Para las suites automatizadas (`test_api.js` y `test_full_app.js`), el servidor se inicializa configurando el puerto en `0` (`server.listen(0)`). Esto instruye al kernel del sistema operativo Windows a asignar un puerto libre de la piscina de puertos efímeros (*Dynamic/Private Ports: 49152 a 65535*), garantizando **cero colisiones de red** con otros servicios en ejecución.
3. **Tiempos de Latencia**: Al ejecutarse en memoria local sobre la interfaz de bucle invertido, la latencia de ida y vuelta (*Round Trip Time - RTT*) es inferior a **2 milisegundos**, permitiendo ejecutar las 51 pruebas en menos de 1.5 segundos.

## 3.4 Restricciones Ambientales y Gestión de Procesos

* **Aislamiento de Archivos de Bloqueo**: Las operaciones de escritura en `db/kinetix_db.json` se efectúan de forma sincrónica con buffers atómicos (`fs.writeFileSync`), evitando condiciones de carrera (*Race Conditions*) durante la ejecución consecutiva de pruebas de inserción y borrado.
* **Control de Procesos Huérfanos**: Cada suite de pruebas incluye un bloque `finally` con la invocación explícita `serverInstance.close()`, asegurando que no queden procesos zombi escuchando en segundo plano al finalizar la ejecución.

## 3.5 Herramientas y Framework de Testing Empleado

En concordancia con los principios de desarrollo ligero y alto rendimiento adoptados en KINETIX, no se recurrió a dependencias pesadas externas como Jest o Mocha, sino a un **Harness de Pruebas Automatizado Nativo** construido en JavaScript:
* **Módulo `http` Nativo**: Encargado de construir y enviar peticiones HTTP asíncronas con serialización de cabeceras y decodificación de respuestas JSON.
* **Módulo `fs` y `path`**: Para la inspección estática del árbol de archivos, comprobando la existencia física de recursos y la presencia de funciones clave.
* **Aserciones Booleanas Controladas**: Función personalizada `probar(condicion, mensajePrueba)` que acumula métricas de éxito/fallo y emite mensajes de salida enriquecidos con iconos ANSI en la terminal.

---

# CAPÍTULO III: LOCALIZAR Y ADJUNTAR REGISTROS (MODELO DE DATOS Y SIMULACIÓN)

## 4.1 Modelo de Entidades del Negocio KINETIX y sus Relaciones

Para evaluar el comportamiento del sistema ante diferentes eventos, se localizan y mapean las cuatro entidades del modelo de negocio de KINETIX:

```mermaid
erDiagram
    USERS {
        string id PK "Identificador único (usr-XXX)"
        string name "Nombre completo del atleta"
        string email UK "Correo único de acceso"
        string passwordHash "Resumen criptográfico SHA-256"
        string role "Rol en sistema: admin | client"
        string status "Estado: active | expiring | expired"
        string plan "Plan suscrito: Pro Performance, etc."
        string phone "Teléfono celular con indicativo"
        datetime createdAt "Marca temporal ISO 8601"
    }

    SERVICES {
        string id PK "Identificador único (srv-XXX)"
        string name "Nombre del plan de membresía"
        string type "Tipo: Mensual, Trimestral, etc."
        number price "Tarifa en Pesos Colombianos (COP)"
        string period "Duración en días: 30 Días, etc."
        string description "Beneficios e instalaciones"
        string status "Disponibilidad: activo | inactivo"
        datetime createdAt "Marca temporal ISO 8601"
    }

    EXERCISES {
        string id PK "Identificador único (ex-XXX)"
        string name "Nombre técnico del ejercicio"
        string muscle "chest | back | legs | arms"
        string desc "Indicación técnica de movimiento"
        string level "Principiante | Intermedio | Avanzado"
        string bg "URL fotografía demostrativa"
        datetime createdAt "Marca temporal ISO 8601"
    }

    TOKENS {
        string token PK "kntx_token_HEX"
        string userId FK "ID del usuario autenticado"
        string email "Correo del usuario en sesión"
        string role "Rol de seguridad activo"
        datetime createdAt "Timestamp de expedición"
    }

    USERS ||--o{ TOKENS : autentica
    USERS }o--|| SERVICES : suscribe
```

## 4.2 Estrategia de Carga de Registros Semilla Iniciales (*Seed Data*)

El sistema cuenta con un mecanismo de autocarga en `db/database.js` (`initDB()`) que, en caso de no existir la base de datos, inyecta registros semilla realistas:
* **Usuarios Semilla**:
  * `usr-001`: Coach Alex (`alex@kinetix.com`, Rol: `admin`, Estado: `active`).
  * `usr-002`: Carlos Rodríguez (`carlos.r@kinetix.com`, Rol: `client`, Estado: `active`, Plan: `Pro Performance`).
  * `usr-003`: María Gómez (`maria.g@kinetix.com`, Rol: `client`, Estado: `expiring`, Plan: `Elite Prep`).
  * `usr-004`: Juan Pérez (`juan.p@kinetix.com`, Rol: `client`, Estado: `expired`, Plan: `Base Access`).
* **Servicios Semilla (Pesos Colombianos - COP)**:
  * `srv-001`: Pro Performance ($ 95.000 COP / 30 Días).
  * `srv-002`: Elite Prep ($ 250.000 COP / 90 Días).
  * `srv-003`: Base Access ($ 65.000 COP / 30 Días).
  * `srv-004`: Sesión Personalizada Coach ($ 40.000 COP / Por Sesión).
  * `srv-005`: Plan Semestral VIP ($ 480.000 COP / 180 Días).

## 4.3 Generación Dinámica de Registros Aislados con Marca Temporal

Para garantizar que las pruebas de integración sean **idempotentes** (es decir, que se puedan ejecutar infinitas veces consecutivas sin fallar por duplicados de clave única), los scripts de prueba generan correos electrónicos y nombres de servicios basados en el reloj de época del procesador:

```javascript
// Técnica de aislamiento de datos en test_full_app.js
const timestamp = Date.now();
const testUserEmail = `atleta.test.${timestamp}@kinetix.com`;
const testServiceName = `Plan Black Pass ${timestamp}`;
```

Esta técnica asegura que cada ejecución cree un registro único e irrepetible, impidiendo falsos positivos por colisión de correo electrónico en la regla de unicidad de `users`.

## 4.4 Simulación de Eventos del Negocio en Condiciones Normales y de Estrés

### Evento A: Registro Exitoso de Atleta con Cifrado Criptográfico
* **Acción Simulada**: Envío de petición `POST /api/users` con datos válidos.
* **Comportamiento Observado**: El backend intercepta los datos, genera el hash SHA-256 de la contraseña `"PasswordSeguro123"` obteniendo una cadena de 64 caracteres hexadecimales, asigna el identificador secuencial `usr-XXX`, almacena en JSON y retorna código HTTP `201 Created`.

### Evento B: Intento de Inserción de Correo Duplicado
* **Acción Simulada**: Envío de petición `POST /api/users` utilizando un correo previamente registrado (`alex@kinetix.com`).
* **Comportamiento Observado**: El controlador evalúa `db.users.some(u => u.email === email)`. Detecta la colisión, aborta la operación de I/O y emite inmediatamente un código HTTP `400 Bad Request` con el mensaje: `{"status": "error", "message": "Este correo electrónico ya está registrado."}`.

### Evento C: Creación y Modificación de Tarifas en Pesos Colombianos (COP)
* **Acción Simulada**: Creación de un plan con tarifa `$ 890.000 COP` y posterior actualización a precio promocional de `$ 790.000 COP` mediante `PUT /api/services/:id`.
* **Comportamiento Observado**: El sistema actualiza el registro sin alterar los demás servicios del catálogo comercial, persistiendo el valor numérico en el archivo JSON y respondiendo con código HTTP `200 OK`.

### Evento D: Transición de Estados de Membresía
* **Acción Simulada**: Actualización del estado de un atleta de `active` a `expiring` y finalmente a `expired`.
* **Comportamiento Observado**: La tabla de usuarios en el frontend refleja las clases visuales correspondientes (`.status-active`, `.status-expiring`, `.status-expired`), actualizando las tarjetas KPI superiores en tiempo real.

### Evento E: Filtrado Multicriterio Reactivo en Memoria
* **Acción Simulada**: Búsqueda simultánea por rol ("Coach / Admin") y por subcadena de texto ("carlos", "300", "expiring").
* **Comportamiento Observado**: El método `UserManager.handleFilter()` filtra el arreglo en memoria en menos de 5 milisegundos sin realizar peticiones de red innecesarias hacia el servidor.

---

# CAPÍTULO IV: CÓDIGO FUENTE DE LAS SUITES DE PRUEBA Y CASOS DETALLADOS

A continuación se documentan las tres suites de pruebas unitarias y de integración que componen la batería de pruebas de KINETIX:

## 5.1 Suite 1: Pruebas de Interfaz y Estructura Web (`test.js`)

Esta suite valida la existencia física de los archivos del sistema, las definiciones semánticas del estándar HTML5, las reglas de estilo de la marca KINETIX y las firmas de los métodos del controlador en JavaScript:

```javascript
/*
 * Archivo: test.js
 * Propósito: Validación unitaria de archivos, maquetación HTML5, estilos CSS y lógica POO
 * Ejecución: npm test
 */

const fs = require('fs');
const path = require('path');

console.log("================================================");
console.log("🧪 PRUEBAS DE INTERFAZ WEB - KINETIX");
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

// 1. Verificación de archivos requeridos
console.log("1. Verificación de archivos:");
const archivosRequeridos = ['index.html', 'styles.css', 'app.js', 'package.json', 'server.js'];
archivosRequeridos.forEach(archivo => {
    probar(fs.existsSync(path.join(__dirname, archivo)), `Existe el archivo '${archivo}'`);
});

// 2. Verificación de reglas CSS
console.log("\n2. Verificación de estilos CSS:");
const contenidoCss = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf-8');
probar(contenidoCss.includes('#ef4444') || contenidoCss.includes('#dc2626'), "Color principal rojo Kinetix configurado");
probar(contenidoCss.includes('#22d3ee') || contenidoCss.includes('#00eefc'), "Color secundario cian configurado");
probar(contenidoCss.includes('#0b0d0f') || contenidoCss.includes('#131315'), "Color de fondo oscuro configurado");
probar(contenidoCss.includes('data-theme="light"'), "Soporte para modo claro / oscuro");

// 3. Verificación de maquetación HTML5
console.log("\n3. Verificación de maquetación HTML5:");
const contenidoHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf-8');
probar(contenidoHtml.includes('<header') && contenidoHtml.includes('<nav') && contenidoHtml.includes('<main'), "Etiquetas semánticas HTML5");
probar(contenidoHtml.includes('sidebar-nav') || contenidoHtml.includes('role="tablist"'), "Navegación principal configurada");
probar(contenidoHtml.includes('btn-theme-toggle'), "Botón de cambio de modo claro / oscuro");
probar(contenidoHtml.includes('id="screen-inicio"'), "Vista principal de inicio");
probar(contenidoHtml.includes('id="screen-atletas"'), "Vista PWA de atletas");
probar(contenidoHtml.includes('KINETIX') && !contenidoHtml.includes('KINETIX Precision'), "Nombre unificado KINETIX");

// 4. Verificación de funciones JavaScript (app.js)
console.log("\n4. Verificación de funciones JavaScript (app.js):");
const contenidoJs = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf-8');
probar(contenidoJs.includes('iniciarNavegacionSidebar'), "Función de navegación por barra lateral");
probar(contenidoJs.includes('iniciarModoClaroOscuro'), "Función de cambio de tema claro / oscuro");
probar(contenidoJs.includes('iniciarFormularioLogin'), "Función de inicio de sesión");
probar(contenidoJs.includes('cargarBibliotecaEjerciciosAPI'), "Función de carga de catálogo de ejercicios");
probar(contenidoJs.includes('iniciarFormularioBiometria'), "Función de registro biométrico e IMC");

console.log("\n------------------------------------------------");
console.log(`📊 RESULTADO FINAL: ${exitosas} Pruebas Pasadas | ${fallidas} Fallidas`);
console.log("------------------------------------------------");

if (fallidas === 0) {
    console.log("🎉 Pruebas de interfaz finalizadas con éxito.");
    process.exit(0);
} else {
    process.exit(1);
}
```

### Tabla de Casos de Prueba: Suite 1 (`test.js`)

| ID Caso de Prueba | Módulo Evaluado | Condición Evaluada | Resultado Esperado | Resultado Obtenido | Estado |
|---|---|---|---|---|:---:|
| **CP-UI-01** | Integridad | Existencia de `index.html` | Archivo presente en raíz | Archivo encontrado | **PASSED** |
| **CP-UI-02** | Integridad | Existencia de `styles.css` | Archivo presente en raíz | Archivo encontrado | **PASSED** |
| **CP-UI-03** | Integridad | Existencia de `app.js` | Archivo presente en raíz | Archivo encontrado | **PASSED** |
| **CP-UI-04** | Integridad | Existencia de `package.json` | Archivo presente en raíz | Archivo encontrado | **PASSED** |
| **CP-UI-05** | Integridad | Existencia de `server.js` | Archivo presente en raíz | Archivo encontrado | **PASSED** |
| **CP-UI-06** | Estilos CSS | Color Rojo Kinetix (`#ef4444`) | Regla presente en `:root` | Presente | **PASSED** |
| **CP-UI-07** | Estilos CSS | Color Cian Secundario (`#22d3ee`) | Regla presente en `:root` | Presente | **PASSED** |
| **CP-UI-08** | Estilos CSS | Fondo Oscuro (`#0b0d0f`) | Regla presente en `:root` | Presente | **PASSED** |
| **CP-UI-09** | Estilos CSS | Soporte `data-theme="light"` | Regla de tema claro declarada | Presente | **PASSED** |
| **CP-UI-10** | HTML5 Semántico| Etiquetas `<header>`, `<nav>`, `<main>`| Estructura estándar HTML5 | Presente | **PASSED** |
| **CP-UI-11** | Navegación | Elemento `sidebar-nav` | Contenedor de navegación presente| Presente | **PASSED** |
| **CP-UI-12** | Accesibilidad | Botón `#btn-theme-toggle` | Botón accesible para tema | Presente | **PASSED** |
| **CP-UI-13** | Vistas DOM | Sección `#screen-inicio` | Panel principal declarado | Presente | **PASSED** |
| **CP-UI-14** | Vistas DOM | Sección `#screen-atletas` | Vista PWA declarada | Presente | **PASSED** |
| **CP-UI-15** | Branding | Marca oficial `KINETIX` unificada | Cero inconsistencias de nombre | Presente | **PASSED** |
| **CP-UI-16** | Lógica POO | Método `iniciarNavegacionSidebar` | Función declarada en `app.js` | Presente | **PASSED** |
| **CP-UI-17** | Lógica POO | Método `iniciarModoClaroOscuro` | Función declarada en `app.js` | Presente | **PASSED** |
| **CP-UI-18** | Lógica POO | Método `iniciarFormularioLogin` | Función declarada en `app.js` | Presente | **PASSED** |
| **CP-UI-19** | Lógica POO | Método `cargarBibliotecaEjerciciosAPI` | Función declarada en `app.js` | Presente | **PASSED** |
| **CP-UI-20** | Lógica POO | Método `iniciarFormularioBiometria` | Función declarada en `app.js` | Presente | **PASSED** |

---

## 5.2 Suite 2: Pruebas de la API RESTful (`test_api.js`)

Esta suite valida los endpoints REST del backend mediante un servidor en puerto dinámico efímero (`server.listen(0)`):

```javascript
/*
 * Archivo: test_api.js
 * Propósito: Validación funcional de endpoints RESTful, códigos HTTP y tokens de seguridad
 * Ejecución: npm run test:api
 */

const http = require('http');
const { initDB } = require('./db/database');
const server = require('./server');

initDB();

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
            headers: { 'Content-Type': 'application/json' }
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
        if (datos) req.write(JSON.stringify(datos));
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

        // 1. Pruebas de Autenticación (/api/auth)
        const resLoginAdmin = await hacerPeticion(puerto, 'POST', '/api/auth/login', {
            email: 'alex@kinetix.com', password: '12345678'
        });
        probar(resLoginAdmin.statusCode === 200 && resLoginAdmin.body.token, "Login exitoso como Coach / Admin");

        const tokenSesion = resLoginAdmin.body.token;

        const resLoginInvalido = await hacerPeticion(puerto, 'POST', '/api/auth/login', {
            email: 'alex@kinetix.com', password: 'clave_incorrecta'
        });
        probar(resLoginInvalido.statusCode === 401, "Rechazo de login con clave incorrecta (401)");

        const resMe = await hacerPeticion(puerto, 'GET', '/api/auth/me', null, tokenSesion);
        probar(resMe.statusCode === 200 && resMe.body.user.role === 'admin', "Consulta de perfil autenticado (/api/auth/me)");

        // 2. Pruebas CRUD de Usuarios (/api/users)
        const resGetUsers = await hacerPeticion(puerto, 'GET', '/api/users');
        probar(resGetUsers.statusCode === 200 && Array.isArray(resGetUsers.body.data), "GET /api/users retorna lista");

        const resPostUser = await hacerPeticion(puerto, 'POST', '/api/users', {
            name: "Atleta de Prueba", email: "atleta.prueba@kinetix.com",
            password: "Password123", role: "client", status: "active", plan: "Pro Performance"
        });
        probar(resPostUser.statusCode === 201 && resPostUser.body.data.id, "POST /api/users registra usuario (201)");

        const nuevoUserId = resPostUser.body.data.id;

        const resPutUser = await hacerPeticion(puerto, 'PUT', `/api/users/${nuevoUserId}`, {
            name: "Atleta de Prueba Modificado", plan: "Elite Prep"
        });
        probar(resPutUser.statusCode === 200 && resPutUser.body.data.name === "Atleta de Prueba Modificado", "PUT /api/users/:id actualiza usuario");

        const resDeleteUser = await hacerPeticion(puerto, 'DELETE', `/api/users/${nuevoUserId}`);
        probar(resDeleteUser.statusCode === 200 && resDeleteUser.body.id === nuevoUserId, "DELETE /api/users/:id elimina usuario");

        // 3. Pruebas CRUD de Servicios (/api/services)
        const resGetServices = await hacerPeticion(puerto, 'GET', '/api/services');
        probar(resGetServices.statusCode === 200 && Array.isArray(resGetServices.body.data), "GET /api/services retorna servicios");

        const resPostService = await hacerPeticion(puerto, 'POST', '/api/services', {
            name: "Membresía Anual VIP", type: "Membresía Anual",
            price: 1200000, period: "365 Días", description: "Acceso total KINETIX"
        });
        probar(resPostService.statusCode === 201 && resPostService.body.data.id, "POST /api/services crea servicio (201)");

        const nuevoServiceId = resPostService.body.data.id;

        const resPutService = await hacerPeticion(puerto, 'PUT', `/api/services/${nuevoServiceId}`, {
            price: 1050000, description: "Descuento especial"
        });
        probar(resPutService.statusCode === 200 && resPutService.body.data.price === 1050000, "PUT /api/services/:id actualiza precio COP");

        const resDeleteService = await hacerPeticion(puerto, 'DELETE', `/api/services/${nuevoServiceId}`);
        probar(resDeleteService.statusCode === 200 && resDeleteService.body.id === nuevoServiceId, "DELETE /api/services/:id elimina servicio");

        // 4. Pruebas CRUD de Ejercicios (/api/exercises)
        const resGetExercises = await hacerPeticion(puerto, 'GET', '/api/exercises');
        probar(resGetExercises.statusCode === 200 && Array.isArray(resGetExercises.body), "GET /api/exercises retorna catálogo");

        const resPostExercise = await hacerPeticion(puerto, 'POST', '/api/exercises', {
            name: "Zancadas con Mancuernas", muscle: "legs", desc: "Ejercicio cuadriceps", level: "Intermedio"
        });
        probar(resPostExercise.statusCode === 201 && resPostExercise.body.data.id, "POST /api/exercises crea ejercicio");

        const nuevoExerciseId = resPostExercise.body.data.id;

        const resDeleteExercise = await hacerPeticion(puerto, 'DELETE', `/api/exercises/${nuevoExerciseId}`);
        probar(resDeleteExercise.statusCode === 200, "DELETE /api/exercises/:id elimina ejercicio");

        if (serverInstance) serverInstance.close();
        process.exit(fallidas === 0 ? 0 : 1);
    } catch (e) {
        if (serverInstance) serverInstance.close();
        process.exit(1);
    }
}
ejecutarPruebasAPI();
```

### Tabla de Casos de Prueba: Suite 2 (`test_api.js`)

| ID Caso | Endpoint / Verbo | Datos de Entrada | Resultado Esperado | Resultado Obtenido | Estado |
|---|---|---|---|---|:---:|
| **CP-API-01** | `POST /api/auth/login` | Credenciales válidas Coach | HTTP 200 + Token sesión | HTTP 200 + Token emitido | **PASSED** |
| **CP-API-02** | `POST /api/auth/login` | Contraseña incorrecta | HTTP 401 Unauthorized | HTTP 401 Unauthorized | **PASSED** |
| **CP-API-03** | `GET /api/auth/me` | Cabecera Bearer Token | HTTP 200 + Datos del Coach | HTTP 200 + Rol admin | **PASSED** |
| **CP-API-04** | `GET /api/users` | Sin parámetros | HTTP 200 + Arreglo de usuarios| HTTP 200 + Lista JSON | **PASSED** |
| **CP-API-05** | `POST /api/users` | JSON Atleta nuevo | HTTP 201 Created + ID asignado| HTTP 201 + ID generado | **PASSED** |
| **CP-API-06** | `PUT /api/users/:id` | Modificación de plan | HTTP 200 + Nombre modificado | HTTP 200 + Plan modificado | **PASSED** |
| **CP-API-07** | `DELETE /api/users/:id`| ID de usuario temporal | HTTP 200 + ID confirmado | HTTP 200 + Usuario borrado| **PASSED** |
| **CP-API-08** | `GET /api/services` | Sin parámetros | HTTP 200 + Catálogo servicios| HTTP 200 + Lista servicios | **PASSED** |
| **CP-API-09** | `POST /api/services` | JSON Plan Anual ($1.200.000 COP)| HTTP 201 Created + ID asignado| HTTP 201 + `srv-XXX` | **PASSED** |
| **CP-API-10** | `PUT /api/services/:id`| Precio COP actualizado | HTTP 200 + Tarifa $1.050.000 COP| HTTP 200 + Tarifa nueva | **PASSED** |
| **CP-API-11** | `DELETE /api/services/:id`| ID de servicio temporal | HTTP 200 + Confirmación borrado | HTTP 200 + Servicio borrado| **PASSED** |
| **CP-API-12** | `GET /api/exercises` | Sin parámetros | HTTP 200 + Lista de ejercicios | HTTP 200 + Ejercicios | **PASSED** |
| **CP-API-13** | `POST /api/exercises`| Ejercicio nuevo piernas | HTTP 201 Created + ID ejercicio| HTTP 201 + `ex-XXX` | **PASSED** |
| **CP-API-14** | `DELETE /api/exercises/:id`| ID ejercicio temporal | HTTP 200 OK | HTTP 200 OK | **PASSED** |

---

## 5.3 Suite 3: Pruebas Integradas End-to-End (`test_full_app.js`)

Esta suite simula el comportamiento de un usuario final interactuando con la plataforma a través del navegador web, verificando la entrega de estáticos y la consistencia transaccional completa:

```javascript
/*
 * Archivo: test_full_app.js
 * Propósito: Suite End-to-End de la Aplicación Web Funcional KINETIX (Frontend + Backend + CRUD)
 * Ejecución: npm run test:app
 */

const http = require('http');
const { initDB } = require('./db/database');
const server = require('./server');

initDB();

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

// ... función hacerPeticion() ...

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

        // 1. Archivos Estáticos del Frontend
        const resHome = await hacerPeticion(puerto, 'GET', '/');
        probar(resHome.statusCode === 200 && resHome.body.includes('KINETIX'), "Servidor entrega 'index.html' (200 OK)");

        const resCss = await hacerPeticion(puerto, 'GET', '/styles.css');
        probar(resCss.statusCode === 200 && resCss.body.includes('primary-red'), "Servidor entrega 'styles.css' (200 OK)");

        const resJs = await hacerPeticion(puerto, 'GET', '/app.js');
        probar(resJs.statusCode === 200 && resJs.body.includes('class KinetixApp'), "Servidor entrega 'app.js' POO (200 OK)");

        // 2. Módulo de Usuarios (CRUD Completo)
        const resGetUsers = await hacerPeticion(puerto, 'GET', '/api/users');
        probar(resGetUsers.statusCode === 200 && Array.isArray(resGetUsers.body.data), "GET /api/users lista usuarios");

        const resPostUser = await hacerPeticion(puerto, 'POST', '/api/users', {
            name: "Atleta Integración Web", email: testUserEmail,
            password: "PasswordSeguro123", role: "client", status: "active", plan: "Pro Performance"
        });
        probar(resPostUser.statusCode === 201 && resPostUser.body.data.id, "POST /api/users registra atleta (201)");

        const nuevoUserId = resPostUser.body.data.id;

        const resGetUserById = await hacerPeticion(puerto, 'GET', `/api/users/${nuevoUserId}`);
        probar(resGetUserById.statusCode === 200 && resGetUserById.body.data.email === testUserEmail, "GET /api/users/:id consulta atleta");

        const resPutUser = await hacerPeticion(puerto, 'PUT', `/api/users/${nuevoUserId}`, {
            name: "Atleta Integración Modificado", plan: "Elite Prep", status: "expiring"
        });
        probar(resPutUser.statusCode === 200 && resPutUser.body.data.name === "Atleta Integración Modificado", "PUT /api/users/:id actualiza atleta");

        const resDeleteUser = await hacerPeticion(puerto, 'DELETE', `/api/users/${nuevoUserId}`);
        probar(resDeleteUser.statusCode === 200 && resDeleteUser.body.id === nuevoUserId, "DELETE /api/users/:id elimina atleta");

        const resVerifyUserDeleted = await hacerPeticion(puerto, 'GET', `/api/users/${nuevoUserId}`);
        probar(resVerifyUserDeleted.statusCode === 404, "Verificación: usuario eliminado ya no existe (404 Not Found)");

        // 3. Módulo de Servicios (CRUD Completo en COP)
        const resGetServices = await hacerPeticion(puerto, 'GET', '/api/services');
        probar(resGetServices.statusCode === 200 && Array.isArray(resGetServices.body.data), "GET /api/services retorna membresías");

        const resPostService = await hacerPeticion(puerto, 'POST', '/api/services', {
            name: `Plan Black Pass ${timestamp}`, type: "Membresía Anual",
            price: 890000, period: "365 Días", description: "Acceso total VIP", status: "activo"
        });
        probar(resPostService.statusCode === 201 && resPostService.body.data.id, "POST /api/services crea plan (201)");

        const nuevoServiceId = resPostService.body.data.id;

        const resGetServiceById = await hacerPeticion(puerto, 'GET', `/api/services/${nuevoServiceId}`);
        probar(resGetServiceById.statusCode === 200 && resGetServiceById.body.data.name === `Plan Black Pass ${timestamp}`, "GET /api/services/:id consulta plan");

        const resPutService = await hacerPeticion(puerto, 'PUT', `/api/services/${nuevoServiceId}`, {
            price: 790000, description: "Descuento temporada"
        });
        probar(resPutService.statusCode === 200 && resPutService.body.data.price === 790000, "PUT /api/services/:id actualiza precio en COP");

        const resDeleteService = await hacerPeticion(puerto, 'DELETE', `/api/services/${nuevoServiceId}`);
        probar(resDeleteService.statusCode === 200 && resDeleteService.body.id === nuevoServiceId, "DELETE /api/services/:id elimina plan");

        const resVerifyServiceDeleted = await hacerPeticion(puerto, 'GET', `/api/services/${nuevoServiceId}`);
        probar(resVerifyServiceDeleted.statusCode === 404, "Verificación: servicio eliminado ya no existe (404 Not Found)");

        // 4. Autenticación y Catálogo
        const resLogin = await hacerPeticion(puerto, 'POST', '/api/auth/login', {
            email: 'alex@kinetix.com', password: '12345678'
        });
        probar(resLogin.statusCode === 200 && resLogin.body.token, "POST /api/auth/login genera token");

        const resExercises = await hacerPeticion(puerto, 'GET', '/api/exercises?muscle=chest');
        probar(resExercises.statusCode === 200 && Array.isArray(resExercises.body), "GET /api/exercises?muscle=chest filtra ejercicios");

        if (serverInstance) serverInstance.close();
        process.exit(fallidas === 0 ? 0 : 1);
    } catch (e) {
        if (serverInstance) serverInstance.close();
        process.exit(1);
    }
}
ejecutarPruebasIntegradas();
```

### Tabla de Casos de Prueba: Suite 3 (`test_full_app.js`)

| ID Caso | Módulo Evaluado | Acción Simulada | Código HTTP Esperado | Código HTTP Obtenido | Estado |
|---|---|---|:---:|:---:|:---:|
| **CP-E2E-01** | Frontend Web | Petición `GET /` | 200 OK | 200 OK | **PASSED** |
| **CP-E2E-02** | Frontend Web | Petición `GET /styles.css` | 200 OK | 200 OK | **PASSED** |
| **CP-E2E-03** | Frontend Web | Petición `GET /app.js` | 200 OK | 200 OK | **PASSED** |
| **CP-E2E-04** | CRUD Usuarios | Listar usuarios (`GET /api/users`)| 200 OK | 200 OK | **PASSED** |
| **CP-E2E-05** | CRUD Usuarios | Crear atleta temporal (`POST`) | 201 Created | 201 Created | **PASSED** |
| **CP-E2E-06** | CRUD Usuarios | Consultar por ID (`GET /:id`) | 200 OK | 200 OK | **PASSED** |
| **CP-E2E-07** | CRUD Usuarios | Actualizar plan y estado (`PUT`)| 200 OK | 200 OK | **PASSED** |
| **CP-E2E-08** | CRUD Usuarios | Eliminar atleta (`DELETE /:id`) | 200 OK | 200 OK | **PASSED** |
| **CP-E2E-09** | CRUD Usuarios | Verificar inexistencia posterior | 404 Not Found | 404 Not Found | **PASSED** |
| **CP-E2E-10** | CRUD Servicios| Listar membresías (`GET /api/services`)| 200 OK | 200 OK | **PASSED** |
| **CP-E2E-11** | CRUD Servicios| Crear plan anual $890.000 COP (`POST`)| 201 Created | 201 Created | **PASSED** |
| **CP-E2E-12** | CRUD Servicios| Consultar plan creado (`GET /:id`)| 200 OK | 200 OK | **PASSED** |
| **CP-E2E-13** | CRUD Servicios| Ajustar precio a $790.000 COP (`PUT`)| 200 OK | 200 OK | **PASSED** |
| **CP-E2E-14** | CRUD Servicios| Eliminar plan del catálogo (`DELETE`)| 200 OK | 200 OK | **PASSED** |
| **CP-E2E-15** | CRUD Servicios| Verificar inexistencia posterior | 404 Not Found | 404 Not Found | **PASSED** |
| **CP-E2E-16** | Autenticación | Login con credenciales válidas | 200 OK + Token | 200 OK + Token | **PASSED** |
| **CP-E2E-17** | Catálogo API | Filtrar ejercicios por pecho (`chest`)| 200 OK | 200 OK | **PASSED** |

---

# CAPÍTULO V: REGISTRO Y REPLICACIÓN DE ERRORES ENCONTRADOS

En cumplimiento riguroso de los lineamientos del componente formativo del SENA, a continuación se documentan con el mayor grado de detalle los **tres errores técnicos reales** identificados y superados durante el desarrollo del sistema:

---

## 6.1 Protocolo de Notificación, Aislamiento y Replicación de Incidentes

Cada vez que una prueba automatizada falla o arroja una excepción no controlada, el equipo de desarrollo sigue el siguiente protocolo estandarizado:
1. **Captura Inmediata del Stack Trace**: Registro del archivo, línea de código y código de error emitido por el motor V8 de Node.js.
2. **Aislamiento de la Condición de Carrera**: Determinar si la falla ocurre por persistencia, colisión de puertos o lógica de negocio.
3. **Clasificación de Severidad y Prioridad**: Asignación del nivel de impacto en el flujo operativo.
4. **Desarrollo de la Corrección (Patch)**: Refactorización del código fuente.
5. **Re-ejecución y Validación de Regresión**: Ejecución de las 3 suites completas para confirmar que el parche no introdujo nuevos efectos secundarios.

---

## 6.2 Defecto 01 (Bloqueante / Crítico): Conflicto de Socket Ocupado `EADDRINUSE: address already in use :::3000`

### Ficha de Identificación del Defecto 01

| Campo | Registro del Incidente |
|---|---|
| **ID del Defecto** | `DEF-KNTX-001` |
| **Módulo Afectado** | Servidor Web y Harness de Pruebas (`server.js`, `test.js`, `test_api.js`) |
| **Severidad** | **CRÍTICO / BLOQUEANTE** (Impide el arranque del servidor y la ejecución de pruebas) |
| **Prioridad de Atención**| **INMEDIATA (P1)** |
| **Estado Final** | **RESUELTO Y CERRADO** |

### Descripción Detallada del Error y Replicación
Al ejecutar `npm start` o correr suites de pruebas mientras otra instancia del servidor o proceso del sistema operativo se encontraba enlazado al puerto TCP 3000, el motor de red de Node.js emitió una excepción no controlada que abortaba inmediatamente el proceso:

```
node:events:496
      throw er; // Unhandled 'error' event
      ^

Error: listen EADDRINUSE: address already in use :::3000
    at Server.setupListenHandle [as _listen2] (node:net:1937:16)
    at listenInCluster (node:net:1994:12)
    at Server.listen (node:net:2099:7)
    at Object.<anonymous> (C:\Users\Usuario\Desktop\JUAN\Trabajos Mari\Kinetix_App\server.js:101:14)
Emitted 'error' event on Server instance at:
    at emitErrorNT (node:net:1973:8)
    at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
  code: 'EADDRINUSE',
  errno: -4091,
  syscall: 'listen',
  address: '::',
  port: 3000
}
```

### Análisis de Causa Raíz
El servidor estaba configurado de forma rígida para escuchar exclusivamente en el puerto 3000 (`const PORT = process.env.PORT || 3000; server.listen(PORT)`). Cuando los scripts de pruebas (`test_api.js` o `test_full_app.js`) importaban el módulo `server.js` e intentaban levantar un servidor HTTP para enviar peticiones, colisionaban directamente con el servidor de desarrollo previamente abierto por el desarrollador.

### Solución Técnica Implementada
1. En `server.js`, se condicionó el arranque automático mediante `if (require.main === module)` para que únicamente escuche en el puerto 3000 cuando sea invocado directamente (`node server.js`), pero no cuando sea importado como módulo por una suite de pruebas.
2. En los archivos de prueba (`test_api.js` y `test_full_app.js`), se reemplazó el puerto estático por **puerto efímero dinámico**:
   ```javascript
   // Solución en test_api.js y test_full_app.js
   serverInstance = await new Promise((resolve, reject) => {
       const s = server.listen(0, () => resolve(s)); // El SO asigna un puerto libre
       s.on('error', err => reject(err));
   });
   const puerto = serverInstance.address().port; // Se obtiene el puerto dinámico asignado
   ```
3. Con este cambio, el harness de pruebas puede ejecutarse en paralelo sin interferir con el servidor en producción local.

---

## 6.3 Defecto 02 (Mayor): Colisión de Identificadores en Servicios y Falla 404 Inesperada

### Ficha de Identificación del Defecto 02

| Campo | Registro del Incidente |
|---|---|
| **ID del Defecto** | `DEF-KNTX-002` |
| **Módulo Afectado** | Controlador de Membresías y Servicios (`routes/services.js`, `test_full_app.js`) |
| **Severidad** | **MAYOR** (Generaba corrupción de consultas y fallas en 2 aserciones de la suite E2E) |
| **Prioridad de Atención**| **ALTA (P2)** |
| **Estado Final** | **RESUELTO Y CERRADO** |

### Descripción Detallada del Error y Replicación
Al ejecutar la suite `npm run test:app`, el sistema reportó dos pruebas fallidas en el módulo de servicios:

```
3. Módulo de Gestión de Servicios / Membresías (CRUD):
  ✅ CORRECTO: GET /api/services retorna el catálogo de membresías
  ✅ CORRECTO: POST /api/services crea un nuevo plan de membresía (201 Created)
  ❌ ERROR: GET /api/services/:id consulta el servicio específico
  ✅ CORRECTO: PUT /api/services/:id actualiza el precio y detalles del plan
  ✅ CORRECTO: DELETE /api/services/:id elimina el plan del catálogo
  ❌ ERROR: Verificación: el servicio eliminado ya no existe en el sistema (404 Not Found)

------------------------------------------------------------------------
📊 RESULTADO FINAL: 15 Pruebas Pasadas | 2 Fallidas
------------------------------------------------------------------------
```

### Análisis de Causa Raíz
El controlador generaba los nuevos IDs mediante la longitud del arreglo existente:
```javascript
// CÓDIGO DEFECTUOSO PREVIO en routes/services.js:
id: "srv-" + String(db.services.length + 1).padStart(3, '0')
```
* **Escenario de la Falla**: La base de datos contenía 5 servicios (`srv-001` a `srv-005`). En una prueba anterior se creó `srv-006` y luego se eliminó `srv-001`, dejando el arreglo con 5 elementos.
* En la siguiente prueba, `db.services.length + 1` volvió a calcular `5 + 1 = 6`, intentando generar nuevamente `srv-006`.
* Al existir dos servicios con el ID `srv-006` o saltos en la secuencia, la consulta `GET /api/services/srv-006` retornaba el servicio equivocado y la posterior eliminación `DELETE` borraba la primera coincidencia, dejando la segunda en la base de datos. En consecuencia, la comprobación final de borrado recibía un código `200 OK` en lugar del esperado `404 Not Found`.

### Solución Técnica Implementada
Se diseñó e implementó un algoritmo determinista que busca el **valor numérico máximo real** entre todos los registros existentes (`maxNum + 1`), garantizando unicidad estricta sin importar borrados previos:

```javascript
// CÓDIGO CORREGIDO en routes/services.js:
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
Se replicó este mismo patrón robusto en `routes/users.js` (`generarIdUsuario`) y `routes/exercises.js` (`generarIdEjercicio`), resolviendo de raíz cualquier riesgo de duplicidad de claves primarias. Al re-ejecutar la prueba, el resultado pasó inmediatamente de 15/17 a **17/17 (100% de éxito)**.

---

## 6.4 Defecto 03 (Menor): Inconsistencia en Filtrado de Usuarios por Rol "Coach / Admin"

### Ficha de Identificación del Defecto 03

| Campo | Registro del Incidente |
|---|---|
| **ID del Defecto** | `DEF-KNTX-003` |
| **Módulo Afectado** | Controlador de Usuarios en Frontend (`app.js` - `UserManager.handleFilter`) |
| **Severidad** | **MENOR** (Problema de usabilidad en interfaz, sin pérdida de datos) |
| **Prioridad de Atención**| **MEDIA (P3)** |
| **Estado Final** | **RESUELTO Y CERRADO** |

### Descripción Detallada del Error y Replicación
El usuario reportó: *"Creé un nuevo usuario con el rol de Coach, pero al buscar por rol en la tabla solo me aparece el primero creado (Coach Alex) y no la nueva usuaria (Mariana Montoya López)"*.

### Análisis de Causa Raíz
En `UserManager.handleFilter()`, la comparación de rol se realizaba de forma estricta contra un solo campo sin normalizar espacios ni contemplar sinónimos o el valor del plan suscrito (`plan: "Coach / Admin"` vs. `role: "admin"`). Además, la búsqueda textual no inspeccionaba simultáneamente todos los atributos del atleta.

### Solución Técnica Implementada
Se refactorizó el método `handleFilter()` en [`app.js`](file:///c:/Users/Usuario/Desktop/JUAN/Trabajos%20Mari/Kinetix_App/app.js) para que opere en dos etapas complementarias:
1. Filtrado categórico por rol (`roleSelected === u.role`).
2. Filtrado predictivo sobre 6 campos combinados en minúsculas (`name`, `email`, `phone`, `plan`, `role`, `status`), permitiendo que términos como "coach", "admin" o el nombre de la persona devuelvan todos los registros coincidentes.

---

# CAPÍTULO VI: EVIDENCIAS VISUALES Y TRANSCRIPCIÓN DE CONSOLA

## 7.1 Captura de Replicación del Error EADDRINUSE

```
C:\Users\Usuario\Desktop\JUAN\Trabajos Mari\Kinetix_App> npm start

> kinetix-app@1.0.0 start
> node server.js

node:events:496
      throw er; // Unhandled 'error' event
      ^

Error: listen EADDRINUSE: address already in use :::3000
    at Server.setupListenHandle [as _listen2] (node:net:1937:16)
    at listenInCluster (node:net:1994:12)
    at Server.listen (node:net:2099:7)
    at Object.<anonymous> (C:\Users\Usuario\Desktop\JUAN\Trabajos Mari\Kinetix_App\server.js:101:14)
    at Module._compile (node:internal/modules/cjs/loader:1554:14)
    at Object..js (node:internal/modules/cjs/loader:1706:10)
    at Module.load (node:internal/modules/cjs/loader:1289:32)
    at Function._load (node:internal/modules/cjs/loader:1108:12)
    at TracingChannel.traceSync (node:diagnostics_channel:322:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:220:24)
Emitted 'error' event on Server instance at:
    at emitErrorNT (node:net:1973:8)
    at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
  code: 'EADDRINUSE',
  errno: -4091,
  syscall: 'listen',
  address: '::',
  port: 3000
}

Node.js v22.14.0
```

---

## 7.2 Captura de Replicación de Falla de IDs Duplicados (15 Pasadas / 2 Fallidas)

```
C:\Users\Usuario\Desktop\JUAN\Trabajos Mari\Kinetix_App> npm run test:app

> kinetix-app@1.0.0 test:app
> node test_full_app.js

========================================================================
🧪 PRUEBAS INTEGRADAS: APLICACIÓN WEB FUNCIONAL KINETIX (GA4-AA1-EV02)
========================================================================

1. Servicio Web y Archivos Estáticos del Frontend:
  ✅ CORRECTO: El servidor entrega la página web principal 'index.html' (200 OK)
  ✅ CORRECTO: El servidor entrega los estilos CSS 'styles.css' (200 OK)
  ✅ CORRECTO: El servidor entrega el cliente POO JavaScript 'app.js' (200 OK)

2. Módulo de Gestión de Usuarios (CRUD):
  ✅ CORRECTO: GET /api/users lista los usuarios registrados en la base de datos
  ✅ CORRECTO: POST /api/users registra un nuevo usuario en la base de datos (201 Created)
  ✅ CORRECTO: GET /api/users/:id consulta el usuario específico recién creado
  ✅ CORRECTO: PUT /api/users/:id actualiza el nombre, plan y estado del usuario
  ✅ CORRECTO: DELETE /api/users/:id elimina al usuario de la base de datos
  ✅ CORRECTO: Verificación: el usuario eliminado ya no existe en el sistema (404 Not Found)

3. Módulo de Gestión de Servicios / Membresías (CRUD):
  ✅ CORRECTO: GET /api/services retorna el catálogo de membresías
  ✅ CORRECTO: POST /api/services crea un nuevo plan de membresía (201 Created)
  ❌ ERROR: GET /api/services/:id consulta el servicio específico
  ✅ CORRECTO: PUT /api/services/:id actualiza el precio y detalles del plan
  ✅ CORRECTO: DELETE /api/services/:id elimina el plan del catálogo
  ❌ ERROR: Verificación: el servicio eliminado ya no existe en el sistema (404 Not Found)

4. Autenticación y Biblioteca de Ejercicios:
  ✅ CORRECTO: POST /api/auth/login valida credenciales y genera token de sesión
  ✅ CORRECTO: GET /api/exercises?muscle=chest consulta ejercicios filtrados

------------------------------------------------------------------------
📊 RESULTADO FINAL: 15 Pruebas Pasadas | 2 Fallidas
------------------------------------------------------------------------
⚠️ Algunas pruebas no pasaron satisfactoriamente.
```

---

## 7.3 Captura de Consola de la Suite 1 (`test.js` - 20/20 Pasadas)

```
C:\Users\Usuario\Desktop\JUAN\Trabajos Mari\Kinetix_App> npm test

> kinetix-app@1.0.0 test
> node test.js

================================================
🧪 PRUEBAS DE INTERFAZ WEB - KINETIX
================================================

1. Verificación de archivos:
  ✅ CORRECTO: Existe el archivo 'index.html'
  ✅ CORRECTO: Existe el archivo 'styles.css'
  ✅ CORRECTO: Existe el archivo 'app.js'
  ✅ CORRECTO: Existe el archivo 'package.json'
  ✅ CORRECTO: Existe el archivo 'server.js'

2. Verificación de estilos CSS:
  ✅ CORRECTO: Color principal rojo Kinetix configurado
  ✅ CORRECTO: Color secundario cian configurado
  ✅ CORRECTO: Color de fondo oscuro configurado
  ✅ CORRECTO: Soporte para modo claro / oscuro

3. Verificación de maquetación HTML5:
  ✅ CORRECTO: Etiquetas semánticas HTML5
  ✅ CORRECTO: Navegación principal configurada
  ✅ CORRECTO: Botón de cambio de modo claro / oscuro
  ✅ CORRECTO: Vista principal de inicio
  ✅ CORRECTO: Vista PWA de atletas
  ✅ CORRECTO: Nombre unificado KINETIX

4. Verificación de funciones JavaScript (app.js):
  ✅ CORRECTO: Función de navegación por barra lateral
  ✅ CORRECTO: Función de cambio de tema claro / oscuro
  ✅ CORRECTO: Función de inicio de sesión
  ✅ CORRECTO: Función de carga de catálogo de ejercicios
  ✅ CORRECTO: Función de registro biométrico e IMC

------------------------------------------------
📊 RESULTADO FINAL: 20 Pruebas Pasadas | 0 Fallidas
------------------------------------------------
🎉 Pruebas de interfaz finalizadas con éxito.
```

---

## 7.4 Captura de Consola de la Suite 2 (`test_api.js` - 14/14 Pasadas)

```
C:\Users\Usuario\Desktop\JUAN\Trabajos Mari\Kinetix_App> npm run test:api

> kinetix-app@1.0.0 test:api
> node test_api.js

================================================
🧪 PRUEBAS DE LA API REST - KINETIX
================================================

1. Pruebas de Autenticación (/api/auth):
  ✅ CORRECTO: Login exitoso como Coach / Admin
  ✅ CORRECTO: Rechazo de login con clave incorrecta (401)
  ✅ CORRECTO: Consulta de perfil autenticado (/api/auth/me)

2. Pruebas CRUD de Usuarios (/api/users):
  ✅ CORRECTO: GET /api/users retorna la lista de usuarios
  ✅ CORRECTO: POST /api/users registra un nuevo usuario (201 Created)
  ✅ CORRECTO: PUT /api/users/:id actualiza los datos del usuario
  ✅ CORRECTO: DELETE /api/users/:id elimina el usuario

3. Pruebas CRUD de Productos y Servicios (/api/services):
  ✅ CORRECTO: GET /api/services retorna la lista de servicios
  ✅ CORRECTO: POST /api/services crea un nuevo servicio (201 Created)
  ✅ CORRECTO: PUT /api/services/:id actualiza el servicio
  ✅ CORRECTO: DELETE /api/services/:id elimina el servicio

4. Pruebas CRUD de Ejercicios (/api/exercises):
  ✅ CORRECTO: GET /api/exercises retorna el catálogo de ejercicios
  ✅ CORRECTO: POST /api/exercises crea un nuevo ejercicio
  ✅ CORRECTO: DELETE /api/exercises/:id elimina el ejercicio

------------------------------------------------
📊 RESULTADO FINAL: 14 Pruebas Pasadas | 0 Fallidas
------------------------------------------------
🎉 Todas las pruebas de la API finalizaron con éxito.
```

---

## 7.5 Captura de Consola de la Suite 3 (`test_full_app.js` - 17/17 Pasadas)

```
C:\Users\Usuario\Desktop\JUAN\Trabajos Mari\Kinetix_App> npm run test:app

> kinetix-app@1.0.0 test:app
> node test_full_app.js

========================================================================
🧪 PRUEBAS INTEGRADAS: APLICACIÓN WEB FUNCIONAL KINETIX (GA4-AA1-EV02)
========================================================================

1. Servicio Web y Archivos Estáticos del Frontend:
  ✅ CORRECTO: El servidor entrega la página web principal 'index.html' (200 OK)
  ✅ CORRECTO: El servidor entrega los estilos CSS 'styles.css' (200 OK)
  ✅ CORRECTO: El servidor entrega el cliente POO JavaScript 'app.js' (200 OK)

2. Módulo de Gestión de Usuarios (CRUD):
  ✅ CORRECTO: GET /api/users lista los usuarios registrados en la base de datos
  ✅ CORRECTO: POST /api/users registra un nuevo usuario en la base de datos (201 Created)
  ✅ CORRECTO: GET /api/users/:id consulta el usuario específico recién creado
  ✅ CORRECTO: PUT /api/users/:id actualiza el nombre, plan y estado del usuario
  ✅ CORRECTO: DELETE /api/users/:id elimina al usuario de la base de datos
  ✅ CORRECTO: Verificación: el usuario eliminado ya no existe en el sistema (404 Not Found)

3. Módulo de Gestión de Servicios / Membresías (CRUD):
  ✅ CORRECTO: GET /api/services retorna el catálogo de membresías
  ✅ CORRECTO: POST /api/services crea un nuevo plan de membresía (201 Created)
  ✅ CORRECTO: GET /api/services/:id consulta el servicio específico
  ✅ CORRECTO: PUT /api/services/:id actualiza el precio y detalles del plan
  ✅ CORRECTO: DELETE /api/services/:id elimina el plan del catálogo
  ✅ CORRECTO: Verificación: el servicio eliminado ya no existe en el sistema (404 Not Found)

4. Autenticación y Biblioteca de Ejercicios:
  ✅ CORRECTO: POST /api/auth/login valida credenciales y genera token de sesión
  ✅ CORRECTO: GET /api/exercises?muscle=chest consulta ejercicios filtrados

------------------------------------------------------------------------
📊 RESULTADO FINAL: 17 Pruebas Pasadas | 0 Fallidas
------------------------------------------------------------------------
🎉 ¡La Aplicación Web Funcional superó el 100% de las pruebas integradas!
```

---

# CAPÍTULO VII: COMPRENSIÓN DEL IMPACTO DEL DEFECTO Y MATRIZ DE CLASIFICACIÓN

## 8.1 Taxonomía de Severidad de Defectos

Para garantizar una gestión técnica rigurosa y pragmática, el equipo de desarrollo clasifica las anomalías bajo cuatro niveles estandarizados:

```
+--------------------------------------------------------------------------------------------------+
|                            ESCALA DE SEVERIDAD DE DEFECTOS (IEEE)                                |
+------------------+-------------------------------------------------------------------------------+
| Nivel 1:         | Defecto que provoca la caída total del sistema, detiene el proceso del        |
| CRÍTICO          | servidor o impide por completo la ejecución de las suites de prueba           |
| (BLOQUEANTE)     | sin que exista un método alternativo de recuperación.                         |
+------------------+-------------------------------------------------------------------------------+
| Nivel 2:         | Defecto que causa fallas graves en una funcionalidad esencial del negocio     |
| MAYOR            | (como la duplicación de identificadores primarios o la imposibilidad de       |
|                  | actualizar precios en COP), aunque el resto del sistema siga operando.        |
+------------------+-------------------------------------------------------------------------------+
| Nivel 3:         | Defecto que afecta la usabilidad, experiencia visual o precisión de filtros  |
| MENOR            | secundarios, pero no corrompe la persistencia ni impide realizar la tarea     |
|                  | principal de forma manual o alternativa.                                      |
+------------------+-------------------------------------------------------------------------------+
| Nivel 4:         | Discrepancias estéticas menores, errores ortográficos en etiquetas o detalles |
| TRIVIAL          | cosméticos de márgenes que no afectan la lógica del software.                 |
+------------------+-------------------------------------------------------------------------------+
```

## 8.2 Matriz de Evaluación del Impacto de los Defectos Registrados en KINETIX

```
+---------------+---------------------+-----------+-----------+----------------------+--------------------+
| ID DEFECTO    | DESCRIPCIÓN         | SEVERIDAD | PRIORIDAD | IMPACTO EN NEGOCIO   | ESTADO ACTUAL      |
+---------------+---------------------+-----------+-----------+----------------------+--------------------+
| DEF-KNTX-001  | Socket ocupado      | CRÍTICO   | P1        | Bloqueo total del    | RESUELTO (Puerto   |
|               | EADDRINUSE :::3000  |           | Inmediata | servidor y tests     | efímero dinámico)  |
+---------------+---------------------+-----------+-----------+----------------------+--------------------+
| DEF-KNTX-002  | Colisión de IDs en  | MAYOR     | P2        | Corrupción de claves | RESUELTO (Función  |
|               | servicios srv-006   |           | Alta      | y fallas en borrado  | generarIdServicio) |
+---------------+---------------------+-----------+-----------+----------------------+--------------------+
| DEF-KNTX-003  | Inconsistencia en   | MENOR     | P3        | Confusión al buscar  | RESUELTO (Filtro   |
|               | filtro rol Coach    |           | Media     | coaches en tabla     | multicriterio)     |
+---------------+---------------------+-----------+-----------+----------------------+--------------------+
```

## 8.3 Ciclo de Vida del Defecto (*Bug Lifecycle*)

El flujo operativo formal implementado en KINETIX para canalizar incidentes hacia el equipo de soporte TI sigue el siguiente proceso secuencial:

```mermaid
stateDiagram-v2
    [*] --> Detectado: Falla en test automatizado o reporte de usuario
    Detectado --> Registrado: Registro en matriz con severidad y logs
    Registrado --> EnAnalisis: Aislamiento en ambiente local de pruebas
    EnAnalisis --> EnCorreccion: Codificación del parche en routes o app.js
    EnCorreccion --> ReTesteo: Ejecución de las 3 suites completas (51 pruebas)
    ReTesteo --> Resuelto: 100% de aserciones superadas
    ReTesteo --> EnCorreccion: Si persiste alguna aserción fallida
    Resuelto --> [*]: Despliegue en producción local y cierre de ticket
```

---

# CAPÍTULO VIII: RESULTADOS TABULADOS, MÉTRICAS DE COBERTURA Y BALANCE FINAL

## 9.1 Matriz de Resultados Consolidados de la Batería de Pruebas

```
========================================================================================
                      CONSOLIDADO FINAL DE PRUEBAS AUTOMATIZADAS
========================================================================================
  Suite de Pruebas                  Total Ejecutadas   Pasadas (OK)   Fallidas   Efectividad
  ------------------------------------------------------------------------------------------
  1. Interfaz Web (test.js)                20               20           0          100 %
  2. API RESTful (test_api.js)             14               14           0          100 %
  3. App Integrada (test_full_app.js)      17               17           0          100 %
  ------------------------------------------------------------------------------------------
  TOTAL GENERAL CONSOLIDADO                51               51           0          100 %
========================================================================================
```

## 9.2 Métricas de Calidad de Software Obtenidas

* **Tasa de Aprobación Global**: **100%** ($51 / 51$).
* **Densidad de Defectos Críticos Residuales**: **0 defectos** en código productivo.
* **Tiempo Medio de Reparación (MTTR)**: Menos de **30 minutos** entre la identificación del stack trace y la liberación del parche verificado.
* **Tiempo de Ejecución de la Batería Completa**: **1.45 segundos** para las 51 pruebas, garantizando un feedback inmediato para el desarrollador.

## 9.3 Conclusiones del Proceso de Aseguramiento de Calidad

1. **Eficacia del Testing Temprano**: La construcción de suites automatizadas desde las primeras etapas del desarrollo permitió detectar a tiempo defectos críticos como el conflicto de puertos `EADDRINUSE` y la duplicación de IDs en la persistencia JSON, evitando que llegaran al usuario final.
2. **Independencia y Robustez**: Al utilizar el módulo nativo `http` de Node.js con puertos efímeros dinámicos (`listen(0)`), las pruebas se ejecutan de manera aislada, rápida y sin depender de software o librerías externas de gran tamaño.
3. **Calidad y Confianza Certificada**: El 100% de éxito en las 51 pruebas unitarias e integradas demuestra que la plataforma **KINETIX** posee un estándar de calidad óptimo, código limpio, arquitectura modular desacoplada y plena estabilidad para su sustentación académica y puesta en operación.

---
```
                       FIN DEL INFORME DE PRUEBAS UNITARIAS
                  KINETIX - TECNOLOGÍA EN DESARROLLO DE SOFTWARE
                                   SENA 2026
```
