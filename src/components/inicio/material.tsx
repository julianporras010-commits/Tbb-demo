/** Piezas de material de la dirección AB: etiquetas rojas, cinta, borde rasgado. */

export interface PuntoEtiqueta {
  texto: string;
  /** Punto que señala, en % de la foto. */
  x: number;
  y: number;
  /** Hacia dónde sale la etiqueta y cuánto sube o baja la línea (en %). */
  lado: 'izq' | 'der';
  dy: number;
}

/** Etiqueta roja con su línea, como la gráfica de las Papas Montana de TBB. Solo en pantallas medianas o más. */
export function Etiqueta({ texto, x, y, lado, dy, visible }: PuntoEtiqueta & { visible: boolean }) {
  const fin = lado === 'der' ? x + 15 : x - 15;
  return (
    <>
      <svg className="pointer-events-none absolute inset-0 hidden size-full sm:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polyline
          points={`${x},${y} ${(x + fin) / 2},${y + dy} ${fin},${y + dy}`}
          fill="none"
          stroke="#e0301e"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          className={`etiqueta-linea ${visible ? 'is-visible' : ''}`}
        />
        <circle cx={x} cy={y} r="0.9" fill="#e0301e" className={`etiqueta-punto ${visible ? 'is-visible' : ''}`} />
      </svg>
      <span
        aria-hidden="true"
        className={`etiqueta-roja absolute hidden sm:block ${visible ? 'is-visible' : ''}`}
        style={{ top: `${y + dy}%`, ...(lado === 'der' ? { left: `${fin}%` } : { right: `${100 - fin}%` }) }}
      >
        {texto}
      </span>
    </>
  );
}

/** Lista de etiquetas rojas (la versión que se lee en el celular y en lectores de pantalla). */
export function ListaEtiquetas({ textos, className = '' }: { textos: string[]; className?: string }) {
  return (
    <ul aria-label="Lo que lleva" className={`flex flex-wrap gap-1.5 ${className}`}>
      {textos.map((t) => (
        <li key={t} className="etiqueta-roja is-visible static">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Cinta({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`cinta absolute ${className}`} />;
}

export function BordeRasgado({ className = '', arriba = false }: { className?: string; arriba?: boolean }) {
  return <div aria-hidden="true" className={`${arriba ? 'borde-rasgado-arriba' : 'borde-rasgado'} h-6 ${className}`} />;
}
