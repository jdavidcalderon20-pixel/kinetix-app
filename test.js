/*
 * Proyecto: KINETIX - Aplicación de Gestión de Gimnasios
 * Estudiante: Mariana Montoya López
 * Programa: Técnico en Desarrollo de Software - SENA
 * Script de pruebas funcionales para la interfaz web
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

// 1. Verificar archivos de la aplicación
console.log("1. Verificación de archivos:");
const archivosRequeridos = ['index.html', 'styles.css', 'app.js', 'package.json', 'server.js'];
archivosRequeridos.forEach(archivo => {
    probar(fs.existsSync(path.join(__dirname, archivo)), `Existe el archivo '${archivo}'`);
});

// 2. Verificar reglas CSS
console.log("\n2. Verificación de estilos CSS:");
const contenidoCss = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf-8');
probar(contenidoCss.includes('#ef4444') || contenidoCss.includes('#dc2626'), "Color principal rojo Kinetix configurado");
probar(contenidoCss.includes('#22d3ee') || contenidoCss.includes('#00eefc'), "Color secundario cian configurado");
probar(contenidoCss.includes('#0b0d0f') || contenidoCss.includes('#131315'), "Color de fondo oscuro configurado");
probar(contenidoCss.includes('data-theme="light"'), "Soporte para modo claro / oscuro");

// 3. Verificar estructura HTML5
console.log("\n3. Verificación de maquetación HTML5:");
const contenidoHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf-8');
probar(contenidoHtml.includes('<header') && contenidoHtml.includes('<nav') && contenidoHtml.includes('<main'), "Etiquetas semánticas HTML5");
probar(contenidoHtml.includes('sidebar-nav') || contenidoHtml.includes('role="tablist"'), "Navegación principal configurada");
probar(contenidoHtml.includes('btn-theme-toggle'), "Botón de cambio de modo claro / oscuro");
probar(contenidoHtml.includes('id="screen-inicio"'), "Vista principal de inicio");
probar(contenidoHtml.includes('id="screen-atletas"'), "Vista PWA de atletas");
probar(contenidoHtml.includes('KINETIX') && !contenidoHtml.includes('KINETIX Precision'), "Nombre unificado KINETIX");

// 4. Verificar funciones JavaScript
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
    console.error("⚠️ Se encontraron errores en algunas pruebas.");
    process.exit(1);
}
