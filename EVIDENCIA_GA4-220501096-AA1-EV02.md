#  DOCUMENTO DE EVIDENCIA: GA4-220501096-AA1-EV02
## Aplicación Web Funcional KINETIX (Frontend POO + Backend REST API + Base de Datos)

---

### Datos de la Evidencia
* **Programa de Formación**: Técnico en Desarrollo de Software - SENA
* **Código de Evidencia**: `GA4-220501096-AA1-EV02`
* **Nombre de la Evidencia**: Aplicación web funcional
* **Nombre de la Aplicación**: **KINETIX**
* **Estudiante**: Mariana Montoya López

---

## 1. Introducción y Resumen de la Evidencia

Para el desarrollo de la evidencia **GA4-220501096-AA1-EV02**, se construyó y consolidó la **aplicación web funcional** para la plataforma **KINETIX** (Sistema de Gestión para Gimnasios y Seguimiento de Atletas).

La solución integra de manera completa e interactiva el **Frontend Web** (HTML5 semántico, CSS3 y JavaScript ES6 modular con Programación Orientada a Objetos) con el **Backend en Node.js**, consumiendo la **API RESTful** y sincronizando los datos en tiempo real con la base de datos persistente (`db/kinetix_db.json`).

Se implementaron dos módulos principales de negocio con operaciones CRUD completas:
1. **Módulo de Gestión de Usuarios y Atletas**: Crear, consultar, editar y eliminar usuarios en tiempo real.
2. **Módulo de Gestión de Productos y Servicios (Membresías)**: Crear, consultar, modificar precios/vigencias y eliminar planes del catálogo comercial.

---

## 2. Arquitectura de Software y Programación Orientada a Objetos (POO)

El cliente web en JavaScript (`app.js`) fue estructurado siguiendo el paradigma de **Programación Orientada a Objetos (POO)** mediante clases ES6 para garantizar modularidad, mantenibilidad y separación de responsabilidades:

```mermaid
classDiagram
    class KinetixApp {
        +KinetixAPI api
        +UserManager userManager
        +ServiceManager serviceManager
        +init()
        +iniciarNavegacionSidebar()
        +iniciarModoClaroOscuro()
        +iniciarFormularioBiometria()
        +iniciarRegistroPagos()
    }

    class KinetixAPI {
        +baseUrl: string
        +request(endpoint, method, data)
        +getUsers(role)
        +createUser(userData)
        +updateUser(id, userData)
        +deleteUser(id)
        +getServices()
        +createService(serviceData)
        +updateService(id, serviceData)
        +deleteService(id)
        +getExercises(muscle)
        +login(email, password)
    }

    class UserManager {
        +KinetixAPI api
        +users: Array
        +init()
        +loadUsers()
        +renderTable(list)
        +openCreateModal()
        +openEditModal(userId)
        +handleSubmit(event)
        +handleDelete(id, name)
        +updateKpis(list)
    }

    class ServiceManager {
        +KinetixAPI api
        +services: Array
        +init()
        +loadServices()
        +renderGrid(list)
        +openCreateModal()
        +openEditModal(serviceId)
        +handleSubmit(event)
        +handleDelete(id, name)
    }

    KinetixApp --> KinetixAPI : Instancia
    KinetixApp --> UserManager : Coordina
    KinetixApp --> ServiceManager : Coordina
    UserManager --> KinetixAPI : Consume endpoints /api/users
    ServiceManager --> KinetixAPI : Consume endpoints /api/services
```

---

## 3. Módulo de Gestión de Usuarios (CRUD en Tiempo Real)

El módulo de usuarios permite la administración integral de las cuentas de acceso y fichas de atletas del gimnasio:

* **Consulta (`GET /api/users`)**: Renderizado dinámico de la tabla en la pantalla de Inicio con filtros por rol (*Atleta / Cliente* o *Coach / Administrador*) y buscador en vivo por nombre o correo.
* **Creación (`POST /api/users`)**: Ventana modal interactiva (`#user-modal`) con validación de campos obligatorios, correo único y encriptación de contraseña mediante **SHA-256**.
* **Actualización (`PUT /api/users/:id`)**: Botón `Editar` en cada fila de la tabla que precarga la información del usuario para modificar su estado de membresía (*Activo, Por Vencer, Vencido*), plan asignado o teléfono.
* **Eliminación (`DELETE /api/users/:id`)**: Botón `Borrar` con diálogo de confirmación que elimina el registro de la base de datos y actualiza la tabla y las tarjetas KPI al instante.

---

## 4. Módulo de Gestión de Servicios y Membresías (CRUD en Tiempo Real)

El módulo de servicios administra el catálogo comercial de planes de entrenamiento del gimnasio:

* **Consulta (`GET /api/services`)**: Grilla responsiva de tarjetas en la vista **Servicios** con precios formateados en Pesos Colombianos (`$ COP`), duración en días, tipo de plan y estado activo/inactivo.
* **Creación (`POST /api/services`)**: Modal interactivo (`#service-modal`) que permite ingresar nombre del plan, tipo de suscripción, valor en pesos colombianos (`$ COP`), duración y descripción de beneficios.
* **Actualización (`PUT /api/services/:id`)**: Opción de editar precios o periodos de vigencia de las membresías existentes.
* **Eliminación (`DELETE /api/services/:id`)**: Opción de eliminar planes descontinuados del catálogo.

---

## 5. Resultados de las Pruebas Integradas (`npm run test:app`)

Se implementó una suite de pruebas integradas (`test_full_app.js`) que valida el ciclo de vida completo de la aplicación web, el servicio de archivos estáticos y las operaciones CRUD:

```bash
========================================================================
PRUEBAS INTEGRADAS: APLICACIÓN WEB FUNCIONAL KINETIX (GA4-AA1-EV02)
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
RESULTADO FINAL: 17 Pruebas Pasadas | 0 Fallidas
------------------------------------------------------------------------
¡La Aplicación Web Funcional superó el 100% de las pruebas integradas!
```

---

## 6. Guía de Ejecución para el Instructor

### Paso 1: Iniciar la Aplicación Web
En la consola de comandos de la carpeta `Kinetix_App`:
```bash
npm start
```
Abrir el navegador en: **`http://localhost:3000`**

### Paso 2: Ejecutar las Pruebas de la Aplicación
En una segunda consola de comandos:
```bash
npm run test:app
```

---

## 7. Conclusiones

1. **Integración Completa**: Se logró conectar de forma 100% funcional el frontend con el backend y la base de datos persistente mediante llamadas asíncronas `fetch()`.
2. **Buenas Prácticas de Programación**: Se utilizó Programación Orientada a Objetos (POO) en JavaScript para la gestión modular de la API y los estados de los datos.
3. **Calidad y Validación**: Se obtuvo una cobertura del 100% de pruebas pasadas (17/17) tanto en el servidor como en los módulos CRUD de usuarios y servicios.
