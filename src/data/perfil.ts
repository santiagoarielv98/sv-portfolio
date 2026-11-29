/**
 * Datos personales del portfolio. Un solo sitio para cambiarlos.
 * Lo marcado como borrador en docs/roadmap.md lo tiene que revisar Santiago.
 */
export const perfil = {
  nombre: 'Santiago Ariel Villanueva',
  nombreCorto: 'Santiago',
  rol: 'Desarrollador Full Stack',
  ubicacion: 'Buenos Aires, Argentina',
  // Pendiente de revisión por Santiago (docs/roadmap.md).
  titular: 'Construyo aplicaciones web completas con TypeScript, de la interfaz a la base de datos.',
  bajada:
    'Me importa el software que se mantiene: arquitectura clara, tipos estrictos y decisiones documentadas. Ahora amplío hacia DevOps y cloud.',
  enlaces: {
    github: 'https://github.com/santiagoarielv98',
    linkedin: 'https://www.linkedin.com/in/santiagoarielv/',
  },
  stack: {
    frontend: ['TypeScript', 'React', 'Next.js', 'Astro', 'Tailwind CSS'],
    backend: ['Node.js', 'NestJS', 'Hono', 'Laravel'],
    datos: ['PostgreSQL', 'MySQL', 'MongoDB'],
    // Lo que estoy profundizando ahora (ver proyectos/docs/ideas/proyectos.md).
    aprendiendo: ['Docker', 'AWS', 'Terraform', 'Colas y eventos', 'Observabilidad'],
  },
} as const;

export type Perfil = typeof perfil;
