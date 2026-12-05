import { productoPorId } from '@/config/tbb';
import type { SedeId } from '@/config/tipos';
import { esSedeId } from './params';

export interface LineaCarrito {
  productoId: string;
  cantidad: number;
  nota: string;
}

export type Entrega = 'domicilio' | 'recoger';

export interface EstadoCarrito {
  lineas: LineaCarrito[];
  sede: SedeId | null;
  entrega: Entrega;
  nombre: string;
  direccion: string;
  notas: string;
}

export type AccionCarrito =
  | { tipo: 'agregar'; productoId: string }
  | { tipo: 'cantidad'; productoId: string; cantidad: number }
  | { tipo: 'nota'; productoId: string; nota: string }
  | { tipo: 'quitar'; productoId: string }
  | { tipo: 'sede'; sede: SedeId }
  | { tipo: 'entrega'; entrega: Entrega }
  | { tipo: 'datos'; nombre?: string; direccion?: string; notas?: string }
  | { tipo: 'vaciar' }
  | { tipo: 'reemplazar'; estado: EstadoCarrito };

export const ESTADO_INICIAL: EstadoCarrito = {
  lineas: [],
  sede: null,
  entrega: 'domicilio',
  nombre: '',
  direccion: '',
  notas: '',
};

export const CLAVE_PEDIDO = 'tbb:pedido';
const CANTIDAD_MAXIMA = 99;

export function carritoReducer(e: EstadoCarrito, a: AccionCarrito): EstadoCarrito {
  switch (a.tipo) {
    case 'agregar': {
      if (!productoPorId(a.productoId)) return e;
      const existe = e.lineas.find((l) => l.productoId === a.productoId);
      const lineas = existe
        ? e.lineas.map((l) => (l === existe ? { ...l, cantidad: Math.min(l.cantidad + 1, CANTIDAD_MAXIMA) } : l))
        : [...e.lineas, { productoId: a.productoId, cantidad: 1, nota: '' }];
      return { ...e, lineas };
    }
    case 'cantidad': {
      if (a.cantidad < 1) return { ...e, lineas: e.lineas.filter((l) => l.productoId !== a.productoId) };
      const cantidad = Math.min(Math.floor(a.cantidad), CANTIDAD_MAXIMA);
      return { ...e, lineas: e.lineas.map((l) => (l.productoId === a.productoId ? { ...l, cantidad } : l)) };
    }
    case 'nota':
      return { ...e, lineas: e.lineas.map((l) => (l.productoId === a.productoId ? { ...l, nota: a.nota } : l)) };
    case 'quitar':
      return { ...e, lineas: e.lineas.filter((l) => l.productoId !== a.productoId) };
    case 'sede':
      return { ...e, sede: a.sede };
    case 'entrega':
      return { ...e, entrega: a.entrega };
    case 'datos':
      return {
        ...e,
        nombre: a.nombre ?? e.nombre,
        direccion: a.direccion ?? e.direccion,
        notas: a.notas ?? e.notas,
      };
    case 'vaciar':
      return { ...e, lineas: [], notas: '' };
    case 'reemplazar':
      return a.estado;
  }
}

/** valor = suma de las líneas con precio; completo = false si alguna línea no tiene precio. */
export function totalCarrito(lineas: LineaCarrito[]): { valor: number; completo: boolean } {
  let valor = 0;
  let completo = true;
  for (const l of lineas) {
    const precio = productoPorId(l.productoId)?.precio ?? null;
    if (precio === null) completo = false;
    else valor += precio * l.cantidad;
  }
  return { valor, completo };
}

function lineaValida(l: unknown): l is LineaCarrito {
  if (!l || typeof l !== 'object') return false;
  const x = l as LineaCarrito;
  return (
    typeof x.productoId === 'string' &&
    Boolean(productoPorId(x.productoId)) &&
    Number.isInteger(x.cantidad) &&
    x.cantidad >= 1 &&
    x.cantidad <= CANTIDAD_MAXIMA
  );
}

const texto = (v: unknown) => (typeof v === 'string' ? v : '');

export function cargarCarrito(storage: Pick<Storage, 'getItem'> | null): EstadoCarrito {
  try {
    const crudo = storage?.getItem(CLAVE_PEDIDO);
    if (!crudo) return ESTADO_INICIAL;
    const d = JSON.parse(crudo) as Partial<EstadoCarrito>;
    const lineas = Array.isArray(d.lineas)
      ? d.lineas.filter(lineaValida).map((l) => ({ productoId: l.productoId, cantidad: l.cantidad, nota: texto(l.nota) }))
      : [];
    return {
      lineas,
      sede: esSedeId(d.sede) ? d.sede : null,
      entrega: d.entrega === 'recoger' ? 'recoger' : 'domicilio',
      nombre: texto(d.nombre),
      direccion: texto(d.direccion),
      notas: texto(d.notas),
    };
  } catch {
    return ESTADO_INICIAL;
  }
}

export function guardarCarrito(storage: Pick<Storage, 'setItem'> | null, e: EstadoCarrito): void {
  try {
    storage?.setItem(CLAVE_PEDIDO, JSON.stringify(e));
  } catch {
    // Navegación privada o almacenamiento lleno: el pedido vive solo en esta visita.
  }
}
