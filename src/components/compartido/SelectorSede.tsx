'use client';
import { X } from 'lucide-react';
import { useRef } from 'react';
import { config } from '@/config/tbb';
import type { SedeId } from '@/config/tipos';
import { useTrampaFoco } from '@/hooks/useTrampaFoco';
import { InsigniaFuncion } from './InsigniaFuncion';

/** "¿A qué sala vas?": hoja inferior en el celular, panel centrado en escritorio. */
export function SelectorSede({
  sedeActual,
  onElegir,
  onCerrar,
  origen,
}: {
  sedeActual: SedeId | null;
  onElegir: (id: SedeId) => void;
  onCerrar: () => void;
  origen?: HTMLElement | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useTrampaFoco(ref, true, onCerrar, origen);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="presentation">
      <div className="velo-entrar absolute inset-0 bg-escena/70" onClick={onCerrar} aria-hidden="true" />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="selector-sede-titulo"
        className="hoja-entrar relative w-full max-w-lg bg-papel px-[var(--margen)] pt-7 pb-[max(1.75rem,env(safe-area-inset-bottom))] text-tinta"
      >
        <button
          type="button"
          onClick={onCerrar}
          className="absolute top-3 right-3 grid size-11 place-items-center transition-transform duration-150 ease-out active:scale-[0.97]"
          aria-label="Cerrar"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        <h2 id="selector-sede-titulo" className="titulo text-[length:var(--paso-titulo)]">
          ¿A qué sala vas?
        </h2>
        <p className="mt-2 text-tinta-suave">Cada sede tiene su WhatsApp y su horario.</p>

        <ul className="mt-6">
          {config.sedes.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                data-autofoco={i === 0 ? '' : undefined}
                onClick={() => onElegir(s.id)}
                aria-pressed={sedeActual === s.id}
                className="grid w-full grid-cols-[1fr_auto] items-baseline gap-x-4 px-3 py-4 text-left transition-colors duration-150 odd:bg-papel-2 aria-pressed:bg-mostaza"
              >
                <span className="titulo text-4xl">{s.ciudad}</span>
                <span className="text-[length:var(--paso-pequeno)] text-tinta-suave">{s.direccion}</span>
                <InsigniaFuncion horario={s.horario} className="col-span-2 mt-1 text-tinta-suave" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
