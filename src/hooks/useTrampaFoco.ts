'use client';
import { type RefObject, useEffect } from 'react';

const ENFOCABLES = 'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])';

/**
 * Diálogos abiertos, del de abajo al de arriba. Solo el de arriba atiende Tab y Escape:
 * así el selector de sede abierto sobre el pedido no pelea el foco con él ni cierra los dos.
 */
const pila: symbol[] = [];

/** Trampa de foco para diálogos: Tab cicla dentro, Escape cierra, el foco vuelve al origen. */
export function useTrampaFoco(ref: RefObject<HTMLElement | null>, activo: boolean, onCerrar: () => void, origen?: HTMLElement | null) {
  useEffect(() => {
    if (!activo) return;
    const id = Symbol('dialogo');
    pila.push(id);
    const el = ref.current;
    const anterior = origen ?? (document.activeElement as HTMLElement | null);
    const primero = el?.querySelector<HTMLElement>('[data-autofoco]') ?? el?.querySelector<HTMLElement>(ENFOCABLES);
    primero?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (pila[pila.length - 1] !== id) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onCerrar();
        return;
      }
      if (e.key !== 'Tab' || !el) return;
      const lista = [...el.querySelectorAll<HTMLElement>(ENFOCABLES)].filter((n) => n.offsetParent !== null);
      if (!lista.length) return;
      const [a, z] = [lista[0], lista[lista.length - 1]];
      // Si el control enfocado desapareció (p. ej. "Agregar" pasa a − / +), el foco cayó al body: se recoge.
      if (!el.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? z : a).focus();
      } else if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener('keydown', tecla);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', tecla);
      pila.splice(pila.indexOf(id), 1);
      document.body.style.overflow = overflow;
      anterior?.focus?.();
    };
  }, [activo, ref, onCerrar, origen]);
}
