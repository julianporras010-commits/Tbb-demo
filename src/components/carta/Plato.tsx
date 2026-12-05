import Image from 'next/image';
import { CLASE_BOTON } from '@/components/compartido/BotonPedir';
import { PatronEnvoltura } from '@/components/marca/PatronEnvoltura';
import type { Producto } from '@/config/tipos';
import { textoPrecio } from '@/lib/precio';
import { textoIngredientes } from '@/lib/texto';

/**
 * Un plato de la carta: foto si hay, nombre, lo que lleva y su precio (o "Pregunta el precio").
 * `ancho`: el plato está solo en su sección y ocupa las dos columnas (foto a la izquierda, texto a la derecha);
 * si no tiene foto, el papel de envoltura hace de imagen.
 */
export function Plato({
  producto: p,
  prioritaria,
  ancho = false,
  onAgregar,
}: {
  producto: Producto;
  prioritaria: boolean;
  ancho?: boolean;
  onAgregar?: (productoId: string) => void;
}) {
  const conImagen = Boolean(p.foto) || ancho;
  return (
    <li
      id={p.id}
      data-revelar
      className={`sticker scroll-mt-20 bg-white p-3 ${ancho ? 'sm:col-span-2 sm:grid sm:grid-cols-2 sm:items-end sm:gap-x-8' : ''}`}
    >
      {conImagen && (
        <div className={`relative mb-4 aspect-[4/3] overflow-hidden bg-papel-2 ${ancho ? 'sm:mb-0' : ''}`}>
          {p.foto ? (
            <Image
              src={p.foto.src}
              alt={p.foto.alt}
              fill
              sizes="(min-width: 640px) 45vw, 92vw"
              quality={75}
              priority={prioritaria}
              className="object-cover"
            />
          ) : (
            <PatronEnvoltura className="absolute inset-0" />
          )}
        </div>
      )}
      <div className="grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-2 px-1 pb-1">
        <h3 className="cartel pt-1 text-4xl leading-[0.95]">{p.nombre}</h3>
        <p className={p.precio === null ? 'pt-1 text-[15px] text-tinta-suave' : 'precio-sticker mr-1.5 justify-self-end'}>{textoPrecio(p.precio)}</p>
        {p.descripcion && <p className="col-span-2 max-w-[60ch]">{p.descripcion}</p>}
        {p.ingredientes && <p className="col-span-2 max-w-[60ch] text-tinta-suave">{textoIngredientes(p.ingredientes)}</p>}
        {onAgregar && (
          <div className="col-span-2 mt-2">
            <button
              type="button"
              aria-label={`Agregar ${p.nombre}`}
              onClick={() => onAgregar(p.id)}
              className={`${CLASE_BOTON} min-h-11 bg-mostaza px-5 text-tinta hover:bg-mostaza-2`}
            >
              Agregar
            </button>
          </div>
        )}
      </div>
    </li>
  );
}
