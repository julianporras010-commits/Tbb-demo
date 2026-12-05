import { productoPorId, sedePorId } from '@/config/tbb';
import type { SedeId } from '@/config/tipos';
import { type EstadoCarrito, totalCarrito } from './carrito';
import { formatearPrecio } from './precio';

export type Faltante = 'sede' | 'sede-sin-pedidos' | 'nombre' | 'direccion' | 'lineas';

export function enlaceWhatsApp(texto: string, numero: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

export function numeroSede(sede: SedeId | null): string | null {
  return sede ? sedePorId(sede).whatsapp : null;
}

export function faltantesPedido(e: EstadoCarrito): Faltante[] {
  const f: Faltante[] = [];
  if (!e.sede) f.push('sede');
  else if (!numeroSede(e.sede)) f.push('sede-sin-pedidos');
  if (!e.nombre.trim()) f.push('nombre');
  if (e.entrega === 'domicilio' && !e.direccion.trim()) f.push('direccion');
  if (e.lineas.length === 0) f.push('lineas');
  return f;
}

export function mensajePedido(e: EstadoCarrito): string {
  const lineas = [
    e.entrega === 'domicilio' ? '¡Hola TBB! Quiero pedir a domicilio:' : '¡Hola TBB! Quiero pedir para recoger:',
  ];
  for (const l of e.lineas) {
    const p = productoPorId(l.productoId);
    if (!p) continue;
    const precio = p.precio === null ? 'precio a confirmar' : formatearPrecio(p.precio * l.cantidad);
    lineas.push(`• ${l.cantidad} ${p.nombre} – ${precio}`);
    if (l.nota.trim()) lineas.push(`  (${l.nota.trim()})`);
  }
  const total = totalCarrito(e.lineas);
  lineas.push(total.completo ? `Total: ${formatearPrecio(total.valor)}` : 'Total por confirmar con TBB');
  lineas.push(`Sede: ${e.sede ? sedePorId(e.sede).ciudad : 'por elegir'}`);
  lineas.push(`Nombre: ${e.nombre.trim()}`);
  if (e.entrega === 'domicilio') {
    lineas.push(`Dirección: ${e.direccion.trim()}`);
    lineas.push('El domicilio se confirma con la sede.');
  } else {
    lineas.push('Paso a recoger.');
  }
  if (e.notas.trim()) lineas.push(`Notas: ${e.notas.trim()}`);
  return lineas.join('\n');
}

export function mensajePregunta(nombreProducto: string): string {
  return `¡Hola TBB! ¿Cuánto vale la ${nombreProducto}?`;
}
