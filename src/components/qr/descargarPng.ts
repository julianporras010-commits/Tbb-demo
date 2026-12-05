'use client';
import QRCode from 'qrcode';
import type { Sede } from '@/config/tipos';
import { partirEnLineas, textoTarjeta } from './lineas';
import { QR_OPCIONES } from './TarjetaQR';

function cargarImagen(src: string): Promise<HTMLImageElement> {
  return new Promise((ok, mal) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = mal;
    img.src = src;
  });
}

function fuente(variable: string, respaldo: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return v || respaldo;
}

/** Dibuja la tarjeta en un canvas de 1080 × 1350 y la descarga como PNG. */
export async function descargarPng(sede: Sede, url: string, mesa?: number): Promise<void> {
  await document.fonts.ready;
  const W = 1080;
  const H = 1350;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  const titulo = fuente('--font-gambarino', 'Georgia');
  const texto = fuente('--font-general', 'Arial');

  ctx.fillStyle = '#0c0605';
  ctx.fillRect(0, 0, W, H);

  const logo = await cargarImagen('/marca/logo-tbb.svg');
  const lh = 160;
  const lw = (lh * logo.width) / logo.height;
  ctx.drawImage(logo, (W - lw) / 2, 80, lw, lh);

  ctx.fillStyle = '#f5f4f1';
  ctx.textAlign = 'center';
  ctx.font = `72px ${titulo}`;
  ctx.fillText('Escanea y mira la carta', W / 2, 330);

  const lado = 580;
  const qy = 380;
  const qr = document.createElement('canvas');
  await QRCode.toCanvas(qr, url, { ...QR_OPCIONES, width: lado });
  ctx.drawImage(qr, (W - lado) / 2, qy, lado, lado);

  const franja = 1040;
  ctx.fillStyle = '#f5a70f';
  ctx.fillRect(0, franja, W, H - franja);
  ctx.fillStyle = '#14100e';
  ctx.font = `500 34px ${texto}`;
  const pie = partirEnLineas(textoTarjeta(sede), (t) => ctx.measureText(t).width, W - 200);
  const altoLinea = 42;
  const yPie = H - 70 - (pie.length - 1) * altoLinea;
  pie.forEach((linea, i) => ctx.fillText(linea, W / 2, yPie + i * altoLinea));
  if (mesa) {
    ctx.font = `84px ${titulo}`;
    ctx.fillText(`Mesa ${mesa}`, W / 2, yPie - 80);
  }

  const a = document.createElement('a');
  a.download = `tbb-${sede.id}${mesa ? `-mesa-${mesa}` : ''}.png`;
  a.href = c.toDataURL('image/png');
  a.click();
}
