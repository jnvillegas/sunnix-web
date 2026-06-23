---
name: SUNNIX
description: Soluciones digitales e IT para empresas de servicios B2B
colors:
  primary: "#19C37D"
  primary-hover: "#14A86D"
  primary-light: "rgba(25,195,125,0.08)"
  primary-glow: "rgba(25,195,125,0.3)"
  dark-bg: "#0F172A"
  dark-card: "#1E293B"
  text-dark: "#0F172A"
  text-light: "#FFFFFF"
  text-gray: "#64748B"
  text-muted: "#475569"
  body-bg: "#FFFFFF"
  section-bg-light: "#F8FAFC"
  section-bg-alt: "#F1F5F9"
  border-color: "#E2E8F0"
  border-color-dark: "#334155"
typography:
  display:
    fontFamily: "'Inter Tight', sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.2rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Inter Tight', sans-serif"
    fontSize: "clamp(2rem, 3.5vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "'Inter Tight', sans-serif"
    fontSize: "clamp(1.2rem, 2vw, 1.58rem)"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "'Inter', sans-serif"
    fontSize: "clamp(0.95rem, 1.2vw, 1.1rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Inter', sans-serif"
    fontSize: "0.85rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.03em"
rounded:
  sm: "8px"
  md: "16px"
  lg: "24px"
  full: "9999px"
spacing:
  section-y: "100px"
  container-x: "24px"
  grid-gap: "30px"
  card-padding: "45px"
  form-gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.text-light}"
    rounded: "{rounded.full}"
    padding: "16px 32px"
    typography: "label"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.text-light}"
    rounded: "{rounded.full}"
    padding: "16px 32px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    padding: "16px 32px"
    border: "2px solid {colors.primary}"
  card-service:
    backgroundColor: "{colors.body-bg}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
  card-case:
    backgroundColor: "{colors.section-bg-light}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.lg}"
  input-field:
    backgroundColor: "{colors.body-bg}"
    textColor: "{colors.text-dark}"
    rounded: "{rounded.md}"
    padding: "16px"
    border: "1px solid {colors.border-color}"
---

# Design System: SUNNIX

## 1. Overview

**Creative North Star: "El Laboratorio Digital"**

SUNNIX comunica soluciones digitales e IT para empresas de servicios B2B con un enfoque profesional, con carácter y moderno. El sistema visual es limpio y preciso, cada elemento está donde debe estar y nada compite por atención innecesariamente. El verde tecnología #19C37D funciona como acento quirúrgico: aparece en CTAs, hover states y detalles clave, pero no inunda la interfaz.

Este sistema rechaza explícitamente la estética recargada de software factory tradicional (oscuridad, gradients, iconografía excesiva) y el corporativismo IT genérico (fondos oscuros con stock imagery). En su lugar, apuesta por claridad visual, confianza profesional y una ejecución moderna pero sobria.

**Key Characteristics:**
- Clean y preciso — cada píxel tiene un propósito
- Carácter sin estridencia — el verde acento aparece en el momento justo
- Moderno pero profesional — no experimental, no frágil
- Blanco como canvas dominante con secciones alternas sutiles
- Cards con bordes suaves (24px radius) y elevación sutil en hover

## 2. Colors

La paleta es clara, profesional, con un verde tecnología como único acento cromático. El blanco domina el canvas; el verde aparece en CTAs, hover states y elementos interactivos.

### Primary
- **Verde Tecnología Sobrio** (#19C37D): Color de marca y único acento. Se usa en CTAs primarios, hover states, icon boxes, badges y detalles decorativos puntuales. Nunca como fondo de sección.

### Neutral
- **Body BG** (#FFFFFF): Canvas principal. Todas las secciones de contenido van sobre este fondo.
- **Section BG Light** (#F8FAFC): Fondo alterno para romper ritmo (services, testimonials, contact).
- **Section BG Alt** (#F1F5F9): Fondo de contraste fino para casos de uso o features destacados.
- **Text Dark** (#0F172A): Títulos y body texto. Contraste máximo.
- **Text Gray** (#64748B): Subtítulos, descripciones, metadata. Suficiente contraste sobre blanco.
- **Text Muted** (#475569): Texto secundario con énfasis medio.
- **Border Color** (#E2E8F0): Divisores, bordes de cards, inputs en reposo.
- **Dark BG** (#0F172A): Fondos oscuros del footer o overlays. Texto claro sobre este fondo.
- **Dark Card** (#1E293B): Cards sobre fondo oscuro.

### Named Rules
**La Regla del Acento Quirúrgico.** El verde aparece en ≤10% de cualquier pantalla. Su función es guiar la atención a acciones clave, no decorar el fondo. Si un elemento no es interactivo ni de marca, no lleva verde.

## 3. Typography

**Display Font:** Inter Tight (700 weight)
**Body Font:** Inter (400 weight)

Inter Tight e Inter forman un dúo técnico y legible, con carácter sans-serif moderno pero sin afectación. La jerarquía tipográfica es el principal mecanismo de claridad visual: tamaños contrastantes y pesos marcados eliminan la ambigüedad.

### Hierarchy
- **Display** (700, clamp(2.5rem, 5vw, 4.2rem), 1.1, -0.02em): Hero headlines y títulos de sección grandes. Solo en páginas de alto impacto. Letter-spacing negativo para compactarlo visualmente.
- **Headline** (700, clamp(2rem, 3.5vw, 2.6rem), 1.15): Títulos de sección estándar (section-title).
- **Title** (600, clamp(1.2rem, 2vw, 1.58rem), 1.3): Títulos de cards, nombres de servicios, encabezados de accordion.
- **Body** (400, clamp(0.95rem, 1.2vw, 1.1rem), 1.6): Párrafos, descripciones, contenido general. Máximo 70ch de ancho.
- **Label** (500, 0.85rem, 1.4, 0.03em): Badges, CTAs, botones, metadata, form labels. Uppercase en badges.

### Named Rules
**La Regla del Inter Tight.** Inter Tight se usa exclusivamente para títulos. Nunca como body o labels. La separación de roles tipográficos es la base de la jerarquía visual.

## 4. Elevation

El sistema es predominantemente plano. No se usan sombras estructurales ni superposición tonal de capas. La profundidad aparece solo como respuesta a interacción del usuario: hover en cards (elevación sutil con sombra verde) y hover en botones (glow + translateY).

### Shadow Vocabulary
- **Shadow Hover** (0 4px 14px rgba(25,195,125,0.4)): Glow en hover de botones primarios y CTAs.
- **Shadow Card Hover** (var(--shadow-xl)): Elevación de cards en hover. Combinado con translateY(-10px).
- **Shadow Card Rest** (0 10px 30px rgba(0,0,0,0.015), 0 1px 3px rgba(0,0,0,0.01)): Sombra mínima en cards en reposo. Apenas perceptible.

### Named Rules
**La Regla Plano-por-Defecto.** Las superficies son planas en reposo. Las sombras aparecen solo como respuesta a estado (hover, focus). Nunca hay sombras decorativas estáticas.

## 5. Components

### Buttons
- **Shape:** Totalmente redondeados (9999px / pill). Texto en semibold (500), 0.85rem, uppercase en variante primaria.
- **Primary:** Fondo verde (#19C37D), texto blanco, padding 16px 32px. Hover: fondo más oscuro (#14A86D), glow box-shadow, translateY(-2px).
- **Secondary:** Outline verde (2px solid #19C37D), texto verde, fondo transparente. Hover: fondo verde, texto blanco.
- **Link:** Texto sin fondo con flecha `→`. Hover: translateX(4px) en la flecha. Usado como CTA secundaria dentro de cards.
- **Large:** Padding 18px 40px, font-size 1.02rem. Para la hero CTA principal.

### Cards
- **Corner Style:** Curva generosa (24px, var(--radius-lg)).
- **Background:** Blanco (#FFFFFF) o Section BG Light (#F8FAFC) según la sección.
- **Shadow Strategy:** Plano en reposo (sombra mínima o border sutil). Hover: elevación con sombra verde + translateY(-10px).
- **Border:** 1px solid #E2E8F0 en reposo. Hover: border-color cambia a green glow sutil.
- **Internal Padding:** 45px top, 35px sides y bottom. Denso pero aireado.

### Inputs / Fields
- **Style:** Borde 1px #E2E8F0, fondo blanco, radius 16px (var(--radius-md)). Padding interno 16px.
- **Focus:** Borde cambia a verde #19C37D con un ring sutil (box-shadow verde 0 0 0 3px rgba(25,195,125,0.15)).
- **Error:** Borde rojo #EF4444, mensaje de error debajo en 0.8rem.
- **Select:** Chevron personalizado. Misma altura que inputs.

### Navigation
- **Style:** Fixed top, fondo transparente inicial, backdrop-filter blur(16px) al hacer scroll.
- **Typography:** Inter, 0.95rem, semibold (500), color #64748B → hover #0F172A.
- **States:** Underline animation (::after, width 0→100% on hover). Active link: color oscuro + underline full.
- **Mobile:** Off-canvas fullscreen panel. Nav links verticales centrados.

### Accordion
- **Style:** Border-bottom separator (#E2E8F0). Sin border-radius. Full-width header clickable.
- **Icon:** Cross/plus animado con pseudo-elements (horizontal bar + vertical bar que rota 90deg al abrir).
- **Active State:** Título en verde (#19C37D), icono gira. Content expande con max-height transition.

### Icon Box
- **Style:** 56x56, fondo verde con 12px radius, icono blanco centrado. Hover: scale(1.05).

## 6. Do's and Don'ts

### Do:
- **Do** usar el verde #19C37D como acento quirúrgico en CTAs y hover states.
- **Do** mantener fondos blancos (#FFFFFF) como canvas dominante.
- **Do** usar section-bg-light (#F8FAFC) para romper el ritmo entre secciones.
- **Do** usar Inter Tight exclusivamente para títulos e Inter para body.
- **Do** usar pill-radius (9999px) en botones y radius-lg (24px) en cards.
- **Do** mantener las cards planas en reposo con elevación solo en hover.
- **Do** priorizar claridad y espacio negativo sobre decoración innecesaria.
- **Do** mantener una jerarquía tipográfica contrastante como mecanismo principal de claridad.

### Don't:
- **Don't** usar el verde como fondo de sección o superficie. Solo como acento interactivo o decorativo puntual.
- **Don't** agregar sombras decorativas estáticas a las cards. Solo en hover.
- **Don't** usar gradients, glassmorphism, blobs, neón o fondos recargados.
- **Don't** imitar el estilo de software factory clásico: dark themes con iconografía excesiva, múltiples CTAs compitiendo, bloques de texto densos.
- **Don't** caer en corporate IT genérico: fondos oscuros con gradients, stock photography, iconos cartoon.
- **Don't** usar frases grandilocuentes de agencia creativa. El diseño debe ser profesional y directo.
- **Don't** usar Inter Tight para body text o labels. Su rol exclusivo es titulado.
- **Don't** sobrecargar el hero con múltiples elementos. Claridad sobre cantidad.
