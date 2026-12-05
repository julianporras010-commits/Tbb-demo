/**
 * Dirección pública del sitio: NEXT_PUBLIC_SITE_URL si se definió (dominio propio); en Vercel, la dirección
 * de producción del proyecto; en la demo local, localhost en el puerto de la demo.
 */
export function urlSitio(): string {
  const propia = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = propia || (vercel ? `https://${vercel}` : 'http://localhost:3300');
  return url.replace(/\/+$/, '');
}

/**
 * Los buscadores solo ven el sitio con SITIO_INDEXABLE=1. Mientras sea una propuesta (fotos aún sin permiso
 * de uso), queda fuera de Google aunque esté publicado.
 */
export function sitioIndexable(): boolean {
  return process.env.SITIO_INDEXABLE === '1';
}
