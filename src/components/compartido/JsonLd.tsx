import { serializarJsonLd } from '@/lib/seo';

/** Datos estructurados para buscadores (schema.org). */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializarJsonLd(data) }} />;
}
