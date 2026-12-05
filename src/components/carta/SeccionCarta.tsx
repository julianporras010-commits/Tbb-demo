import { productosDe } from '@/config/tbb';
import type { Categoria } from '@/config/tipos';
import { Plato } from './Plato';

export function SeccionCarta({
  categoria,
  prioritaria,
  onAgregar,
}: {
  categoria: Categoria;
  prioritaria: boolean;
  onAgregar?: (productoId: string) => void;
}) {
  const platos = productosDe(categoria.id);
  if (!platos.length && categoria.ocultarSiVacia) return null;
  return (
    <section id={categoria.id} aria-labelledby={`cat-${categoria.id}`} className="scroll-mt-16 px-[var(--margen)] pt-[clamp(4rem,8vw,6rem)]">
      <h2 data-revelar id={`cat-${categoria.id}`} className="cartel text-[clamp(3rem,7vw,6rem)] leading-[0.95]">
        {categoria.nombre}
      </h2>
      {platos.length ? (
        <ul className="mt-8 grid items-start gap-6 sm:grid-cols-2">
          {platos.map((p, i) => (
            <Plato key={p.id} producto={p} prioritaria={prioritaria && i === 0} ancho={platos.length === 1} onAgregar={onAgregar} />
          ))}
        </ul>
      ) : (
        <p className="etiqueta-roja is-visible static mt-4">Pronto en la carta</p>
      )}
    </section>
  );
}
