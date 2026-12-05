'use client';
import { useRouter } from 'next/navigation';
import { type ReactNode, useCallback } from 'react';
import type { SedeId } from '@/config/tipos';
import { cargarCarrito, carritoReducer, guardarCarrito } from '@/lib/carrito';
import { numeroSede } from '@/lib/whatsapp';
import { almacen, useSede } from './ContextoSede';

const ESTILOS = {
  // La acción principal del sitio: mostaza con tinta encima (9,4:1).
  principal: 'bg-mostaza text-tinta hover:bg-mostaza-2',
  papel: 'bg-papel text-tinta hover:bg-papel-2',
  escena: 'bg-escena text-papel hover:bg-carbon',
} as const;

export const CLASE_BOTON =
  'inline-flex min-h-12 items-center justify-center gap-2 px-6 font-medium transition-[transform,background-color] duration-150 ease-out active:scale-[0.97]';

/** Deja el plato en el pedido guardado (lo lee la carta al abrir). */
function agregarAlPedido(productoId: string, sede: SedeId) {
  const s = almacen();
  let e = cargarCarrito(s);
  e = carritoReducer(e, { tipo: 'sede', sede });
  e = carritoReducer(e, { tipo: 'agregar', productoId });
  guardarCarrito(s, e);
}

/**
 * "Pedir": sin sede, primero se elige; con una sede que no recibe pedidos (Tunja), lo dice en vez de mostrar
 * un botón. Con `productoId`, el plato queda en el pedido y la carta abre el pedido.
 */
export function BotonPedir({
  productoId,
  children = 'Pedir',
  variante = 'principal',
  className = '',
}: {
  productoId?: string;
  children?: ReactNode;
  variante?: keyof typeof ESTILOS;
  className?: string;
}) {
  const router = useRouter();
  const { sede, abrirSelector } = useSede();

  const ir = useCallback(
    (id: SedeId) => {
      if (!numeroSede(id)) return;
      if (productoId) {
        agregarAlPedido(productoId, id);
        router.push('/carta?pedido=1');
      } else {
        router.push('/carta');
      }
    },
    [productoId, router],
  );

  if (sede && !numeroSede(sede)) {
    return <p className={`text-[length:var(--paso-pequeno)] ${className}`}>Próximamente pedidos en línea</p>;
  }

  return (
    <button
      type="button"
      onClick={() => (sede ? ir(sede) : abrirSelector(ir))}
      className={`${CLASE_BOTON} ${ESTILOS[variante]} ${className}`}
    >
      {children}
    </button>
  );
}
