'use client';
import Image from 'next/image';
import Link from 'next/link';
import { BotonSede } from '@/components/compartido/ContextoSede';
import { Logo } from '@/components/marca/Logo';
import { PatronEnvoltura } from '@/components/marca/PatronEnvoltura';
import { config, productosDe, sedePorId } from '@/config/tbb';
import type { SedeId } from '@/config/tipos';

/** Cabecera de la carta: emblema, título, la sede (o la mesa del QR) y las categorías como saltos. */
export function HeaderCarta({
  modo,
  mesa,
}: {
  modo: 'cargando' | 'mesa' | 'domicilio';
  mesa: { sede: SedeId; numero: number | null } | null;
}) {
  const categorias = config.categorias.filter((c) => !c.ocultarSiVacia || productosDe(c.id).length > 0);
  return (
    <>
      <div className="relative overflow-hidden bg-escena pb-10 text-papel">
      <header className="relative z-10 flex items-center justify-between gap-4 px-[var(--margen)] pt-4">
        <Link href="/" aria-label="The Burger Bistro, inicio">
          <Logo className="h-11 w-auto" titulo="" />
        </Link>
        <div className="text-[15px]">
          {modo === 'mesa' && mesa ? (
            <p>{mesa.numero ? `Mesa ${mesa.numero} · ${sedePorId(mesa.sede).ciudad}` : sedePorId(mesa.sede).ciudad}</p>
          ) : modo === 'domicilio' ? (
            <BotonSede />
          ) : null}
        </div>
      </header>
      <div className="relative z-10 grid items-end gap-8 px-[var(--margen)] pt-[clamp(2.5rem,6vw,4.5rem)] sm:grid-cols-12">
        <div className="sm:col-span-7">
          <h1 id="carta-titulo" tabIndex={-1} className="cartel text-[clamp(4.5rem,14vw,12rem)] leading-[0.95] outline-none">
            La <span className="text-mostaza">carta</span>
          </h1>
          <p className="mt-5 max-w-[40ch] text-lg sm:text-xl">
            {modo === 'mesa'
              ? 'Todo lo que hay hoy, con precio donde ya está confirmado.'
              : 'Arma tu pedido y envíalo al WhatsApp de tu sede: a domicilio o para recoger.'}
          </p>
        </div>
        <div className="sticker relative hidden aspect-[4/3] rotate-[3deg] bg-papel p-3 sm:col-span-5 sm:col-start-8 sm:block">
          <span aria-hidden="true" className="cinta absolute -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
          <div className="relative size-full overflow-hidden">
            <Image src="/images/combo-mike.webp" alt="Combo Mike: perro y hamburguesa Philadelphia, Papas Montana y dos Coca-Colas" fill sizes="40vw" quality={75} className="object-cover" />
          </div>
        </div>
      </div>
      <PatronEnvoltura className="absolute inset-0 opacity-[0.06]" tono="#f5f4f1" />
      </div>
      <div aria-hidden="true" className="borde-rasgado h-6 -mt-6 relative z-10 bg-papel" />
      <nav aria-label="Categorías" className="sticky top-0 z-20 bg-papel text-tinta">
        <ul className="flex flex-wrap gap-1 px-[var(--margen)] py-2">
          {categorias.map((c) => (
            <li key={c.id} className="shrink-0">
              <a href={`#${c.id}`} className="cartel inline-flex min-h-11 items-center px-3 text-xl hover:bg-mostaza">
                {c.nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
