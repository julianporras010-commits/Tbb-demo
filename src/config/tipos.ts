export type SedeId = 'sog' | 'dui' | 'tun';

/** 0 = domingo … 6 = sábado */
export type Dia = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface Tramo {
  dias: Dia[];
  /** 'HH:MM' en 24 h, hora de Bogotá. '24:00' = medianoche al final del día. */
  abre: string;
  cierra: string;
}

export interface Horario {
  /** null = días sin confirmar: no se calcula "en función / telón abajo". */
  dias: Dia[] | null;
  abre: string;
  cierra: string;
  /** De dónde salió el dato (trazabilidad). */
  fuente: string;
  /** true = la hora tampoco está confirmada: "Horario por confirmar". */
  horaSinConfirmar?: boolean;
  /** Horarios distintos según el día (si existe, manda sobre dias/abre/cierra). */
  tramos?: Tramo[];
}

export interface Sede {
  id: SedeId;
  codigo: 'SOG' | 'DUI' | 'TUN';
  ciudad: string;
  direccion: string;
  referencia?: string;
  /** Lo que se busca en Google Maps para "Cómo llegar". */
  mapsQuery: string;
  horario: Horario;
  /** Solo dígitos, con indicativo 57. null = la sede no recibe pedidos en línea. */
  whatsapp: string | null;
}

export type CategoriaId = 'hamburguesas' | 'perros' | 'papas' | 'combos' | 'kids' | 'bebidas';

export interface Categoria {
  id: CategoriaId;
  nombre: string;
  /** true = si no tiene platos visibles, desaparece; si no, dice "Pronto en la carta". */
  ocultarSiVacia?: boolean;
}

export interface Foto {
  src: string;
  alt: string;
}

export interface Producto {
  id: string;
  nombre: string;
  categoria: CategoriaId;
  descripcion?: string;
  ingredientes?: string[];
  /** COP, sin puntos. null = "Pregunta el precio". */
  precio: number | null;
  fuentePrecio?: 'tripadvisor-carta-anterior';
  foto?: Foto;
  visible: boolean;
  /** Sale en la cartelera de la portada. */
  estrella?: boolean;
}

export interface Campana {
  id: string;
  titulo: string;
  /** 'YYYY-MM-DD' de la publicación. */
  fecha: string;
  foto: Foto;
  url: string;
}

export interface Resena {
  texto: string;
  autor: string;
  url: string;
}

export interface Calificacion {
  plataforma: string;
  valor: string;
  detalle: string;
  url: string;
}

export interface Marca {
  nombre: 'The Burger Bistro';
  lema: '¿Antojo de algo brutal?';
  redes: { instagram: string; linktree: string; facebook: string; tiktok: string; rappi: string };
  google: { calificacion: number; resenas: number; url: string };
  /** Otras calificaciones verificadas (para la tabla de "Lo que dicen"). */
  calificaciones: Calificacion[];
  /** Solo reseñas reales con permiso; vacío = no se citan. */
  resenas: Resena[];
  credito: { nombre: 'KovalTec Digital Studio'; url: 'https://kovaltecstudios.com' };
}

export interface ConfigTbb {
  marca: Marca;
  sedes: Sede[];
  categorias: Categoria[];
  productos: Producto[];
  campanas: Campana[];
}
