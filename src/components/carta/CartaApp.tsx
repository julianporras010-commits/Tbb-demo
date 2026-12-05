'use client';
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { almacen, useSede } from '@/components/compartido/ContextoSede';
import { config } from '@/config/tbb';
import type { SedeId } from '@/config/tipos';
import { ESTADO_INICIAL, cargarCarrito, carritoReducer, guardarCarrito, totalCarrito } from '@/lib/carrito';
import { leerParamsCarta, leerSedeGuardada } from '@/lib/params';
import { BotonCarrito } from './BotonCarrito';
import { CajonPedido } from './CajonPedido';
import { HeaderCarta } from './HeaderCarta';
import { SeccionCarta } from './SeccionCarta';

/**
 * La carta. Con ?sede=&mesa= (QR de la mesa) es solo lectura; si no, se arma un pedido por sede.
 * El HTML prerenderizado es la carta sin botones: los controles aparecen al saber el modo.
 */
export function CartaApp() {
  const [modo, setModo] = useState<'cargando' | 'mesa' | 'domicilio'>('cargando');
  const [mesa, setMesa] = useState<{ sede: SedeId; numero: number | null } | null>(null);
  const [estado, despachar] = useReducer(carritoReducer, ESTADO_INICIAL);
  const [cajon, setCajon] = useState(false);
  const cargado = useRef(false);
  const [origenCajon, setOrigenCajon] = useState<HTMLElement | null>(null);
  const { sede, elegir, abrirSelector } = useSede();

  /* eslint-disable react-hooks/set-state-in-effect -- el modo depende de la URL y del almacenamiento, que solo existen en el navegador */
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const p = leerParamsCarta(sp);
    if (p.modo === 'mesa' && p.sede) {
      setMesa({ sede: p.sede, numero: p.mesa });
      setModo('mesa');
      return;
    }
    const guardado = cargarCarrito(almacen());
    // La última sede elegida en el sitio (tbb:sede) manda; la del pedido guardado solo sirve si no hay ninguna.
    const elegida = leerSedeGuardada(almacen());
    const sedePedido = elegida ?? guardado.sede;
    despachar({ tipo: 'reemplazar', estado: { ...guardado, sede: sedePedido } });
    if (!elegida && guardado.sede) elegir(guardado.sede);
    cargado.current = true;
    setModo('domicilio');
    if (sp.get('pedido') === '1' && guardado.lineas.length) setCajon(true);
  }, [elegir]);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Al aparecer los controles la carta crece y el salto a #plato queda corrido: se repite.
  useEffect(() => {
    if (modo === 'cargando' || !window.location.hash) return;
    try {
      document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
    } catch {
      // Un # mal escrito no debe dejar la carta en blanco.
    }
  }, [modo]);

  // La sede del pedido es la que se eligió en el selector (compartida con todo el sitio).
  useEffect(() => {
    if (sede && modo === 'domicilio') despachar({ tipo: 'sede', sede });
  }, [sede, modo]);

  useEffect(() => {
    if (cargado.current) guardarCarrito(almacen(), estado);
  }, [estado]);

  // Sin platos no hay pedido que mostrar (nunca "Total $0"): se cierra y el foco va al título de la carta.
  useEffect(() => {
    if (!cajon || estado.lineas.length > 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reacción a quitar el último plato
    setCajon(false);
    document.getElementById('carta-titulo')?.focus();
  }, [cajon, estado.lineas.length]);

  const agregar = useCallback((productoId: string) => despachar({ tipo: 'agregar', productoId }), []);
  const cerrarCajon = useCallback(() => setCajon(false), []);

  const editable = modo === 'domicilio';
  const unidades = estado.lineas.reduce((s, l) => s + l.cantidad, 0);

  return (
    <>
      <HeaderCarta modo={modo} mesa={mesa} />
      <main id="carta" className="bg-papel pb-40 text-tinta">
        {config.categorias.map((c, i) => (
          <SeccionCarta key={c.id} categoria={c} prioritaria={i === 0} onAgregar={editable ? agregar : undefined} />
        ))}
      </main>

      {editable && unidades > 0 && (
        <BotonCarrito
          unidades={unidades}
          total={totalCarrito(estado.lineas)}
          onAbrir={(boton) => {
            setOrigenCajon(boton);
            setCajon(true);
          }}
        />
      )}
      {editable && cajon && (
        <CajonPedido
          estado={estado}
          despachar={despachar}
          onCerrar={cerrarCajon}
          onElegirSede={() => abrirSelector()}
          origen={origenCajon}
        />
      )}
    </>
  );
}
