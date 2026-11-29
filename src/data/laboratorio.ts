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
    nombre: 'Acortador con analíticas',
    descripcion: 'Enlaces cortos con analíticas de tráfico y rendimiento medido con pruebas de carga.',
    conceptos: ['caché', 'rate limiting', 'agregación', 'pruebas de carga'],
  },
  {
    nombre: 'Simulador de delivery',
    descripcion: 'Pedidos y repartidores simulados que se coordinan por eventos, en un mapa en tiempo real.',
    conceptos: ['eventos', 'máquinas de estado', 'tiempo real'],
  },
  {
    nombre: 'Monitor de disponibilidad',
    descripcion: 'Chequeos programados con alertas, desplegado en AWS con infraestructura como código.',
    conceptos: ['colas', 'workers', 'Terraform', 'alarmas'],
  },
];
