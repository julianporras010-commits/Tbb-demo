import Image from 'next/image';
import { config } from '@/config/tbb';
import { Cinta } from './material';

const fecha = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' });
const GIRO = ['rotate-[-3deg]', 'rotate-[2deg] sm:mt-10', 'rotate-[-1deg] sm:mt-4'];

/** Las campañas reales de TBB como polaroids pegadas, con su fecha; cada una abre la publicación. */
export function Temporada() {
  return (
    <section id="temporada" aria-labelledby="temporada-titulo" className="relative overflow-hidden px-[var(--margen)] py-20">
      <h2 id="temporada-titulo" data-revelar className="cartel text-[clamp(3.5rem,8vw,7rem)] leading-[0.95]">
        Antojos de temporada
      </h2>
      <p className="mt-3 max-w-[48ch] text-lg">Cada temporada TBB saca algo nuevo. Estas fueron las de octubre.</p>
      <ul className="mt-12 grid gap-10 sm:grid-cols-3">
        {config.campanas.map((c, i) => (
          <li key={c.id} data-revelar data-retardo={String(i + 1)} className={`sticker relative bg-papel p-3 pb-5 ${GIRO[i % 3]}`}>
            <Cinta className="-top-3 left-1/2 -translate-x-1/2 rotate-[3deg]" />
            <a href={c.url} target="_blank" rel="noreferrer" className="marco block">
              <span className="relative block aspect-square overflow-hidden">
                <Image src={c.foto.src} alt={c.foto.alt} fill sizes="(min-width: 640px) 30vw, 92vw" quality={75} className="object-cover" />
              </span>
              <span className="mt-3 block text-[length:var(--paso-pequeno)] text-tinta-suave">
                {fecha.format(new Date(`${c.fecha}T12:00:00-05:00`))}
              </span>
              <span className="cartel block text-2xl leading-tight">{c.titulo}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
