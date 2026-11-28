# ADR 0002: El sistema de diseño vive dentro del portfolio (por ahora)

- Fecha: 2026-11-28
- Estado: Aceptada

## Contexto

El plan inicial era un monorepo con `packages/tokens`, `packages/ui` y el portfolio. Hoy solo
hay un consumidor: esta web. El proyecto #2 (jobrunner) todavía no existe.

## Decisión

Tokens en `src/styles/tokens.css` y componentes en `src/components/ui/`, dentro de este repo.
Se documentan en `/sistema`. Se extraerán a un paquete cuando un segundo proyecto los necesite.

## Alternativas consideradas

- **Monorepo con paquetes desde el día uno**: abstracción prematura (principio 3); más
  configuración (build de paquetes, versionado) sin un segundo consumidor que la justifique.
- **Repo aparte para el sistema de diseño**: lo mismo, y además dos repos que mantener en
  sincronía mientras experimento con la identidad visual.

## Consecuencias

- Positivas: iterar rápido; un solo `pnpm check`.
- Negativas: al extraerlo habrá trabajo de migración. Lo mitiga que los tokens son CSS puro
  (válido en cualquier framework) y que los componentes solo dependen de tokens.
- Cuándo revisarla: al empezar el primer proyecto React que quiera usar el sistema.
