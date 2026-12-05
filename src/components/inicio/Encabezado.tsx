'use client';
import Link from 'next/link';
import { BotonPedir } from '@/components/compartido/BotonPedir';
import { BotonSede } from '@/components/compartido/ContextoSede';
import { Logo } from '@/components/marca/Logo';

const ENLACES = [
  { href: '/carta', texto: 'Carta' },
  { href: '#las-de-la-casa', texto: 'Las de la casa' },
  { href: '#sedes', texto: 'Sedes' },
];

/** Barra sobre el hero: logo, enlaces, sede y "Pedir". */
export function Encabezado() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-4 px-[var(--margen)] pt-4 text-papel">
      <Link href="/" aria-label="The Burger Bistro, inicio">
        <Logo className="h-11 w-auto" titulo="" />
      </Link>
      <nav aria-label="Principal" className="flex items-center gap-4 text-[15px]">
        <ul className="hidden items-center gap-5 md:flex">
          {ENLACES.map((e) => (
            <li key={e.href}>
              <Link href={e.href} className="enlace-barra inline-flex min-h-11 items-center">
                {e.texto}
              </Link>
            </li>
          ))}
        </ul>
        <BotonSede />
        <BotonPedir className="min-h-11 px-4" />
      </nav>
    </header>
  );
}
