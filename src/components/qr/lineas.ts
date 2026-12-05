import type { Sede } from '@/config/tipos';

/**
 * Parte un texto en líneas que quepan en `anchoMax` (medido con `medir`, p. ej.
 * ctx.measureText). Si no alcanza con `maxLineas`, la última termina en "…".
 */
export function partirEnLineas(texto: string, medir: (s: string) => number, anchoMax: number, maxLineas = 2): string[] {
  const palabras = texto.split(/\s+/).filter(Boolean);
  const lineas: string[] = [];
  let actual = '';
  for (const palabra of palabras) {
    const prueba = actual ? `${actual} ${palabra}` : palabra;
    if (medir(prueba) <= anchoMax || !actual) {
      actual = prueba;
    } else {
      lineas.push(actual);
      actual = palabra;
    }
  }
  if (actual) lineas.push(actual);
  if (lineas.length <= maxLineas) return lineas;

  const visibles = lineas.slice(0, maxLineas);
  let ultima = `${visibles[maxLineas - 1]} ${lineas.slice(maxLineas).join(' ')}`;
  while (ultima.length > 1 && medir(`${ultima}…`) > anchoMax) ultima = ultima.slice(0, -1).trimEnd();
  visibles[maxLineas - 1] = `${ultima}…`;
  return visibles;
}

/** Pie de la tarjeta: código, ciudad y dirección. */
export function textoTarjeta(sede: Sede): string {
  return `${sede.codigo} · ${sede.ciudad} · ${sede.direccion}`;
}
