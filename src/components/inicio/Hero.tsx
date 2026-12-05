'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { BotonPedir } from '@/components/compartido/BotonPedir';
import { Logo } from '@/components/marca/Logo';
import { BordeRasgado, Cinta, Etiqueta, ListaEtiquetas, type PuntoEtiqueta } from './material';

/** Ingredientes de la Bistro Burger (Tripadvisor + reel del 13-oct) ubicados sobre bistro-burger-recorte.webp. */
const ETIQUETAS: PuntoEtiqueta[] = [
  { texto: 'Pan artesanal', x: 52, y: 30, lado: 'der', dy: -6 },
  { texto: 'Lechuga', x: 33, y: 44, lado: 'izq', dy: -8 },
  { texto: 'Sour cream', x: 61, y: 48, lado: 'der', dy: 0 },
  { texto: 'Cerdo en cubos', x: 49, y: 51, lado: 'izq', dy: 4 },
  { texto: 'Guacamole', x: 40, y: 56, lado: 'izq', dy: 14 },
  { texto: 'Maduro', x: 56, y: 63, lado: 'der', dy: 6 },
  { texto: 'Carne de 160 g', x: 45, y: 73, lado: 'izq', dy: 14 },
];

/** "¿Antojo de algo brutal?": la Bistro Burger desarmada con etiquetas, como las gráficas de TBB. */
export function Hero() {
  const [abierta, setAbierta] = useState(true);
  return (
    <section aria-labelledby="hero-titulo" className="relative overflow-hidden bg-escena text-papel">
      <div className="grid gap-6 px-[var(--margen)] pt-24 pb-14 lg:grid-cols-12 lg:items-center lg:pt-20">
        <div className="relative z-10 lg:col-span-5">
          <h1 id="hero-titulo" className="cartel text-[clamp(4.25rem,9.5vw,9.5rem)] leading-[0.95]">
            ¿Antojo de algo <span className="block text-mostaza">brutal?</span>
          </h1>
          <p className="mt-6 max-w-[34ch] text-lg sm:text-xl">
            Hamburguesas artesanales de The Burger Bistro en Sogamoso, Duitama y Tunja. Pide directo al WhatsApp de tu sede.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BotonPedir />
            <Link
              href="/carta"
              className="inline-flex min-h-12 items-center border-2 border-papel px-6 font-medium transition-transform duration-150 active:scale-[0.97]"
            >
              Ver la carta
            </Link>
          </div>
        </div>

        <figure className="relative lg:col-span-7">
          <div className="relative aspect-[1600/1093] w-full">
            <Image
              src="/images/bistro-burger-recorte.webp"
              alt="Bistro Burger con guacamole, sour cream, cerdo en cubos y maduro"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              quality={75}
              className="object-cover"
            />
            {ETIQUETAS.map((e) => (
              <Etiqueta key={e.texto} {...e} visible={abierta} />
            ))}
            <div className="sticker absolute top-3 right-3 w-16 rotate-[8deg] bg-papel p-2 sm:w-28 sm:p-3">
              <Cinta className="-top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
              <Logo tinta className="h-auto w-full" titulo="" />
            </div>
          </div>
          <ListaEtiquetas textos={ETIQUETAS.map((e) => e.texto)} className="mt-3 sm:sr-only" />
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[15px]">
            <span>
              <strong className="cartel text-3xl text-mostaza">Bistro Burger</strong> · la de la casa
            </span>
            <button
              type="button"
              aria-pressed={abierta}
              onClick={() => setAbierta((a) => !a)}
              className="min-h-11 border-2 border-papel/60 px-4 transition-transform duration-150 active:scale-[0.97]"
            >
              {abierta ? 'Armarla otra vez' : 'Desarmarla'}
            </button>
          </figcaption>
        </figure>
      </div>
      <BordeRasgado className="bg-papel" />
    </section>
  );
}
