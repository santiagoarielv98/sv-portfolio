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
    descripcion: 'Procesamiento de trabajos en segundo plano con colas, reintentos y panel en tiempo real.',
    conceptos: ['colas', 'reintentos', 'DLQ', 'idempotencia'],
  },
  {
    nombre: 'event-shop',
    descripcion: 'Comercio orientado a eventos: pedidos, pagos y stock desacoplados.',
    conceptos: ['event-driven', 'outbox', 'sagas', 'OpenTelemetry'],
  },
  {
    nombre: 'jobrunner en AWS',
    descripcion: 'Despliegue en AWS con infraestructura como código y CI/CD.',
    conceptos: ['Terraform', 'ECS', 'CI/CD con OIDC', 'alarmas'],
  },
];
