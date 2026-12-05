import Image from 'next/image';
import { PatronEnvoltura } from '@/components/marca/PatronEnvoltura';
import { productoPorId } from '@/config/tbb';
import { textoIngredientes } from '@/lib/texto';
import { Cinta } from './material';

/** Etiquetas de las Papas Montana: las mismas que TBB puso en su gráfica (DeiElljEfMW). */
const ETIQUETAS_PAPAS = ['Papas francesas', 'Tocineta', 'Salsa de queso cheddar'];

/** Combo Mike, Papas Montana con sus etiquetas y Bistro Kids (el papel de envoltura hace de foto). */
export function MasQueBurgers() {
  const combo = productoPorId('combo-mike');
  const papas = productoPorId('papas-montana');
  const kids = productoPorId('bistro-kids');
  return (
    <section aria-labelledby="mas-titulo" className="bg-escena px-[var(--margen)] py-20 text-papel">
      <h2 id="mas-titulo" data-revelar className="cartel text-[clamp(3.5rem,8vw,7rem)] leading-[0.95]">
        Más que <span className="text-mostaza">burgers</span>
      </h2>
      <ul className="mt-12 grid gap-10 lg:grid-cols-12">
        {combo && (
          <li aria-label={combo.nombre} data-revelar className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden">
              {combo.foto && <Image src={combo.foto.src} alt={combo.foto.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" quality={75} className="object-cover" />}
              <span className="precio-sticker absolute top-3 left-3">Combo</span>
            </div>
            <h3 className="cartel mt-4 text-5xl leading-[0.95]">{combo.nombre}</h3>
            <p className="mt-2 text-lg">{combo.descripcion}</p>
            <p className="mt-1 text-niebla">{textoIngredientes(combo.ingredientes)}</p>
          </li>
        )}
        {papas && (
          <li aria-label={papas.nombre} data-revelar data-retardo="1" className="lg:col-span-4">
            <div className="relative aspect-[4/5] overflow-hidden bg-papel">
              {papas.foto && <Image src={papas.foto.src} alt={papas.foto.alt} fill sizes="(min-width: 1024px) 32vw, 100vw" quality={75} className="object-cover" />}
              <ul className="absolute bottom-3 left-3 grid justify-items-start gap-1.5">
                {ETIQUETAS_PAPAS.map((t) => (
                  <li key={t} className="etiqueta-roja is-visible static">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <h3 className="cartel mt-4 text-5xl leading-[0.95]">{papas.nombre}</h3>
            <p className="mt-2 text-lg">{papas.descripcion}</p>
          </li>
        )}
        {kids && (
          <li aria-label={kids.nombre} data-revelar data-retardo="2" className="lg:col-span-3 lg:mt-16">
            <div className="sticker relative aspect-square rotate-[2deg] overflow-hidden bg-papel">
              <PatronEnvoltura className="absolute inset-0" />
              <Cinta className="top-2 left-1/2 -translate-x-1/2" />
            </div>
            <h3 className="cartel mt-4 text-5xl leading-[0.95]">{kids.nombre}</h3>
            <p className="mt-2 text-lg">{kids.descripcion}</p>
          </li>
        )}
      </ul>
    </section>
  );
}
