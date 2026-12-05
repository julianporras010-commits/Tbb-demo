import type { SedeId } from '@/config/tipos';

export const CLAVE_SEDE = 'tbb:sede';
export const MESA_MAXIMA = 200;

const SEDES: SedeId[] = ['sog', 'dui', 'tun'];

export type ModoCarta = 'mesa' | 'domicilio';

export function esSedeId(valor: unknown): valor is SedeId {
  return typeof valor === 'string' && (SEDES as string[]).includes(valor);
}

/** ?sede=sog[&mesa=7] → carta del local, solo lectura (QR de mesa o QR general). Sin sede válida → domicilio. */
export function leerParamsCarta(sp: URLSearchParams): { sede: SedeId | null; mesa: number | null; modo: ModoCarta } {
  const sedeTexto = sp.get('sede')?.trim().toLowerCase();
  const mesaTexto = sp.get('mesa')?.trim() ?? '';
  const numero = /^\d{1,3}$/.test(mesaTexto) ? Number(mesaTexto) : NaN;
  const mesa = numero >= 1 && numero <= MESA_MAXIMA ? numero : null;
  const sede = esSedeId(sedeTexto) ? sedeTexto : null;
  return { sede, mesa, modo: sede ? 'mesa' : 'domicilio' };
}

/** Dirección base lista para el QR: sin espacios ni barra final, y con http:// si no trae esquema. */
export function normalizarBase(base: string): string {
  const limpia = base.trim().replace(/\/+$/, '');
  return /^[a-z][a-z\d+.-]*:\/\//i.test(limpia) ? limpia : `http://${limpia}`;
}

export function urlCarta(base: string, sede: SedeId, mesa?: number): string {
  const params = new URLSearchParams({ sede });
  if (mesa) params.set('mesa', String(mesa));
  return `${normalizarBase(base)}/carta?${params.toString()}`;
}

export function esUrlLocal(base: string): boolean {
  try {
    const host = new URL(normalizarBase(base)).hostname;
    return ['localhost', '127.0.0.1', '[::1]', '0.0.0.0'].includes(host);
  } catch {
    return false;
  }
}

export function leerSedeGuardada(storage: Pick<Storage, 'getItem'> | null): SedeId | null {
  try {
    const valor = storage?.getItem(CLAVE_SEDE);
    return esSedeId(valor) ? valor : null;
  } catch {
    return null;
  }
}

export function guardarSede(storage: Pick<Storage, 'setItem'> | null, id: SedeId): void {
  try {
    storage?.setItem(CLAVE_SEDE, id);
  } catch {
    // Navegación privada o almacenamiento bloqueado: la sede solo vive en esta visita.
  }
}
