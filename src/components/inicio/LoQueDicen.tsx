import { config } from '@/config/tbb';

const GIRO = ['rotate-[-2deg]', 'rotate-[1.5deg]', 'rotate-[-1deg]'];

/** "Lo que dice la gente": solo cifras verificadas, como stickers grandes con su enlace. Sin citas inventadas. */
export function LoQueDicen() {
  const g = config.marca.google;
  const filas = [
    { plataforma: 'Google', valor: g.calificacion.toLocaleString('es-CO'), detalle: `${g.resenas} reseñas`, url: g.url },
    ...config.marca.calificaciones,
  ];
  return (
    <section aria-labelledby="dicen-titulo" className="bg-escena px-[var(--margen)] py-20 text-papel">
      <h2 id="dicen-titulo" data-revelar className="cartel text-[clamp(3.5rem,8vw,7rem)] leading-[0.95]">
        Lo que dice <span className="text-mostaza">la gente</span>
      </h2>
      <ul className="mt-12 grid gap-6 sm:grid-cols-3">
        {filas.map((f, i) => (
          <li key={f.plataforma} data-revelar data-retardo={String(i + 1)} className={`sticker bg-papel p-6 text-tinta ${GIRO[i]}`}>
            <p className="cartel text-[clamp(4rem,7vw,6rem)] leading-[0.95] text-[#c42613]">{f.valor}</p>
            <p className="mt-2 text-lg">{f.detalle}</p>
            <a href={f.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center underline underline-offset-4">
              Ver en {f.plataforma}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
