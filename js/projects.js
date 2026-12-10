/*
  Proyectos del portafolio.
  - "live": URL pública del proyecto. Si existe, la tarjeta abre el sitio en vivo.
  - Si "live" es null, la tarjeta abre una ficha con el caso de estudio y un botón para pedir demo.
    Cuando publiques el proyecto, pega aquí su URL y la tarjeta enlazará directo al sitio.
  - "art": estilo de la ilustración generativa de la tarjeta (ver css/styles.css, .art--*).
*/
window.PROJECTS = [
  {
    id: "novawall",
    name: "NovaWall",
    kind: "E-commerce · Landing page",
    year: "2025",
    live: "https://novawall.store",
    color: "orange",
    art: "wall",
    desc: "Sitio comercial para una marca colombiana de papel de colgadura premium: catálogo de diseños exclusivos, venta e instalación, con SEO local para posicionar en Google.",
    features: ["Catálogo visual por colecciones", "SEO técnico y sitemap", "Contacto directo para cotizar instalación"],
    stack: ["HTML5", "CSS3", "JavaScript", "SEO"]
  },
  {
    id: "bodega17",
    name: "Bodega 17",
    kind: "Sitio web · SEO",
    year: "2025",
    live: "https://tomashvii.github.io/webb-bodega1777/",
    color: "blue",
    art: "aperture",
    desc: "Sitio multipágina para una locación en Bogotá que se alquila para eventos, bodas, sesiones fotográficas y producciones audiovisuales. Optimizado para aparecer en búsquedas locales.",
    features: ["Páginas por tipo de evento", "Metadatos y datos estructurados para SEO", "Diseño enfocado en reservas"],
    stack: ["HTML5", "CSS3", "JavaScript", "SEO"]
  },
  {
    id: "pideya",
    name: "PideYa.shop",
    kind: "Tienda online",
    year: "2026",
    live: null,
    color: "purple",
    art: "galaxy",
    desc: "Tienda online con temática de galaxia y sin pasarela de pago: el cliente arma su carrito y el pedido llega por WhatsApp con productos, cantidades, precios y total en pesos.",
    features: ["Buscador que ignora tildes y mayúsculas", "Promociones con fecha de fin y alertas de stock bajo", "Galería de fotos y videos por producto", "Panel de administración"],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Supabase"]
  },
  {
    id: "sushigo",
    name: "Sushi en Casa GO",
    kind: "Plataforma de pedidos · PWA",
    year: "2026",
    live: "https://tomashvii.github.io/SushiencasaGO/",
    color: "pink",
    art: "route",
    desc: "Plataforma de domicilios para Sushi en Casa: menú para el cliente, tablet de cocina con comandas en tiempo real y panel de administrador. El domicilio se calcula solo según distancia y hora pico.",
    features: ["Pin en el mapa y zona de cobertura", "Tarifa dinámica calculada en el servidor", "Comandas en tiempo real e impresión de factura", "Métricas, cupones y tarifas desde el panel"],
    stack: ["React", "TypeScript", "Supabase", "Realtime", "Leaflet", "PWA"]
  },
  {
    id: "sarab",
    name: "Sarab",
    kind: "Sitio web · Restaurante",
    year: "2025",
    live: "https://tomashvii.github.io/pagina-web-restaurante-/",
    color: "orange",
    art: "plates",
    desc: "Sitio para un restaurante de comida rápida: menú por categorías, chefs, testimonios y formulario de contacto y reservas.",
    features: ["Menú por categorías", "Formulario de reservas", "Diseño responsive"],
    stack: ["HTML5", "CSS3", "JavaScript"]
  },
  {
    id: "styles",
    name: "Styles",
    kind: "App móvil · Proyecto de grado",
    year: "2026",
    live: "https://stylesp.netlify.app/",
    color: "blue",
    art: "phone",
    desc: "Aplicación móvil que conecta marcas de ropa emergentes de Bogotá con personas que buscan inspiración en moda. Lidero el producto de punta a punta: requisitos, arquitectura, frontend y documentación.",
    features: ["Autenticación y onboarding", "Feed social de outfits", "Perfiles de marcas", "MVP en pruebas controladas con usuarios"],
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL"]
  }
];
