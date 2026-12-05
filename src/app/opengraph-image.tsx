import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'The Burger Bistro: ¿antojo de algo brutal? Hamburguesas artesanales en Sogamoso, Duitama y Tunja';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const dataUrl = (buf: Buffer, tipo: string) => `data:${tipo};base64,${buf.toString('base64')}`;

export default async function Image() {
  const raiz = process.cwd();
  const [foto, logo, fuente] = await Promise.all([
    readFile(path.join(raiz, 'src/app/og-foto.jpg')),
    readFile(path.join(raiz, 'public/marca/logo-tbb.svg')),
    readFile(path.join(raiz, 'src/app/fuentes/BigShoulders-Black.ttf')),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0c0605', color: '#f5f4f1', fontFamily: 'Big Shoulders' }}>
        <div style={{ width: 640, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 48px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUrl(logo, 'image/svg+xml')} width={96} height={93} alt="" />
          <div style={{ marginTop: 28, fontSize: 118, lineHeight: 0.86, textTransform: 'uppercase' }}>¿Antojo de algo</div>
          <div style={{ fontSize: 118, lineHeight: 0.86, textTransform: 'uppercase', color: '#f5a70f' }}>brutal?</div>
          <div style={{ marginTop: 24, display: 'flex', fontSize: 30, background: '#e0301e', color: '#fff', padding: '6px 16px', alignSelf: 'flex-start' }}>
            SOGAMOSO · DUITAMA · TUNJA
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dataUrl(foto, 'image/jpeg')} width={560} height={630} alt="" style={{ objectFit: 'cover' }} />
      </div>
    ),
    { ...size, fonts: [{ name: 'Big Shoulders', data: fuente, weight: 900 }] },
  );
}
