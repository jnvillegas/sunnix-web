# SUNNIX - Soluciones Digitales e IT

Sitio web oficial y landing page de **SUNNIX**, un partner tecnológico que ayuda a empresas de servicios B2B a captar oportunidades desde su web y gestionarlas con claridad mediante la integración de soluciones de Web + CRM + Automatización.

## 🚀 Características del Proyecto

- **Diseño Premium y Moderno:** Basado en el sistema de diseño de SUNNIX con una paleta limpia, acentos en verde tecnología (`#19C37D`) y tipografía contrastante (Inter Tight e Inter).
- **Interacciones Fluidas:** Menú móvil interactivo, acordeones de FAQ animados con transiciones suaves, y animaciones de aparición al hacer scroll (Scroll Reveal) utilizando `IntersectionObserver` de forma eficiente.
- **Formulario Comercial Validado:** Formulario de solicitud de diagnóstico con validación del lado del cliente que genera automáticamente un mensaje estructurado y redirige al usuario a WhatsApp Business para un seguimiento inmediato.
- **Optimización SEO y Accesibilidad:** Implementación de etiquetas meta semánticas, Open Graph para redes sociales, microdatos JSON-LD (Schema.org), estructura jerárquica limpia y soporte para navegación por teclado (skip-to-content).
- **Carga Ultra Rápida:** Sitio estático puro desarrollado en HTML, CSS y JS vanilla, sin dependencias ni frameworks pesados para maximizar los Core Web Vitals.

## 📁 Estructura del Directorio

```bash
├── assets/             # Recursos visuales (imágenes de equipo, logo, fondos)
├── index.html          # Estructura HTML5 semántica y metadatos SEO
├── styles.css          # Estilos detallados del sistema de diseño (variables, componentes y responsive)
├── script.js           # Lógica JavaScript (animaciones, validaciones, interactividad)
├── PRODUCT.md          # Documento de definición de producto, audiencia y objetivos
├── DESIGN.md           # Especificaciones detalladas del sistema de diseño y componentes
├── .gitignore          # Archivos excluidos del control de versiones
└── README.md           # Esta guía de documentación
```

## 🛠️ Tecnologías Utilizadas

- **HTML5:** Marcado semántico y accesible.
- **CSS3:** Estilos vanilla organizados con variables personalizadas (Custom Properties) para un mantenimiento sencillo.
- **JavaScript (ES6+):** Manipulación del DOM y lógica interactiva sin dependencias externas.
- **Google Fonts:** Tipografías *Inter Tight* (para títulos y visuales) e *Inter* (para lectura fluida de textos).

## 💻 Cómo Ejecutar Localmente

Al ser un sitio web estático, no requiere de una etapa de compilación. Simplemente puedes abrir el archivo `index.html` en cualquier navegador web moderno.

Para una mejor experiencia con soporte de recarga en vivo (Live Reload) durante el desarrollo, puedes utilizar extensiones de tu editor (como Live Server en VS Code) o levantar un servidor web local sencillo:

```bash
# Si tienes Python instalado:
python -m http.server 8000

# O utilizando Node.js:
npx serve .
```

Luego abre [http://localhost:8000](http://localhost:8000) o el puerto indicado en tu navegador.

## 🌐 Despliegue en GitHub Pages

Este proyecto está listo para ser alojado de forma gratuita en **GitHub Pages**. Para activarlo:

1. Crea un repositorio en GitHub y sube este código.
2. En la página de tu repositorio en GitHub, ve a **Settings** (Configuración) > **Pages**.
3. En la sección **Build and deployment**, selecciona la rama `main` (o `master`) y la carpeta `/ (root)` como origen.
4. Haz clic en **Save** (Guardar). ¡Tu sitio estará en línea en pocos minutos!
