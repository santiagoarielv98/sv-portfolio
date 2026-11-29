# Deploy en Cloudflare

> Runbook. Los nombres exactos de los menús pueden cambiar; si algo no coincide, manda el panel
> de Cloudflare y se corrige este documento.

## Estado

Publicado el 2026-11-28 en **https://santiagoarielv.pages.dev** (proyecto Pages `santiagoarielv`,
rama de producción `main`, build `pnpm build`, salida `dist`, variable `NODE_VERSION=24`).

## Primera vez (lo hace Santiago: requiere su cuenta)

1. En el panel de Cloudflare: **Workers & Pages → Crear → Importar un repositorio** y conectar
   GitHub con acceso solo al repo `sv-portfolio`.
2. Configuración de build:
   - Framework: **Astro** (si aparece; si no, a mano)
   - Comando de build: `pnpm build`
   - Carpeta de salida: `dist`
   - Rama de producción: `main`
   - Variable de entorno, solo si el build falla por la versión de Node: `NODE_VERSION=24`
3. Desplegar. Anotar la URL pública que asigna Cloudflare.

## Después del primer deploy (lo hace Claude con la URL)

- Cambiar `site` en `astro.config.mjs` por la URL nueva (afecta a canonical y sitemap).
- Actualizar el enlace al portfolio en el README de perfil de GitHub.
- Marcar la tarea en `docs/roadmap.md`.

## Día a día

- Push a `main` → producción. Cualquier otra rama → URL de preview.
- Volver atrás: en el panel, en la lista de deploys, promocionar uno anterior. Arreglar después
  con un commit normal en `main`.
- El CI de GitHub (`pnpm check`) y el build de Cloudflare son independientes: si el CI está en
  rojo, no fusionar a `main`.
