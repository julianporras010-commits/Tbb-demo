'use client';
import { Minus, Plus, X } from 'lucide-react';
import { type Dispatch, type MouseEvent, useRef, useState } from 'react';
import { CLASE_BOTON } from '@/components/compartido/BotonPedir';
import { PatronEnvoltura } from '@/components/marca/PatronEnvoltura';
import { productoPorId, sedePorId } from '@/config/tbb';
import { useTrampaFoco } from '@/hooks/useTrampaFoco';
import { type AccionCarrito, type EstadoCarrito, totalCarrito } from '@/lib/carrito';
import { formatearPrecio, textoPrecio } from '@/lib/precio';
import { type Faltante, enlaceWhatsApp, faltantesPedido, mensajePedido, numeroSede } from '@/lib/whatsapp';

const campo =
  'mt-1 block min-h-12 w-full bg-papel-2 px-4 text-[17px] text-tinta outline-none focus:ring-2 focus:ring-tinta aria-invalid:ring-2 aria-invalid:ring-rojo';

const AVISO: Record<Faltante, string> = {
  sede: 'elige la sede',
  'sede-sin-pedidos': 'elige una sede que reciba pedidos',
  nombre: 'escribe tu nombre',
  direccion: 'escribe la dirección de entrega',
  lineas: 'agrega al menos un plato',
};

/** El pedido, envuelto en el papel de TBB: platos, datos y el envío al WhatsApp de la sede. */
export function CajonPedido({
  estado: e,
  despachar,
  onCerrar,
  onElegirSede,
  origen,
}: {
  estado: EstadoCarrito;
  despachar: Dispatch<AccionCarrito>;
  onCerrar: () => void;
  onElegirSede: () => void;
  origen?: HTMLElement | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [faltan, setFaltan] = useState<Faltante[]>([]);
  useTrampaFoco(ref, true, onCerrar, origen);

  const sede = e.sede ? sedePorId(e.sede) : null;
  const numero = numeroSede(e.sede);
  const total = totalCarrito(e.lineas);

  const datos = (d: { nombre?: string; direccion?: string; notas?: string }) => {
    despachar({ tipo: 'datos', ...d });
    setFaltan((f) => f.filter((x) => !(x in d)));
  };

  const enviar = (ev: MouseEvent<HTMLAnchorElement>) => {
    const f = faltantesPedido(e);
    if (!f.length) return;
    ev.preventDefault();
    setFaltan(f);
    if (f.includes('sede')) {
      onElegirSede();
      return;
    }
    const primero = f.find((x) => x === 'nombre' || x === 'direccion');
    if (primero) ref.current?.querySelector<HTMLInputElement>(`#pedido-${primero}`)?.focus();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-stretch sm:justify-end">
      <div className="velo-entrar absolute inset-0 bg-escena/70" onClick={onCerrar} aria-hidden="true" />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pedido-titulo"
        className="hoja-entrar relative max-h-[94dvh] w-full max-w-md overflow-y-auto bg-papel pb-[max(1.25rem,env(safe-area-inset-bottom))] text-tinta sm:max-h-none"
      >
        <div className="relative h-24 overflow-hidden">
          <PatronEnvoltura className="absolute inset-0" />
        </div>
        <div className="flex items-center justify-between px-5 pt-5">
          <h2 id="pedido-titulo" className="titulo text-4xl">
            Tu pedido
          </h2>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="grid size-11 place-items-center transition-transform duration-150 ease-out active:scale-[0.97]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5">
          <p className="mt-2 text-tinta-suave">
            {sede ? `Sede ${sede.ciudad}` : 'Sin sede'} ·{' '}
            <button type="button" onClick={onElegirSede} className="min-h-11 underline underline-offset-4">
              {sede ? 'cambiar' : 'elegir sede'}
            </button>
          </p>

          <ul className="mt-4">
            {e.lineas.map((l) => {
              const p = productoPorId(l.productoId);
              if (!p) return null;
              return (
                <li key={l.productoId} className="grid grid-cols-[1fr_auto] items-center gap-3 py-3 odd:bg-papel-2 odd:px-3 even:px-3">
                  <span>
                    <span className="block text-lg">{p.nombre}</span>
                    <span className="text-[length:var(--paso-pequeno)] text-tinta-suave">
                      {p.precio === null ? textoPrecio(null) : formatearPrecio(p.precio * l.cantidad)}
                    </span>
                  </span>
                  <span className="flex items-center">
                    <button
                      type="button"
                      aria-label={`Quitar una ${p.nombre}`}
                      onClick={() => despachar({ tipo: 'cantidad', productoId: p.id, cantidad: l.cantidad - 1 })}
                      className="grid size-11 place-items-center active:scale-[0.97]"
                    >
                      <Minus className="size-4" aria-hidden="true" />
                    </button>
                    <span className="w-6 text-center tabular-nums" aria-label={`${l.cantidad} ${p.nombre}`}>
                      {l.cantidad}
                    </span>
                    <button
                      type="button"
                      aria-label={`Una ${p.nombre} más`}
                      onClick={() => despachar({ tipo: 'cantidad', productoId: p.id, cantidad: l.cantidad + 1 })}
                      className="grid size-11 place-items-center active:scale-[0.97]"
                    >
                      <Plus className="size-4" aria-hidden="true" />
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="mt-4 flex justify-between text-lg">
            <span>Total</span>
            <span>{total.completo ? formatearPrecio(total.valor) : 'Por confirmar con TBB'}</span>
          </p>
          {!total.completo && (
            <p className="text-[length:var(--paso-pequeno)] text-tinta-suave">Algunos platos no tienen precio publicado: la sede te lo confirma.</p>
          )}

          <fieldset className="mt-6">
            <legend className="text-tinta-suave">¿Cómo lo quieres?</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(['domicilio', 'recoger'] as const).map((x) => (
                <button
                  key={x}
                  type="button"
                  aria-pressed={e.entrega === x}
                  onClick={() => despachar({ tipo: 'entrega', entrega: x })}
                  className="min-h-12 bg-papel-2 aria-pressed:bg-tinta aria-pressed:text-papel"
                >
                  {x === 'domicilio' ? 'A domicilio' : 'Paso a recoger'}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="mt-4 block">
            <span className="text-tinta-suave">Tu nombre</span>
            <input
              id="pedido-nombre"
              className={campo}
              value={e.nombre}
              autoComplete="name"
              aria-invalid={faltan.includes('nombre') || undefined}
              onChange={(x) => datos({ nombre: x.target.value })}
            />
          </label>
          {e.entrega === 'domicilio' && (
            <label className="mt-4 block">
              <span className="text-tinta-suave">Dirección de entrega</span>
              <input
                id="pedido-direccion"
                className={campo}
                value={e.direccion}
                autoComplete="street-address"
                aria-invalid={faltan.includes('direccion') || undefined}
                onChange={(x) => datos({ direccion: x.target.value })}
              />
            </label>
          )}
          <label className="mt-4 block">
            <span className="text-tinta-suave">Notas (opcional)</span>
            <input className={campo} value={e.notas} onChange={(x) => datos({ notas: x.target.value })} />
          </label>

          <p role="status" className="mt-4 min-h-6 text-rojo">
            {faltan.length ? `Antes de enviar: ${faltan.map((f) => AVISO[f]).join(', ')}.` : ''}
          </p>

          {sede && !numero ? (
            <div className="mt-2">
              <p>{sede.ciudad} todavía no recibe pedidos en línea</p>
              <button type="button" onClick={onElegirSede} className={`${CLASE_BOTON} mt-3 w-full bg-tinta text-papel`}>
                Cambiar de sede
              </button>
            </div>
          ) : (
            <a
              href={numero ? enlaceWhatsApp(mensajePedido(e), numero) : '#'}
              target="_blank"
              rel="noreferrer"
              onClick={enviar}
              className={`${CLASE_BOTON} mt-2 w-full bg-mostaza text-tinta hover:bg-mostaza-2`}
            >
              Enviar por WhatsApp
            </a>
          )}
          <p className="mt-3 text-[length:var(--paso-pequeno)] text-tinta-suave">
            {e.entrega === 'domicilio' ? 'El costo del domicilio te lo confirma la sede.' : 'Te avisan por WhatsApp cuando esté listo.'}
          </p>
        </div>
      </div>
    </div>
  );
}
