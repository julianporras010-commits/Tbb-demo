'use client';
import { Download, Printer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { config } from '@/config/tbb';
import type { SedeId } from '@/config/tipos';
import { esUrlLocal, urlCarta } from '@/lib/params';
import { descargarPng } from './descargarPng';
import { rangoMesas } from './rango';
import { TarjetaQR } from './TarjetaQR';

const CAMPO = 'min-h-11 bg-carbon px-3 text-lg text-papel outline-none focus:ring-2 focus:ring-mostaza';

export function GeneradorQR() {
  const [sedes, setSedes] = useState<'todas' | SedeId>('todas');
  const [porMesa, setPorMesa] = useState(true);
  const [desde, setDesde] = useState('1');
  const [hasta, setHasta] = useState('10');
  const [base, setBase] = useState('');

  useEffect(() => {
    // window solo existe en el navegador: la dirección base arranca con la del propio sitio.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBase(window.location.origin);
  }, []);

  const lista = config.sedes.filter((s) => sedes === 'todas' || s.id === sedes);
  const mesas = porMesa ? rangoMesas(desde, hasta) : [undefined];
  const tarjetas = lista.flatMap((s) =>
    mesas.map((m) => ({ sede: s, mesa: m, url: urlCarta(base || 'http://localhost:3300', s.id, m) })),
  );
  const local = esUrlLocal(base);

  return (
    <>
      <section className="controles-qr mx-auto max-w-5xl space-y-6 px-5 pt-10 pb-10">
        <h1 className="titulo text-6xl">QR de mesa</h1>
        <p className="max-w-[60ch] text-xl text-niebla">
          Arma las tarjetas para cada mesa. Cada código abre la carta de la sede, solo para ver, con el número de mesa.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <fieldset>
            <legend className="titulo mb-2 text-2xl">Sede</legend>
            <div className="flex flex-wrap gap-2">
              {(['todas', ...config.sedes.map((s) => s.id)] as const).map((id) => (
                <label
                  key={id}
                  className="flex min-h-11 cursor-pointer items-center bg-carbon px-4 text-lg has-checked:bg-mostaza has-checked:text-tinta has-focus-visible:ring-2 has-focus-visible:ring-mostaza"
                >
                  <input type="radio" name="sede" className="sr-only" checked={sedes === id} onChange={() => setSedes(id)} />
                  {id === 'todas' ? 'Las tres' : config.sedes.find((s) => s.id === id)!.ciudad}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="titulo mb-2 text-2xl">Mesas</legend>
            <label className="flex min-h-11 items-center gap-3 text-lg">
              <input type="checkbox" checked={porMesa} onChange={(e) => setPorMesa(e.target.checked)} className="size-5 accent-[var(--color-mostaza)]" />
              Una tarjeta por mesa
            </label>
            {porMesa && (
              <div className="flex items-center gap-3 text-lg">
                <label className="flex items-center gap-2">
                  Desde
                  <input inputMode="numeric" value={desde} onChange={(e) => setDesde(e.target.value)} className={`${CAMPO} w-20`} />
                </label>
                <label className="flex items-center gap-2">
                  Hasta
                  <input inputMode="numeric" value={hasta} onChange={(e) => setHasta(e.target.value)} className={`${CAMPO} w-20`} />
                </label>
              </div>
            )}
          </fieldset>
        </div>

        <label className="block space-y-1">
          <span className="titulo text-2xl">Dirección del sitio (a donde apunta el QR)</span>
          <input value={base} onChange={(e) => setBase(e.target.value)} className={`${CAMPO} w-full`} inputMode="url" />
        </label>
        <p role={local ? 'alert' : undefined} className={`max-w-[70ch] p-3 text-lg ${local ? 'bg-mostaza text-tinta' : 'bg-carbon'}`}>
          {local
            ? 'Con localhost el celular no abre la carta: usa la IP de tu computador (ej: http://192.168.1.20:3300).'
            : 'Los códigos abren la carta en esta dirección. Para la demo, la IP de tu computador; para el local, la dirección publicada.'}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-12 items-center gap-2 bg-mostaza px-6 text-lg text-tinta transition-transform duration-150 ease-out active:scale-[0.97]"
          >
            <Printer className="size-5" aria-hidden="true" /> Imprimir o guardar PDF
          </button>
          <p className="text-lg text-niebla">
            {tarjetas.length} {tarjetas.length === 1 ? 'tarjeta' : 'tarjetas'}, 4 por hoja carta
          </p>
        </div>
      </section>

      <ul className="hoja-qr mx-auto grid max-w-5xl grid-cols-1 gap-8 px-5 pb-20 sm:grid-cols-2 lg:grid-cols-3">
        {tarjetas.map((t) => (
          <li key={`${t.sede.id}-${t.mesa ?? 'general'}`} className="celda-qr space-y-3">
            <TarjetaQR sede={t.sede} mesa={t.mesa} url={t.url} />
            <button
              type="button"
              onClick={() => descargarPng(t.sede, t.url, t.mesa)}
              className="controles-qr inline-flex min-h-11 items-center gap-2 bg-carbon px-4 text-lg transition-transform duration-150 ease-out active:scale-[0.97]"
            >
              <Download className="size-4" aria-hidden="true" /> Descargar PNG
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
