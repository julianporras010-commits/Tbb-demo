import { config, productosDe } from '@/config/tbb';
import type { Horario } from '@/config/tipos';

const DIAS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** 573157868805 → +57 315 786 8805 */
function telefono(digitos: string): string {
  const n = digitos.replace(/^57/, '');
  return `+57 ${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`;
}

function horarioSchema(h: Horario) {
  if (h.horaSinConfirmar) return undefined;
  const tramos = h.tramos ?? (h.dias ? [{ dias: h.dias, abre: h.abre, cierra: h.cierra }] : []);
  if (!tramos.length) return undefined;
  return tramos.map((t) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [...t.dias].sort((a, b) => a - b).map((d) => DIAS[d]),
    opens: t.abre,
    closes: t.cierra === '24:00' ? '23:59' : t.cierra,
  }));
}

export function jsonLdRestaurantes(): object[] {
  const r = config.marca.redes;
  return config.sedes.map((s) => {
    const horario = horarioSchema(s.horario);
    return {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: `The Burger Bistro ${s.ciudad}`,
      servesCuisine: ['Hamburguesas artesanales', 'Perros calientes'],
      priceRange: '$',
      ...(s.whatsapp ? { telephone: telefono(s.whatsapp) } : {}),
      address: {
        '@type': 'PostalAddress',
        streetAddress: s.direccion,
        addressLocality: s.ciudad,
        addressRegion: 'Boyacá',
        addressCountry: 'CO',
      },
      sameAs: [r.instagram, r.facebook, r.tiktok],
      ...(horario ? { openingHoursSpecification: horario } : {}),
    };
  });
}

/** Solo platos con precio confirmado: un MenuItem sin precio confunde más de lo que ayuda. */
export function jsonLdMenu(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: 'Carta · The Burger Bistro',
    inLanguage: 'es',
    hasMenuSection: config.categorias
      .map((c) => ({
        '@type': 'MenuSection',
        name: c.nombre,
        hasMenuItem: productosDe(c.id)
          .filter((p) => p.precio !== null)
          .map((p) => ({
            '@type': 'MenuItem',
            name: p.nombre,
            ...(p.descripcion ? { description: p.descripcion } : {}),
            offers: { '@type': 'Offer', price: String(p.precio), priceCurrency: 'COP' },
          })),
      }))
      .filter((s) => s.hasMenuItem.length > 0),
  };
}

/** JSON para <script type="application/ld+json">: "<" escapado para que nada cierre la etiqueta. */
export function serializarJsonLd(data: object | object[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
