import { Revelador } from '@/components/animacion/Revelador';
import { JsonLd } from '@/components/compartido/JsonLd';
import { ProveedorSede } from '@/components/compartido/ContextoSede';
import { Encabezado } from '@/components/inicio/Encabezado';
import { Hero } from '@/components/inicio/Hero';
import { LasDeLaCasa } from '@/components/inicio/LasDeLaCasa';
import { LoQueDicen } from '@/components/inicio/LoQueDicen';
import { MasQueBurgers } from '@/components/inicio/MasQueBurgers';
import { Pie } from '@/components/inicio/Pie';
import { Sedes } from '@/components/inicio/Sedes';
import { Temporada } from '@/components/inicio/Temporada';
import { jsonLdRestaurantes } from '@/lib/seo';

export default function Inicio() {
  return (
    <ProveedorSede>
      <JsonLd data={jsonLdRestaurantes()} />
      <Encabezado />
      <main className="bg-papel text-tinta">
        <Hero />
        <LasDeLaCasa />
        <MasQueBurgers />
        <Temporada />
        <LoQueDicen />
        <Sedes />
      </main>
      <Pie />
      <Revelador />
    </ProveedorSede>
  );
}
