# 📑 DOCUMENTO DE EVIDENCIA: GA3-220501096-AA2-EV02
## Diseño Frontend que Cumple con los Requerimientos del Proyecto (KINETIX)

---

### 📄 Datos de la Evidencia
* **Programa de Formación**: Técnico en Desarrollo de Software - SENA
* **Código de Evidencia**: `GA3-220501096-AA2-EV02`
* **Nombre de la Evidencia**: Diseño frontend que cumpla con los requerimientos del proyecto
* **Nombre de la Aplicación**: **KINETIX**
* **Estudiante**: Mariana Montoya López

---

## 📌 1. Introducción y Descripción del Proyecto

En esta evidencia se presenta el desarrollo de la interfaz frontend funcional para la plataforma **KINETIX**, una aplicación diseñada para apoyar la administración de gimnasios y el seguimiento del entrenamiento de los clientes.

La interfaz incluye una **Barra Lateral (Sidebar)** para la navegación por módulos, un diseño adaptable con **Modo Claro y Modo Oscuro**, código **HTML5 semántico**, estilos en **CSS3** y funcionalidades interactivas programadas en **JavaScript**.

---

## 🛠️ 2. Estructura de Archivos del Proyecto (`Kinetix_App/`)

El prototipo entregado se encuentra estructurado en la carpeta `Kinetix_App`:

```
Kinetix_App/
├── index.html         # Estructura principal de la aplicación en HTML5
├── styles.css         # Estilos visuales en CSS3 (Rojo Kinetix, Modo Claro y Oscuro)
├── app.js             # Funcionalidades de la interfaz en JavaScript
├── server.js          # Servidor en Node.js que ejecuta la web
├── test.js            # Pruebas automatizadas del frontend
├── package.json       # Configuración del proyecto Node.js
└── README.md          # Guía de instalación y ejecución
```

---

## 🖥️ 3. Módulos e Interfaces Desarrolladas

1. **🔑 Inicio de Sesión / Autenticación**: Pantalla de ingreso con selector de rol (*Coach / Admin* o *Atleta / Cliente*), campo para contraseña y accesos rápidos en modo demo.
2. **👨‍💼 Dashboard (Inicio / Cobros)**: Vista administrativa con tarjetas de métricas (`INGRESOS TOTALES`, `ATLETAS ACTIVOS`, `MEMBRESÍAS POR VENCER`), tabla de clientes, modal para registrar pagos y envío de mensajes por WhatsApp.
3. **🏋️‍♂️ Atletas / PWA**: Vista del usuario atleta con su carnet digital de membresía (`74 DÍAS`) y lista interactiva de ejercicios para marcar la rutina del día.
4. **📋 Biblioteca de Ejercicios**: Catálogo visual de ejercicios con buscador por texto y filtro por grupo muscular (Pecho, Espalda, Piernas, Hombros/Brazos).
5. **⚖️ Registro Biométrico**: Formulario para ingresar peso, estatura, cintura y brazo, con cálculo automático del IMC (Índice de Masa Corporal) y gráfico de tendencia.
6. **☀️ / 🌙 Botón Modo Claro y Modo Oscuro**: Conmutador de tema visual en el encabezado.

---

## 🧪 4. Resultados de Pruebas Automatizadas (`npm test`)

Se ejecutó la suite de pruebas funcionales para validar la interfaz web:

```bash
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

## ⚖️ 5. Conclusiones

1. Se cumplieron todos los requerimientos establecidos para el desarrollo del frontend de la aplicación KINETIX.
2. La interfaz es intuitiva, responsive y permite navegar de manera fluida por todas las secciones del sistema.
3. Se verificó el funcionamiento correcto de las pantallas mediante pruebas automatizadas.
