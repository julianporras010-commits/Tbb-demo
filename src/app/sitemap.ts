import type { MetadataRoute } from 'next';
import { urlSitio } from '@/lib/sitio';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${urlSitio()}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${urlSitio()}/carta`, changeFrequency: 'weekly', priority: 0.9 },
  ];
}
