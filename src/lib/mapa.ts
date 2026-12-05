import type { Sede } from '@/config/tipos';

export function enlaceMapa(s: Sede): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapsQuery)}`;
}
