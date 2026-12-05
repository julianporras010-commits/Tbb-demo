import { useId } from 'react';

/**
 * El papel de envoltura de TBB redibujado a partir de las fotos (public/images/envoltura.webp): bloques negros
 * inclinados con "THE burger bistro" en blanco, alternados con el monograma dentro de un contorno redondeado y
 * trazos gruesos, todo girado. Es una interpretación para el sitio, no el arte original del papel.
 */
export function PatronEnvoltura({ className = '', tono = '#14100e' }: { className?: string; tono?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={className} aria-hidden="true" focusable="false" width="100%" height="100%">
      <defs>
        <pattern id={`envoltura-${id}`} width="420" height="300" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">
          <g transform="translate(18 34) skewX(-8)">
            <rect width="200" height="96" fill={tono} />
            <text x="16" y="44" fill="#f5f4f1" fontFamily="var(--font-general), sans-serif" fontWeight="500" fontSize="15" letterSpacing="1">
              THE
            </text>
            <text x="52" y="46" fill="#f5f4f1" fontFamily="var(--font-general), sans-serif" fontWeight="500" fontSize="34">
              burger
            </text>
            <text x="44" y="84" fill="#f5f4f1" fontFamily="var(--font-general), sans-serif" fontWeight="500" fontSize="38">
              bistro
            </text>
          </g>
          <rect x="22" y="150" width="210" height="11" fill={tono} transform="rotate(-4 22 150)" />
          <g transform="translate(262 40) rotate(180 70 60)">
            <rect width="140" height="120" rx="46" fill="none" stroke={tono} strokeWidth="5" />
            <image href="/marca/logo-tbb-tinta.svg" x="40" y="22" width="62" height="60" />
          </g>
          <g transform="translate(250 190) rotate(90 85 45) skewX(-8)">
            <rect width="170" height="80" fill={tono} />
            <text x="14" y="38" fill="#f5f4f1" fontFamily="var(--font-general), sans-serif" fontWeight="500" fontSize="28">
              burger
            </text>
            <text x="10" y="70" fill="#f5f4f1" fontFamily="var(--font-general), sans-serif" fontWeight="500" fontSize="32">
              bistro
            </text>
          </g>
          <g transform="translate(60 196) rotate(12)">
            <rect width="130" height="100" rx="40" fill="none" stroke={tono} strokeWidth="5" />
            <image href="/marca/logo-tbb-tinta.svg" x="38" y="20" width="56" height="54" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#envoltura-${id})`} />
    </svg>
  );
}
