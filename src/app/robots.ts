import type { MetadataRoute } from 'next';
import { sitioIndexable, urlSitio } from '@/lib/sitio';

export default function robots(): MetadataRoute.Robots {
  // Propuesta: nada se indexa hasta que el cliente apruebe y dé permiso de las fotos.
  if (!sitioIndexable()) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/qr'] },
    sitemap: `${urlSitio()}/sitemap.xml`,
  };
}
