# 📑 DOCUMENTO DE EVIDENCIA: GA3-220501096-AA2-EV01
## Mapa de Navegación y Evaluación de Usabilidad / Accesibilidad del Software (KINETIX)

---

### 📄 Datos de la Evidencia
* **Programa de Formación**: Técnico en Desarrollo de Software - SENA
* **Código de Evidencia**: `GA3-220501096-AA2-EV01`
* **Nombre de la Evidencia**: Mapa de navegación y evaluación de usabilidad/accesibilidad del software
* **Nombre de la Aplicación**: **KINETIX**
* **Estudiante**: Mariana Montoya López

---

## 📌 1. Mapa de Navegación del Sistema (Mermaid)

```mermaid
graph TD
    A[Inicio / Login KINETIX] --> B{Selección de Rol}
    B -->|Rol Coach / Admin| C[Dashboard Principal]
    B -->|Rol Atleta / Cliente| D[Vista PWA Atleta]

    C --> C1[Métricas KPIs & Ingresos]
    C --> C2[Gestión Membresías & Tabla Cobros]
    C2 --> C2_1[Enviar Comprobante WhatsApp]
    C2 --> C2_2[Modal Registro de Pago]

    C --> E[Planificador de Rutinas]
    C --> F[Biblioteca de Ejercicios API]
    C --> G[Registro Biométrico & IMC]

    D --> D1[Pase Digital 74 Días]
    D --> D2[Seguimiento Rutina del Día]

    F --> F1[Filtro por Grupo Muscular]
    G --> G1[Cálculo IMC & Histórico]
```

---

## ♿ 2. Evaluación de Usabilidad (Principios de Nielsen) y Accesibilidad

1. **Visibilidad del Estado del Sistema**: La aplicación muestra de forma clara el estado activo de los usuarios, las alertas de vencimiento de cuotas y el conmutador visual de modo oscuro y claro.
2. **Control y Libertad del Usuario**: La barra lateral permite navegar de forma libre entre todos los módulos sin bloquear la experiencia del usuario.
3. **Consistencia y Estándares**: Se maneja una paleta de colores uniforme con el **Rojo Kinetix (`#ef4444`)**, tipografía legible y botones de acción estándar.
4. **Prevención de Errores y Diagnóstico**: Los formularios cuentan con campos requeridos y mensajes de validación para evitar información incompleta.
5. **Accesibilidad Web**: Alto contraste entre el texto y el fondo, botones con tamaño adecuado y soporte para navegación con teclado.
