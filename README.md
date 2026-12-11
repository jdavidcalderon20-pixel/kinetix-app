# 🏋️‍♂️ KINETIX - Aplicación de Gestión de Gimnasio & API REST

Este proyecto contiene la solución de la aplicación web **KINETIX** (Frontend POO + API REST Backend + Base de Datos Persistente), realizada para el programa de formación **Técnico en Desarrollo de Software** del **SENA**.

* **Estudiante**: Mariana Montoya López
* **Programa**: Técnico en Desarrollo de Software - SENA
* **Evidencias Cubiertas**:
  * `GA3-220501096-AA2-EV01`: Mapa de navegación y evaluación de usabilidad
  * `GA3-220501096-AA2-EV02`: Diseño frontend del proyecto
  * `GA4-220501096-AA1-EV01`: API del proyecto
  * `GA4-220501096-AA1-EV02`: Aplicación web funcional

---

## 📂 Estructura del Proyecto (`Kinetix_App`)

```
Kinetix_App/
├── db/
│   ├── database.js                    # Base de datos local persistente con datos semilla
│   └── kinetix_db.json                # Archivo JSON de almacenamiento persistente
├── routes/
│   ├── auth.js                        # Rutas para inicio de sesión y autenticación (/api/auth)
│   ├── users.js                       # Rutas CRUD de usuarios (/api/users)
│   ├── services.js                    # Rutas CRUD de productos y servicios (/api/services)
│   └── exercises.js                   # Rutas CRUD de ejercicios (/api/exercises)
├── index.html                         # Interfaz principal en HTML5 (Dashboard, Servicios, PWA, etc.)
├── styles.css                         # Estilos visuales en CSS3 (Rojo Kinetix, Modo Claro y Oscuro)
├── app.js                             # Lógica del cliente con Programación Orientada a Objetos (POO)
├── server.js                          # Servidor en Node.js que ejecuta la API y sirve la web
├── test.js                            # Pruebas automatizadas de la interfaz web (20/20)
├── test_api.js                        # Pruebas automatizadas de la API REST (14/14)
├── test_full_app.js                   # Pruebas integradas de la aplicación web funcional (17/17)
├── KINETIX_API_Postman_Collection.json # Colección de pruebas para importar en Postman
├── EVIDENCIA_GA3-220501096-AA2-EV01.md # Documento de usabilidad y mapa de navegación
├── EVIDENCIA_GA3-220501096-AA2-EV02.md # Documento del diseño frontend
├── EVIDENCIA_GA4-220501096-AA1-EV01.md # Documento técnico de la API REST
├── EVIDENCIA_GA4-220501096-AA1-EV02.md # Documento técnico de la aplicación web funcional
└── package.json                       # Configuración y scripts del proyecto Node.js
```

---

## 🚀 Cómo Ejecutar la Aplicación

### 1. Iniciar el Servidor
Abre una terminal en la carpeta del proyecto `Kinetix_App` y ejecuta:
```bash
npm start
```
* **Aplicación Web**: `http://localhost:3000`
* **API de Autenticación**: `http://localhost:3000/api/auth/login`
* **API de Usuarios**: `http://localhost:3000/api/users`
* **API de Servicios**: `http://localhost:3000/api/services`
* **API de Ejercicios**: `http://localhost:3000/api/exercises`

---

## 🧪 Pruebas Automatizadas

* **Pruebas de la Interfaz Web**:
  ```bash
  npm test
  ```
* **Pruebas de la API REST Backend**:
  ```bash
  npm run test:api
  ```
* **Pruebas Integradas de la Aplicación Web Completa (GA4-AA1-EV02)**:
  ```bash
  npm run test:app
  ```

---

## 📬 Pruebas con Postman

1. Abre Postman e importa el archivo `KINETIX_API_Postman_Collection.json`.
2. Inicia el servidor local (`npm start`).
3. Puedes ejecutar las peticiones de consulta, creación, modificación y eliminación (`GET`, `POST`, `PUT`, `DELETE`).
