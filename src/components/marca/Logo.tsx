/* eslint-disable @next/next/no-img-element -- SVG estático: next/image no aporta nada */

/** Monograma "tbb" vectorizado del cierre de un reel (provisional hasta tener el vector original). */
export function Logo({
  className = '',
  titulo = 'The Burger Bistro',
  tinta = false,
}: {
  className?: string;
  titulo?: string;
  /** true = letras en tinta para fondos claros. */
  tinta?: boolean;
}) {
  return <img src={tinta ? '/marca/logo-tbb-tinta.svg' : '/marca/logo-tbb.svg'} alt={titulo} width={930} height={900} className={className} />;
}
