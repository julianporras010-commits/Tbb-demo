// Todo el contenido del sitio. Regla de oro: solo datos confirmados.
// Fuentes: referencias/hallazgos-instagram.md, la guía de marca (Claude Docs) y Tripadvisor (carta anterior).
import type { CategoriaId, ConfigTbb, Producto, Sede, SedeId } from './tipos';

export const config: ConfigTbb = {
  marca: {
    nombre: 'The Burger Bistro',
    lema: '¿Antojo de algo brutal?',
    redes: {
      instagram: 'https://www.instagram.com/theburgerbistro.co/',
      linktree: 'https://linktr.ee/theburgerbistro.co',
      facebook: 'https://www.facebook.com/theburgerbistro.s/',
      tiktok: 'https://www.tiktok.com/@theburgerbistro',
      rappi: 'https://www.rappi.com.co/sogamoso/restaurantes/category/hamburguesa',
    },
    google: {
      calificacion: 4.2,
      resenas: 299,
      url: 'https://www.google.com/maps/search/?api=1&query=The+Burger+Bistro+Sogamoso',
    },
    calificaciones: [
      {
        plataforma: 'Rappi',
        valor: '4,5',
        detalle: 'Primera en hamburguesas a domicilio en Sogamoso',
        url: 'https://www.rappi.com.co/sogamoso/restaurantes/category/hamburguesa',
      },
      {
        plataforma: 'Facebook',
        valor: '64 %',
        detalle: 'Recomienda, en 12 reseñas',
        url: 'https://www.facebook.com/theburgerbistro.s/',
      },
    ],
    resenas: [],
    credito: { nombre: 'KovalTec Digital Studio', url: 'https://kovaltecstudios.com' },
  },

  sedes: [
    {
      id: 'sog',
      codigo: 'SOG',
      ciudad: 'Sogamoso',
      direccion: 'Cra. 11 #25-13',
      referencia: 'Frente al Parque Recreacional del Norte',
      mapsQuery: 'The Burger Bistro, Cra. 11 #25-13, Sogamoso, Boyacá',
      horario: {
        dias: [0, 1, 2, 3, 4, 5, 6],
        abre: '12:00',
        cierra: '23:00',
        fuente: 'Google Maps y Tripadvisor (2026-11-26)',
        tramos: [
          { dias: [0, 1, 2, 3, 4], abre: '12:00', cierra: '22:00' },
          { dias: [5, 6], abre: '12:00', cierra: '23:00' },
        ],
      },
      whatsapp: '573157868805',
    },
    {
      id: 'dui',
      codigo: 'DUI',
      ciudad: 'Duitama',
      direccion: 'Av. Las Américas #25-54', // Tarjeta del local (2026-12-05)
      mapsQuery: 'The Burger Bistro, Av. Las Américas #25-54, Duitama, Boyacá',
      horario: {
        dias: [0, 1, 2, 3, 4, 5, 6],
        abre: '12:00',
        cierra: '23:00',
        fuente: 'Historia destacada "Horarios" de @theburgerbistro.co (pieza "TBB Duitama - Sogamoso")',
        tramos: [
          { dias: [0, 1, 2, 3, 4], abre: '12:00', cierra: '22:00' },
          { dias: [5, 6], abre: '12:00', cierra: '23:00' },
        ],
      },
      whatsapp: '573157904401',
    },
    {
      id: 'tun',
      codigo: 'TUN',
      ciudad: 'Tunja',
      direccion: 'Ed. Garden Tower',
      mapsQuery: 'Edificio Garden Tower, Tunja, Boyacá',
      // La pieza dice vie-sáb "12:00M a 12:00 PM" (error de la pieza): se toma como medianoche; confirmar con TBB.
      horario: {
        dias: [0, 1, 2, 3, 4, 5, 6],
        abre: '12:00',
        cierra: '24:00',
        fuente: 'Historia destacada "Horarios" de @theburgerbistro.co (pieza "The Burger Bistro TUNJA")',
        tramos: [
          { dias: [0, 1, 2], abre: '12:00', cierra: '22:00' },
          { dias: [3, 4], abre: '12:00', cierra: '23:00' },
          { dias: [5, 6], abre: '12:00', cierra: '24:00' },
        ],
      },
      whatsapp: null,
    },
  ],

  categorias: [
    { id: 'hamburguesas', nombre: 'Hamburguesas' },
    { id: 'perros', nombre: 'Perros' },
    { id: 'papas', nombre: 'Papas' },
    { id: 'combos', nombre: 'Combos' },
    { id: 'kids', nombre: 'Bistro Kids' },
    { id: 'bebidas', nombre: 'Bebidas' },
  ],

  productos: [
    {
      id: 'bistro-burger',
      nombre: 'Bistro Burger',
      categoria: 'hamburguesas',
      descripcion: 'La de la casa: cerdo en cubos, guacamole y maduro.',
      ingredientes: [
        'carne de 160 g', 'pan artesanal', 'cerdo en cubos', 'mozzarella', 'guacamole', 'sour cream',
        'maduro', 'cebolla caramelizada', 'tomate', 'lechuga', 'salsa de la casa',
      ],
      precio: 20500,
      fuentePrecio: 'tripadvisor-carta-anterior',
      foto: { src: '/images/bistro-burger.webp', alt: 'Bistro Burger con guacamole, sour cream y cerdo en cubos frente al ala de neón del local' },
      visible: true,
      estrella: true,
    },
    {
      id: 'la-cheese-stick',
      nombre: 'L.A. Cheese Stick',
      categoria: 'hamburguesas',
      descripcion: 'Mozzarella apanada en panko dentro de la hamburguesa.',
      ingredientes: [
        'carne de 160 g', 'pan artesanal', 'mozzarella apanada en panko', 'tocineta', 'cubos de plátano',
        'cebolla en salsa de arándanos', 'tomate', 'lechuga', 'salsa mayo-jalapeño',
      ],
      precio: 22500,
      fuentePrecio: 'tripadvisor-carta-anterior',
      foto: { src: '/images/la-cheese-stick.webp', alt: 'L.A. Cheese Stick sobre el papel de envoltura de The Burger Bistro' },
      visible: true,
      estrella: true,
    },
    {
      id: 'mushroom',
      nombre: 'Burger Mushroom',
      categoria: 'hamburguesas',
      precio: null,
      foto: { src: '/images/mushroom.webp', alt: 'Burger Mushroom servida sobre el papel de envoltura de The Burger Bistro' },
      visible: true,
      estrella: true,
    },
    {
      id: 'philadelphia',
      nombre: 'Burger Philadelphia',
      categoria: 'hamburguesas',
      descripcion: 'Carne de 320 g con mozzarella y cheddar.',
      ingredientes: ['carne de 320 g', 'pan artesanal', 'mozzarella', 'cheddar', 'cebolla caramelizada', 'tomate', 'lechuga', 'salsa de la casa'],
      precio: 23500,
      fuentePrecio: 'tripadvisor-carta-anterior',
      visible: true,
    },
    { id: 'liberty', nombre: 'Liberty Burger', categoria: 'hamburguesas', precio: null, visible: true },
    { id: 'tokio-crunch', nombre: 'Burger Tokio Crunch', categoria: 'hamburguesas', precio: null, visible: true },
    { id: 'indiana-pork', nombre: 'Indiana Pork Burger', categoria: 'hamburguesas', precio: null, visible: true },
    { id: 'dakota', nombre: 'Dakota', categoria: 'hamburguesas', precio: null, visible: true },
    // Carta anterior (Tripadvisor): ocultas hasta que el negocio confirme que siguen.
    { id: 'california', nombre: 'California', categoria: 'hamburguesas', precio: null, visible: false },
    { id: 'miami', nombre: 'Miami', categoria: 'hamburguesas', precio: null, visible: false },
    { id: 'texas-pepper-jack', nombre: 'Texas Pepper Jack', categoria: 'hamburguesas', precio: null, visible: false },

    { id: 'perro-houston', nombre: 'Perro Houston', categoria: 'perros', precio: null, visible: true },
    { id: 'perro-philadelphia', nombre: 'Perro Philadelphia', categoria: 'perros', precio: null, visible: true },

    {
      id: 'papas-montana',
      nombre: 'Papas Montana',
      categoria: 'papas',
      descripcion: 'No son solo un acompañamiento.',
      ingredientes: ['papas francesas', 'tocineta', 'salsa de queso cheddar'],
      precio: null,
      foto: { src: '/images/papas-montana.webp', alt: 'Papas Montana con salsa de queso cheddar y tocineta' },
      visible: true,
    },

    {
      id: 'combo-mike',
      nombre: 'Combo Mike',
      categoria: 'combos',
      descripcion: 'Para resolver el antojo de una vez.',
      ingredientes: ['hamburguesa Philadelphia', 'perro Philadelphia', 'Papas Montana', 'dos Coca-Colas de 400 ml'],
      precio: null,
      foto: { src: '/images/combo-mike.webp', alt: 'Combo Mike: perro y hamburguesa Philadelphia, Papas Montana y dos Coca-Colas' },
      visible: true,
      estrella: true,
    },

    {
      id: 'bistro-kids',
      nombre: 'Bistro Kids',
      categoria: 'kids',
      descripcion: 'La cajita de los niños, con jugo y helado.',
      precio: null,
      visible: true,
    },
  ],

  campanas: [
    {
      id: 'malteada-hamburguesa',
      titulo: 'Hamburguesa monstruosa + malteada de otro mundo',
      fecha: '2026-10-23',
      foto: { src: '/images/campana-malteada-hamburguesa.webp', alt: 'Hamburguesa con malteada de Halloween entre telarañas' },
      url: 'https://www.instagram.com/p/De71CBUkfYW/',
    },
    {
      id: 'malteadas-halloween',
      titulo: 'Malteadas en modo Halloween',
      fecha: '2026-10-16',
      foto: { src: '/images/campana-malteadas.webp', alt: 'Dos malteadas de Halloween con crema y chispas' },
      url: 'https://www.instagram.com/p/DepyYOimEZe/',
    },
    {
      id: 'perro-malteada',
      titulo: 'Hot dog con malteada de temporada',
      fecha: '2026-10-09',
      foto: { src: '/images/campana-perro-malteada.webp', alt: 'Perro caliente con malteada de chocolate y papas' },
      url: 'https://www.instagram.com/p/DeXw18ZkYRp/',
    },
  ],
};

export function sedePorId(id: SedeId): Sede {
  const s = config.sedes.find((x) => x.id === id);
  if (!s) throw new Error(`Sede desconocida: ${id}`);
  return s;
}

/** Solo productos visibles. */
export function productoPorId(id: string): Producto | undefined {
  return config.productos.find((p) => p.id === id && p.visible);
}

export function productosDe(cat: CategoriaId): Producto[] {
  return config.productos.filter((p) => p.categoria === cat && p.visible);
}

export function estrellas(): Producto[] {
  return config.productos.filter((p) => p.estrella && p.visible);
}
