'use client';
import { useEffect } from 'react';

/**
 * Entradas de sección: cada `[data-revelar]` sube y aparece una vez, al entrar en pantalla, con el retraso de
 * `data-retardo` (0–3, de 75 ms cada uno). El HTML llega visible: la clase `mov` en <html> se pone solo con
 * JavaScript y después de marcar como visible lo que ya está en pantalla, así nada queda oculto si el script
 * falla ni parpadea al hidratar. Con "reducir movimiento" no se activa.
 */
export function Revelador() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elementos = [...document.querySelectorAll<HTMLElement>('[data-revelar]')];
    const alto = window.innerHeight;
    for (const el of elementos) {
      if (el.getBoundingClientRect().top < alto * 0.92) el.dataset.visible = '';
    }
    document.documentElement.classList.add('mov');
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.visible = '';
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    for (const el of elementos) if (!('visible' in el.dataset)) io.observe(el);
    return () => {
      io.disconnect();
      document.documentElement.classList.remove('mov');
    };
  }, []);
  return null;
}
