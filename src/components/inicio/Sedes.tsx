'use client';
import { useRouter } from 'next/navigation';
import { useSede } from '@/components/compartido/ContextoSede';
import { InsigniaFuncion } from '@/components/compartido/InsigniaFuncion';
import { Logo } from '@/components/marca/Logo';
import { config } from '@/config/tbb';
import { enlaceMapa } from '@/lib/mapa';
import { BordeRasgado } from './material';

const GIRO = ['rotate-[-1deg]', 'rotate-[1deg] md:mt-8', 'rotate-[-0.5deg]'];

/** Las tres sedes como bolsas de domicilio sobre el campo mostaza. */
export function Sedes() {
  const router = useRouter();
  const { elegir } = useSede();
  return (
    <section id="sedes" aria-labelledby="sedes-titulo" className="relative bg-mostaza px-[var(--margen)] pt-10 pb-20 text-tinta">
      <BordeRasgado arriba className="absolute inset-x-0 -top-5 bg-mostaza" />
      <h2 id="sedes-titulo" data-revelar className="cartel text-[clamp(3.5rem,8vw,7rem)] leading-[0.95]">
        Tres sedes, un mismo antojo
      </h2>
      <ul className="mt-12 grid gap-10 md:grid-cols-3">
        {config.sedes.map((s, i) => (
          <li key={s.id} aria-label={s.ciudad} data-revelar data-retardo={String(i + 1)} className={`relative px-6 pt-10 pb-6 ${GIRO[i]}`}>
            <span className="bolsa" aria-hidden="true" />
            <span className="bolsa-pliegue" aria-hidden="true" />
            <div className="sticker-redondo absolute -top-7 right-5 grid size-20 place-items-center rounded-full bg-escena p-3">
              <Logo className="h-auto w-full" titulo="" />
            </div>
            <p className="cartel relative text-6xl leading-[0.95]">{s.ciudad}</p>
            <div className="relative">
            <p className="mt-3 text-lg">{s.direccion}</p>
            {s.referencia && <p className="text-tinta-suave">{s.referencia}</p>}
            <InsigniaFuncion horario={s.horario} className="mt-2" />
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {s.whatsapp ? (
                <button
                  type="button"
                  onClick={() => {
                    elegir(s.id);
                    router.push('/carta');
                  }}
                  className="inline-flex min-h-12 items-center bg-escena px-5 font-medium text-papel transition-transform duration-150 active:scale-[0.97]"
                >
                  Pedir a {s.ciudad}
                </button>
              ) : (
                <span className="etiqueta-roja is-visible static">Pronto pedidos en línea</span>
              )}
              <a
                href={enlaceMapa(s)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Cómo llegar a ${s.ciudad}`}
                className="min-h-11 content-center underline underline-offset-4"
              >
                Cómo llegar
              </a>
            </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
