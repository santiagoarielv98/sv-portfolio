# ADR 0004: Publicar el portfolio en Cloudflare

- Fecha: 2026-11-28
- Estado: Aceptada (decidida por Santiago)

## Contexto

La web es estática (`astro build` → `dist/`). Necesita HTTPS, CDN, previews por rama y coste
cero. El portfolio anterior está en Vercel (`santiagoarielv98.vercel.app`).

## Decisión

Cloudflare (Pages o Workers con assets estáticos, lo que ofrezca el panel al conectar el repo),
conectado al repo de GitHub: cada push a `main` publica y cada rama genera una preview.

## Alternativas consideradas

- **Vercel**: igual de cómodo, pero ya lo conozco; Cloudflare me hace aprender otra plataforma
  (DNS, CDN, Workers) que me sirve para el camino cloud.
- **AWS S3 + CloudFront con Terraform**: el más formativo, pero mezcla el objetivo de publicar
  ya con el de aprender infraestructura. Queda como ejercicio para el proyecto #5.

## Consecuencias

- Positivas: gratis, CDN global, previews por rama, y si llega un dominio propio, el DNS en el
  mismo sitio.
- Negativas: la URL cambia; hay que actualizar `site` en `astro.config.mjs` y los enlaces del
  perfil de GitHub y LinkedIn.
- Cuándo revisarla: si la web necesita lógica de servidor que Cloudflare no cubra.

Pasos: `docs/deploy.md`.
