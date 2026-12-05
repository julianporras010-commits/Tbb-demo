import { MESA_MAXIMA } from '@/lib/params';

const MAX_TARJETAS = 60;

/** Mesas a partir de lo escrito en "Desde"/"Hasta" (se permiten vacíos mientras se escribe). */
export function rangoMesas(desdeTexto: string, hastaTexto: string): number[] {
  const leer = (t: string) => (/^\d+$/.test(t.trim()) ? Number(t) : NaN);
  const desde = Math.min(Math.max(Number.isNaN(leer(desdeTexto)) ? 1 : leer(desdeTexto), 1), MESA_MAXIMA);
  const hastaLeido = leer(hastaTexto);
  const hasta = Math.min(Number.isNaN(hastaLeido) || hastaLeido < desde ? desde : hastaLeido, MESA_MAXIMA, desde + MAX_TARJETAS - 1);
  return Array.from({ length: hasta - desde + 1 }, (_, i) => desde + i);
}
