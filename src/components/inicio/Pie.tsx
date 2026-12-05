import Link from 'next/link';
import { Logo } from '@/components/marca/Logo';
import { PatronEnvoltura } from '@/components/marca/PatronEnvoltura';
import { config } from '@/config/tbb';

/** Cierre "Pídela ya" y pie sobre el papel de envoltura. */
export function Pie() {
  const { redes, credito } = config.marca;
  const enlaces = [
    { href: '/carta', texto: 'La carta' },
    { href: redes.instagram, texto: 'Instagram' },
    { href: redes.tiktok, texto: 'TikTok' },
    { href: redes.facebook, texto: 'Facebook' },
    { href: redes.rappi, texto: 'También en Rappi' },
  ];
  return (
    <footer>
      <Link href="/carta" className="banda-pedir block bg-[#e0301e] px-[var(--margen)] py-12 text-white">
        <span className="cartel block text-[clamp(4rem,14vw,13rem)] leading-[0.95]">Pídela ya</span>
        <span className="mt-3 block max-w-[40ch] text-lg">Arma tu pedido en la carta y llega directo al WhatsApp de tu sede.</span>
      </Link>
      <div className="relative overflow-hidden bg-papel px-[var(--margen)] py-14 text-tinta">
        <PatronEnvoltura className="absolute inset-0 opacity-[0.1]" />
        <div className="relative grid gap-10 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <Logo tinta className="h-20 w-auto" titulo="The Burger Bistro" />
            <p className="cartel mt-4 text-3xl">¿Antojo de algo brutal?</p>
          </div>
          <ul className="grid gap-3 sm:col-span-4">
            {config.sedes.map((s) => (
              <li key={s.id}>
                <span className="cartel block text-3xl leading-[0.95]">{s.ciudad}</span>
                <span className="text-tinta-suave">{s.direccion}</span>
              </li>
            ))}
          </ul>
          <ul className="grid content-start gap-1 sm:col-span-4">
            {enlaces.map((e) => (
              <li key={e.texto}>
                {e.href.startsWith('/') ? (
                  <Link href={e.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    {e.texto}
                  </Link>
                ) : (
                  <a href={e.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    {e.texto}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative mt-12 text-[length:var(--paso-pequeno)] text-tinta-suave">
          © 2026 The Burger Bistro · Hecho por{' '}
          <a href={credito.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            {credito.nombre}
          </a>
        </p>
      </div>
    </footer>
  );
}
