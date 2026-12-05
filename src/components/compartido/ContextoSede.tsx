'use client';
import { ChevronDown } from 'lucide-react';
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { sedePorId } from '@/config/tbb';
import type { SedeId } from '@/config/tipos';
import { guardarSede, leerSedeGuardada } from '@/lib/params';
import { SelectorSede } from './SelectorSede';

type AlElegir = (id: SedeId) => void;

interface ValorSede {
  sede: SedeId | null;
  elegir: (id: SedeId) => void;
  abrirSelector: (alElegir?: AlElegir) => void;
}

const Contexto = createContext<ValorSede | null>(null);

/** localStorage puede lanzar con solo leerlo (navegación privada estricta, iframes). */
export function almacen(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function ProveedorSede({ children, inicial = null }: { children: ReactNode; inicial?: SedeId | null }) {
  const [sede, setSede] = useState<SedeId | null>(inicial);
  const [abierto, setAbierto] = useState(false);
  const alElegirRef = useRef<AlElegir | undefined>(undefined);
  const [origen, setOrigen] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (inicial) return;
    const guardada = leerSedeGuardada(almacen());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- la sede guardada solo existe en el navegador
    if (guardada) setSede(guardada);
  }, [inicial]);

  const elegir = useCallback((id: SedeId) => {
    setSede(id);
    guardarSede(almacen(), id);
  }, []);

  const abrirSelector = useCallback((alElegir?: AlElegir) => {
    setOrigen(document.activeElement as HTMLElement | null);
    alElegirRef.current = alElegir;
    setAbierto(true);
  }, []);

  const cerrar = useCallback(() => setAbierto(false), []);

  const alElegirEnSelector = useCallback(
    (id: SedeId) => {
      elegir(id);
      setAbierto(false);
      alElegirRef.current?.(id);
    },
    [elegir],
  );

  const valor = useMemo(() => ({ sede, elegir, abrirSelector }), [sede, elegir, abrirSelector]);

  return (
    <Contexto.Provider value={valor}>
      {children}
      {abierto && <SelectorSede sedeActual={sede} onElegir={alElegirEnSelector} onCerrar={cerrar} origen={origen} />}
    </Contexto.Provider>
  );
}

export function useSede(): ValorSede {
  const v = useContext(Contexto);
  if (!v) throw new Error('useSede debe usarse dentro de <ProveedorSede>');
  return v;
}

/** El selector de sede de la barra: muestra la sede elegida y abre la hoja para cambiarla. */
export function BotonSede({ className = '' }: { className?: string }) {
  const { sede, abrirSelector } = useSede();
  return (
    <button
      type="button"
      onClick={() => abrirSelector()}
      aria-label={sede ? `Sede: ${sedePorId(sede).ciudad}. Cambiar sede` : 'Elige tu sede'}
      className={`inline-flex min-h-11 items-center gap-1.5 px-1 transition-transform duration-150 ease-out active:scale-[0.97] ${className}`}
    >
      <span>{sede ? sedePorId(sede).ciudad : 'Elige sede'}</span>
      <ChevronDown className="size-4" aria-hidden="true" />
    </button>
  );
}
