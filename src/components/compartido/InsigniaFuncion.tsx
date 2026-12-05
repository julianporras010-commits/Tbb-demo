'use client';
import { useEffect, useState } from 'react';
import type { Horario } from '@/config/tipos';
import { estadoSede, sinConfirmar, textoFuncion } from '@/lib/horario';

/**
 * "En función hasta las 22:00" / "Telón abajo · abre hoy a las 12:00" / "Horario por confirmar", en hora de
 * Bogotá. Se calcula después de montar: la página se prerenderiza y la hora del servidor no sirve.
 */
export function InsigniaFuncion({
  horario,
  className = '',
  sobreMostaza = false,
}: {
  horario: Horario;
  className?: string;
  /** En el campo mostaza el punto de "en función" va en tinta. */
  sobreMostaza?: boolean;
}) {
  const [texto, setTexto] = useState<string | null>(() =>
    sinConfirmar(horario) ? 'Horario por confirmar' : null,
  );
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    const actualizar = () => {
      const ahora = new Date();
      setTexto(textoFuncion(horario, ahora));
      setAbierta(estadoSede(horario, ahora) === 'abierta');
    };
    actualizar();
    const id = window.setInterval(actualizar, 60_000);
    return () => window.clearInterval(id);
  }, [horario]);

  return (
    <span className={`inline-flex min-h-6 items-center gap-2 text-[length:var(--paso-pequeno)] ${className}`}>
      {texto && (
        <>
          <span
            className={`size-2 shrink-0 rounded-full ${abierta ? (sobreMostaza ? 'bg-tinta' : 'bg-mostaza') : 'bg-current opacity-40'}`}
            aria-hidden="true"
          />
          <span>{texto}</span>
        </>
      )}
    </span>
  );
}
