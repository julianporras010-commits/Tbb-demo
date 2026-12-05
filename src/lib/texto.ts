/** ['carne de 160 g', 'guacamole'] → "Carne de 160 g, guacamole." */
export function textoIngredientes(lista: string[] | undefined): string {
  if (!lista?.length) return '';
  const texto = lista.join(', ');
  return `${texto.charAt(0).toUpperCase()}${texto.slice(1)}.`;
}
