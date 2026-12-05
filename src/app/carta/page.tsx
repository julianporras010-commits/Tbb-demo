import type { Metadata } from 'next';
import { Revelador } from '@/components/animacion/Revelador';
import { CartaApp } from '@/components/carta/CartaApp';
import { JsonLd } from '@/components/compartido/JsonLd';
import { ProveedorSede } from '@/components/compartido/ContextoSede';
import { jsonLdMenu } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'La carta',
  description:
    'La carta de The Burger Bistro: Bistro Burger, L.A. Cheese Stick, Burger Mushroom, Combo Mike, Papas Montana y Bistro Kids. Pide por WhatsApp a tu sede.',
};

export default function PaginaCarta() {
  return (
    <ProveedorSede>
      <JsonLd data={jsonLdMenu()} />
      <CartaApp />
      <Revelador />
    </ProveedorSede>
  );
}
