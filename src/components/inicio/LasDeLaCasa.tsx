import Image from 'next/image';
import { BotonPedir } from '@/components/compartido/BotonPedir';
import { PatronEnvoltura } from '@/components/marca/PatronEnvoltura';
import { estrellas } from '@/config/tbb';
import { textoPrecio } from '@/lib/precio';
import { Cinta } from './material';

const GIRO = ['rotate-[-2deg]', 'rotate-[1.5deg] lg:mt-10', 'rotate-[2deg]', 'rotate-[-1.5deg] lg:mt-6'];

/** Las favoritas de la casa como fotos pegadas con cinta sobre el papel de envoltura. */
export function LasDeLaCasa() {
  return (
    <section id="las-de-la-casa" aria-labelledby="casa-titulo" className="relative overflow-hidden py-20">
      <PatronEnvoltura className="absolute inset-0 opacity-[0.13]" />
      <div className="relative px-[var(--margen)]">
        <h2 id="casa-titulo" data-revelar className="cartel text-[clamp(3.5rem,8vw,7rem)] leading-[0.95]">
          Las de la casa
        </h2>
        <p className="mt-3 max-w-[48ch] text-lg">Las que TBB saca como favoritas en sus publicaciones. Escoge la tuya y pídela.</p>
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {estrellas().map((p, i) => (
            <li key={p.id} data-revelar data-retardo={String(Math.min(i + 1, 3))} className={`sticker relative bg-papel p-3 ${GIRO[i % 4]}`}>
              <Cinta className={`-top-3 ${i % 2 ? 'right-6 rotate-[6deg]' : 'left-6 rotate-[-6deg]'}`} />
              <div className="relative aspect-[4/5] overflow-hidden bg-carbon">
                {p.foto && <Image src={p.foto.src} alt={p.foto.alt} fill sizes="(min-width: 1024px) 24vw, 46vw" quality={75} className="object-cover" />}
                <span className={`precio-sticker absolute right-2 bottom-2 ${p.precio === null ? 'sin-precio' : ''}`}>{textoPrecio(p.precio)}</span>
              </div>
              <h3 className="cartel mt-3 text-3xl leading-[0.95]">{p.nombre}</h3>
              {p.descripcion && <p className="mt-1 text-[15px] text-tinta-suave">{p.descripcion}</p>}
              <div className="mt-3">
                <BotonPedir productoId={p.id} className="min-h-11 w-full px-3">
                  Pedir esta
                </BotonPedir>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[length:var(--paso-pequeno)] text-tinta-suave">Precios de referencia de la carta anterior; la sede los confirma.</p>
      </div>
    </section>
  );
}
