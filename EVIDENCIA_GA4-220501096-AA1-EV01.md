# DOCUMENTO DE EVIDENCIA: GA4-220501096-AA1-EV01
## API del Proyecto KINETIX (Backend RESTful & Base de Datos)

---

### Datos de la Evidencia
* **Programa de Formación**: Técnico en Desarrollo de Software - SENA
* **Código de Evidencia**: `GA4-220501096-AA1-EV01`
* **Nombre de la Evidencia**: API del proyecto
* **Nombre de la Aplicación**: **KINETIX**
* **Estudiante**: Mariana Montoya López

---

## 1. Resumen del Backend

Para la evidencia **GA4-220501096-AA1-EV01**, se desarrolló el backend con una arquitectura **API RESTful** para la plataforma **KINETIX**.

El servidor fue codificado en **Node.js** y se conecta con una base de datos relacional local (`db/database.js`). Se construyeron los endpoints utilizando los métodos HTTP estándar (**`GET`**, **`POST`**, **`PUT`**, **`DELETE`**), enviando y recibiendo información en formato **JSON (`application/json`)**.

---

## 2. Estructura del Backend (`Kinetix_App/`)

```
Kinetix_App/
├── db/
│   └── database.js                    # Base de datos local con datos de prueba
├── routes/
│   ├── auth.js                        # Rutas de autenticación (/api/auth)
│   ├── users.js                       # Rutas CRUD de usuarios (/api/users)
│   ├── services.js                    # Rutas CRUD de productos y servicios (/api/services)
│   └── exercises.js                   # Rutas CRUD de ejercicios (/api/exercises)
├── server.js                          # Servidor en Node.js que ejecuta la API y sirve la web
├── test_api.js                        # Script de pruebas automatizadas para la API REST
├── KINETIX_API_Postman_Collection.json # Colección de pruebas para Postman / Insomnia
└── EVIDENCIA_GA4-220501096-AA1-EV01.md # Documento técnico entregable
```

---

## 3. Endpoints de la API REST

### 3.1 Autenticación (`/api/auth`)
* **`POST /api/auth/login`**: Valida las credenciales (`email`, `password`) con hashing SHA-256 y retorna un token de sesión.
  ```json
  // Petición (Request):
  {
    "email": "alex@kinetix.com",
    "password": "12345678"
  }

  // Respuesta (Response 200 OK):
  {
    "status": "success",
    "message": "Inicio de sesión correcto.",
    "token": "kntx_token_9f8a...",
    "user": {
      "id": "usr-001",
      "name": "Coach Alex",
      "email": "alex@kinetix.com",
      "role": "admin"
    }
  }
  ```
* **`GET /api/auth/me`**: Consulta el perfil del usuario activo enviando la cabecera `Authorization: Bearer <token>`.

---

### 3.2 CRUD de Usuarios (`/api/users`)
* **`GET /api/users`**: Retorna el listado completo de usuarios o filtrado por rol (`?role=client`).
* **`GET /api/users/:id`**: Consulta la información de un usuario específico.
* **`POST /api/users`**: Registra un nuevo usuario en el sistema.
* **`PUT /api/users/:id`**: Modifica los datos de un usuario existente.
* **`DELETE /api/users/:id`**: Elimina a un usuario de la base de datos.

---

### 3.3 CRUD de Productos y Servicios (`/api/services`)
* **`GET /api/services`**: Consulta los planes de membresía y servicios del gimnasio.
* **`GET /api/services/:id`**: Consulta un servicio por su ID.
* **`POST /api/services`**: Registra un nuevo plan o servicio.
* **`PUT /api/services/:id`**: Actualiza el precio o detalles de un servicio.
* **`DELETE /api/services/:id`**: Elimina un servicio.

---

### 3.4 CRUD de Ejercicios (`/api/exercises`)
* **`GET /api/exercises`**: Consulta el catálogo de ejercicios (con opción de filtro `?muscle=chest`).
* **`POST /api/exercises`**: Registra un nuevo ejercicio.
* **`PUT /api/exercises/:id`**: Actualiza un ejercicio.
* **`DELETE /api/exercises/:id`**: Elimina un ejercicio del catálogo.

---

## 4. Pruebas Automatizadas de la API (`npm run test:api`)

```bash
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

## 5. Pruebas en Postman o Insomnia

El proyecto incluye el archivo `KINETIX_API_Postman_Collection.json`. Para realizar las pruebas:

1. Importar el archivo `KINETIX_API_Postman_Collection.json` en Postman o Insomnia.
2. Iniciar el servidor local (`npm start`).
3. Probar las peticiones `GET`, `POST`, `PUT` y `DELETE`.

---

## 6. Conclusiones

1. Se desarrollaron las API requeridas para la autenticación y el manejo de usuarios, productos/servicios y ejercicios.
2. La API REST utiliza el formato JSON para la transmisión de datos y los códigos de estado HTTP adecuados.
3. Se verificaron todas las rutas mediante pruebas automatizadas obteniendo resultados correctos.
