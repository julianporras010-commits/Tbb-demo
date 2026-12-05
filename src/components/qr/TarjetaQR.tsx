'use client';
import QRCode from 'qrcode';
import { useEffect, useState } from 'react';
import type { Sede } from '@/config/tipos';
import { Logo } from '../marca/Logo';
import { textoTarjeta } from './lineas';

export const QR_OPCIONES = {
  errorCorrectionLevel: 'M' as const,
  margin: 4, // zona de silencio de 4 módulos
  color: { dark: '#14100e', light: '#f5f4f1' }, // tinta sobre papel: lo lee cualquier celular
};

/** Tarjeta de mesa 4:5 (se imprime a 9 × 11,25 cm): escena oscura, QR sobre papel, sede en la franja mostaza. */
export function TarjetaQR({ sede, mesa, url }: { sede: Sede; mesa?: number; url: string }) {
  const [svg, setSvg] = useState('');
  useEffect(() => {
    let vivo = true;
    QRCode.toString(url, { ...QR_OPCIONES, type: 'svg' }).then((s) => vivo && setSvg(s));
    return () => {
      vivo = false;
    };
  }, [url]);

  return (
    <article className="tarjeta-qr relative flex aspect-[4/5] w-full flex-col items-center bg-escena text-center text-papel [container-type:inline-size]">
      <Logo className="mt-[7%] h-[13%] w-auto" titulo="" />
      <p className="titulo mt-[4%] text-[8cqw] leading-none">Escanea y mira la carta</p>
      <div
        className="mt-[5%] w-[54%] bg-papel"
        aria-label={`Código QR que abre la carta de ${sede.ciudad}${mesa ? `, mesa ${mesa}` : ''}`}
        role="img"
      >
        <div className="[&>svg]:block [&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />
      </div>
      <div className="mt-auto w-full bg-mostaza px-[6%] py-[4%] text-tinta">
        {mesa && <p className="titulo text-[9cqw] leading-none">Mesa {mesa}</p>}
        <p className="mt-[1cqw] text-[3.4cqw] font-medium">{textoTarjeta(sede)}</p>
      </div>
    </article>
  );
}
