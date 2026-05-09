# Viso Atelier (INGENEX) - Finished Web

Este repositorio contiene la web estática multipágina final para el estudio de ingeniería (Ingenex / Viso Atelier). Se ha unificado el diseño bajo el estilo de "Technical Brutalism / Soft Minimalism", asegurando que los estilos y componentes (Header y Footer) sean reutilizables y responsivos.

## 🚀 Cómo abrir el sitio

Dado que es un sitio web estático tradicional, no necesitas Node.js, npm, ni ningún framework complejo para ejecutarlo. 

Tienes dos opciones:

1. **Opción Rápida:**
   Simplemente haz doble clic en el archivo `index.html` para abrirlo en tu navegador web predeterminado. La navegación entre páginas funcionará perfectamente.

2. **Opción Recomendada (Live Server):**
   Si utilizas VS Code, instala la extensión "Live Server". Haz clic derecho sobre `index.html` y selecciona "Open with Live Server". Esto es ideal si planeas hacer modificaciones y quieres ver los cambios en tiempo real.

## 📁 Estructura del Proyecto

- `index.html`: Página principal con el hero de video scroll-driven.
- `projects.html`: Portafolio con botones de filtro (UI).
- `project_detail.html`: Plantilla de detalle de proyecto.
- `studio.html`: Página de filosofía y servicios.
- `journal.html`: Plantilla de blog/registro técnico.
- `contact.html`: Formulario de contacto y ubicación.
- `/assets`: Contiene el video `hero_bg_animation.mp4` para el Hero.
- `/js/tailwind-config.js`: Configuración centralizada de Tailwind CSS.
- `/js/main.js`: Lógica de interactividad (menú móvil y scroll-driven video).

## 🎬 Cómo cambiar el asset del Hero

El Hero principal de la Home (`index.html`) utiliza un video MP4 en lugar de un WebP animado. Esto se hizo porque los navegadores pueden controlar el `currentTime` de un archivo de video (MP4/WebM) de forma ultra fluida según el nivel de scroll del usuario, logrando el efecto deseado sin necesidad de Canvas pesados o dependencias externas.

Para cambiar el video:
1. Reemplaza el archivo `assets/hero_bg_animation.mp4` con tu nuevo video exportado desde After Effects/Premiere/Blender.
2. Si decides usar otro nombre o formato, abre `index.html` y modifica la línea 54:
   ```html
   <source src="assets/NUEVO_VIDEO.mp4" type="video/mp4">
   ```
3. El script en `js/main.js` detectará automáticamente la duración del nuevo video y ajustará el *scrub* del scroll proporcionalmente.

## 🛠️ Tecnologías Utilizadas

- **Tailwind CSS (CDN):** Para estilos utilitarios rápidos y un diseño atómico. La configuración personalizada está extraída a un archivo global.
- **Vanilla JavaScript:** Para el control del menú móvil y el cálculo del scroll fraction (mediante `requestAnimationFrame` para máximo rendimiento) sin bibliotecas extra.
- **Google Fonts:** Inter (Textos base) y Space Grotesk (Datos técnicos).
- **Material Symbols:** Iconografía limpia y técnica.
