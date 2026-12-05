'use client';
import { ShoppingBag } from 'lucide-react';
import { formatearPrecio } from '@/lib/precio';

/** Botón flotante del pedido, en la zona del pulgar. */
export function BotonCarrito({
  unidades,
  total,
  onAbrir,
}: {
  unidades: number;
  total: { valor: number; completo: boolean };
  /** Recibe el propio botón: el foco vuelve a él al cerrar el pedido. */
  onAbrir: (boton: HTMLButtonElement) => void;
}) {
  const textoTotal = total.completo ? formatearPrecio(total.valor) : 'total por confirmar';
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex justify-center px-[var(--margen)] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <button
        type="button"
        onClick={(e) => onAbrir(e.currentTarget)}
        aria-label={`Tu pedido: ${unidades} ${unidades === 1 ? 'plato' : 'platos'}, ${textoTotal}`}
        className="flex min-h-14 w-full max-w-md items-center justify-between gap-4 bg-mostaza px-5 text-tinta transition-transform duration-150 ease-out active:scale-[0.97]"
      >
        <span className="flex items-center gap-2 font-medium">
          <ShoppingBag className="size-5" aria-hidden="true" />
          Tu pedido · {unidades}
        </span>
        <span>{textoTotal}</span>
      </button>
    </div>
  );
}
