# THE BURGER BISTRO — sitio demo

Landing, carta con pedido por WhatsApp por sede y generador de QR de mesa para **The Burger Bistro (TBB)**
(hamburguesas artesanales · Sogamoso, Duitama y Tunja, Boyacá). Dirección **AB**: el antojo brutal (sus
hamburguesas desarmadas con etiquetas rojas, como su gráfica de las Papas Montana) + el papel de la casa (su
papel de envoltura, stickers, cinta y bolsas de domicilio). Diseño: `docs/superpowers/specs/2026-11-27-tbb-ab-design.md`.

Es una **demo local** para venderle la idea al negocio: no está publicada ni conectada a pagos.
Hecho por **KovalTec Digital Studio**. Diseño: `docs/superpowers/specs/2026-11-26-tbb-design.md` ·
Plan: `docs/superpowers/plans/2026-11-26-tbb-sitio.md` · Dirección de arte: `docs/direccion-arte.md`.

| Ruta | Qué es |
|---|---|
| `/` | "¿Antojo de algo brutal?" con la Bistro Burger desarmada, las de la casa, más que burgers, antojos de temporada, lo que dice la gente, tres sedes como bolsas de domicilio, "Pídela ya" |
| `/carta` | Carta completa; arma el pedido y lo envía al WhatsApp de la sede (domicilio o recoger) |
| `/carta?sede=sog&mesa=7` | La misma carta **solo para ver**, como la abre el QR de la mesa |
| `/qr` | Tarjetas QR por sede y mesa (imprimir 4 por hoja carta o descargar PNG) |

## Correr la demo

Necesitas Node 22 o superior.

```bash
npm install
npm run build
npx next start -H 0.0.0.0 -p 3300
```

Abre http://localhost:3300. Para la reunión usa siempre `build` + `start` (no `npm run dev`).
Pruebas: `npm test` (106) · lint: `npm run lint`.

### En el celular

1. Computador y celular en la misma red wifi.
2. Busca la IP del computador (`ipconfig`, por ejemplo `192.168.1.20`).
3. `node scripts/qr-red.mjs 192.168.1.20` genera `qr-demo/escanea-aqui.html` con 3 QR (inicio, carta, carta de mesa).
4. En `/qr`, pon `http://<ip>:3300` en "Dirección del sitio" para imprimir tarjetas de prueba.

## Editar el contenido: `src/config/tbb.ts`

Todo vive en ese archivo: sedes, horarios, WhatsApp, carta, campañas, calificaciones y crédito.
Regla de oro: **solo datos confirmados**.

- **Plato:** `{ id, nombre, categoria, descripcion?, ingredientes?, precio, foto?, visible, estrella? }`.
  `precio: null` → "Pregunta el precio" y, en el pedido, "Total por confirmar con TBB" (nunca $0).
  `estrella: true` → sale en la cartelera de la portada (necesita foto).
- **Sede sin pedidos:** `whatsapp: null` (hoy Tunja) → "Próximamente pedidos en línea", sin botón.
- **Horario:** `tramos` con días (0 = domingo) y horas en 24 h; con `horaSinConfirmar: true` dice
  "Horario por confirmar". Con horario confirmado aparece "En función hasta las 22:00" / "Telón abajo" en hora de Bogotá.
- **Carta anterior** (California, Miami, Texas Pepper Jack): en la config con `visible: false`.
- **Reseñas:** `marca.resenas` vacío a propósito; solo reales y con permiso.

## De dónde sale cada dato

- `referencias/hallazgos-instagram.md`: Instagram @theburgerbistro.co (revisado el 2026-11-26).
- Guía de marca en Claude Docs: https://claude.ai/artifact/MiHTSZSzENW5tb3Z7sc23v
- Precios de Bistro Burger ($20.500), L.A. Cheese Stick ($22.500) y Philadelphia ($23.500): carta anterior en
  Tripadvisor, marcados en el sitio como "precio de referencia".

## Fotos, logo y fuentes

- Fotos: Instagram del negocio (`referencias/instagram/indice.md`), preparadas con `node scripts/preparar-fotos.mjs`.
  **Pedir permiso de uso y los originales en alta** antes de publicar.
- Logo: `public/marca/logo-tbb.svg`, vectorizado del cierre de un reel con `scripts/vectorizar-logo.mjs`
  (provisional). `logo-tbb-tinta.svg` es la versión para fondos claros.
- Papel de envoltura: `src/components/marca/PatronEnvoltura.tsx`, redibujado de las fotos (interpretación, no el arte original).
- Fuentes: Big Shoulders (Google Fonts, títulos) y General Sans (Fontshare, licencia ITF FFL, en `src/app/fuentes/`).

## Medición (Lighthouse móvil, `next start` local, mediana de 3, 2026-11-27)

| Ruta | Rendimiento | Accesibilidad | Buenas prácticas |
|---|---|---|---|
| `/` | 94 | 100 | 100 |
| `/carta` | 94 | 100 | 100 |

El SEO marca bajo a propósito: el sitio está con `noindex` mientras sea propuesta (`SITIO_INDEXABLE=1` lo abre).
La dirección AB usa stickers, sombras y etiquetas a propósito (como La Cueva y Avvi), así que el inspector de
taste ya no aplica como regla.

## Pendientes del cliente

- Logo en vector y colores exactos.
- Fotos en alta y permiso de uso.
- Precios y descripciones actuales (catálogo de WhatsApp de Sogamoso y Rappi).
- WhatsApp de Tunja.
- Cierre de Tunja viernes y sábado: la pieza de horarios dice "12:00 PM"; el sitio lo toma como medianoche.
- Teléfono oficial: Maps 315 786 8805, Facebook 321 303 3279, registro 304 382 8830, Tripadvisor 316 843 4396.
- Costo del domicilio por sede.
- Si Duitama y Tunja son del mismo dueño o franquicias.
- Permiso para citar reseñas de Google.
