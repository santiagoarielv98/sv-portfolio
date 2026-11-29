/**
 * Experiencia laboral. Solo información pública: qué hace el producto y cuál es mi rol, sin
 * detalles internos (arquitectura concreta, proveedores, clientes, incidencias).
 */
export interface Puesto {
  readonly empresa: string;
  readonly url?: string;
  readonly rol: string;
  readonly periodo: string;
  readonly resumen: string;
  readonly logros: readonly string[];
  readonly stack: readonly string[];
}

export const experiencia: readonly Puesto[] = [
  {
    empresa: 'Zertify',
    url: 'https://zertify.ai',
    rol: 'Desarrollador Full Stack',
    periodo: 'Abr. 2025 – actualidad',
    resumen:
      'Plataforma que prepara, con IA y revisión experta, la documentación de cumplimiento normativo (marcado CE) de productos para el mercado europeo.',
    logros: [
      'Desarrollo funcionalidades de punta a punta en la aplicación de clientes y en el backoffice interno.',
      'Construí procesos asíncronos en la nube que integran modelos de IA en la generación de documentos.',
      'Mantengo en producción una plataforma usada por clientes, con despliegues por entornos.',
      'Participo en la migración a una nueva arquitectura, más mantenible y con pruebas por capas.',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'AWS', 'PostgreSQL'],
  },
];
