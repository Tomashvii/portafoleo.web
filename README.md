# Portafolio · Tomás Ortiz Pinilla

Sitio estático (HTML, CSS y JavaScript sin dependencias) con mi propuesta como desarrollador freelance, proyectos en vivo, servicio de agentes de IA y trayectoria.

## Estructura

```
index.html          Contenido de la página
css/styles.css      Estilos, paleta y animaciones
js/projects.js      Lista de proyectos (nombre, descripción, stack y URL en vivo)
js/main.js          Interacciones: scroll horizontal, revelados, cursor, flujo de IA
assets/fotos/       Tus fotos del hero (ver LEEME.md)
```

## Tareas comunes

- **Cambiar o agregar un proyecto:** edita `js/projects.js`. Si el proyecto tiene sitio publicado, pon la URL en `live` y la tarjeta abrirá el sitio. Si `live` es `null`, la tarjeta abre una ficha con el caso de estudio y un botón para pedir demo.
- **Poner tus fotos:** copia `foto-1.jpg`, `foto-2.jpg` y `foto-3.jpg` en `assets/fotos/`.
- **Ver en tu computador:** abre `index.html` en el navegador, o ejecuta `python -m http.server` en esta carpeta y entra a `http://localhost:8000`.

## Publicar con GitHub Pages

1. En GitHub: Settings, Pages.
2. En "Build and deployment" elige "Deploy from a branch", rama `main` y carpeta `/ (root)`.
3. En un minuto queda en `https://tomashvii.github.io/portafoleo.web/`.

El archivo `.nojekyll` ya está incluido para que GitHub sirva los archivos tal cual.
