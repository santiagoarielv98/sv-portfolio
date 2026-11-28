/**
 * Proyectos planificados que todavía no tienen caso de estudio.
 * Fuente: proyectos/docs/ideas/proyectos.md. Cuando un proyecto arranca, pasa a
 * src/content/proyectos/ y sale de esta lista.
 */
export interface IdeaDeProyecto {
  readonly nombre: string;
  readonly descripcion: string;
  readonly conceptos: readonly string[];
}

export const laboratorio: readonly IdeaDeProyecto[] = [
  {
    nombre: 'jobrunner',
    descripcion: 'API y worker que procesan trabajos lentos, con panel en tiempo real.',
    conceptos: ['colas', 'reintentos', 'DLQ', 'idempotencia'],
  },
  {
    nombre: 'event-shop',
    descripcion: 'Tienda mínima donde pedidos, pagos y stock se hablan por eventos.',
    conceptos: ['event-driven', 'outbox', 'sagas', 'OpenTelemetry'],
  },
  {
    nombre: 'jobrunner en AWS',
    descripcion: 'El mismo sistema desplegado con infraestructura como código.',
    conceptos: ['Terraform', 'ECS', 'CI/CD con OIDC', 'alarmas'],
  },
];
