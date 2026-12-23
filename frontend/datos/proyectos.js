/*
  TUS PROYECTOS

  Para agregar uno:
    1. Guarda la captura en la carpeta imagenes/proyectos
    2. Copia un bloque completo, desde la { hasta la },
    3. Pégalo arriba de todos y cambia los textos

  Si no tienes captura, demo o código, déjalo vacío: ''
  El logo de cada tecnología sale solo. En el README dice cómo agregar uno nuevo.
  El orden de esta lista es el orden en la página.
*/

const proyectos = [
  {
    nombre: 'Esencial',
    resumen: 'Tienda en línea',
    descripcion: 'Una tienda con catálogo, carrito, cupones, pedidos e inventario. Cada rol (cliente, administrador, almacén y soporte) ve solo lo suyo, y no se vende más de lo que hay aunque dos personas compren a la vez. El servidor es gratis y se duerme, así que la primera carga puede tardar unos minutos.',
    tecnologias: ['Java', 'Spring Boot', 'Angular', 'SQL Server', 'Docker'],
    imagen: 'esencial.webp',
    demo: 'https://esencial-tienda.vercel.app',
    codigo: 'https://github.com/OmarP-J/E-Commerce-SpringBoot',
  },
  {
    nombre: 'Armario virtual',
    resumen: 'App para celular',
    descripcion: 'Guardas tu ropa y la app te arma combinaciones según el clima de donde estás. Trae un maniquí 3D que se ajusta a tus medidas.',
    tecnologias: ['Expo', 'React Native', 'TypeScript', 'Three.js'],
    imagen: 'armario-virtual.webp',
    demo: '',
    codigo: 'https://github.com/OmarP-J/armario-virtual',
  },
  {
    nombre: 'Comparador de CV',
    resumen: 'API en Python',
    descripcion: 'Lee un currículum y una oferta de trabajo, saca las habilidades de cada uno y dice qué tanto encajan.',
    tecnologias: ['Python', 'FastAPI', 'Pydantic', 'Docker'],
    imagen: '',
    demo: '',
    codigo: '',
  },
  {
    nombre: 'Detector de fraude',
    resumen: 'Machine learning',
    descripcion: 'Le pone un nivel de riesgo a cada transacción cuando llega y avisa si es sospechosa.',
    tecnologias: ['Python', 'scikit-learn', 'pandas', 'FastAPI', 'PostgreSQL'],
    imagen: '',
    demo: '',
    codigo: '',
  },
  {
    nombre: 'Este portfolio',
    resumen: 'Página web',
    descripcion: 'La página que estás viendo. No usa librerías ni backend, y para agregar un proyecto se edita un solo archivo.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    imagen: 'portfolio.webp',
    demo: '',
    codigo: 'https://github.com/OmarP-J/Portfolio',
  },
];
