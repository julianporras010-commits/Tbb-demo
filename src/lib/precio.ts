const formato = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

export function formatearPrecio(valor: number): string {
  return `$${formato.format(valor)}`;
}

export function textoPrecio(valor: number | null): string {
  return valor === null ? 'Pregunta el precio' : formatearPrecio(valor);
}
