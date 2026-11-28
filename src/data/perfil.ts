/**
 * Datos personales del portfolio. Un solo sitio para cambiarlos.
 * Lo marcado como borrador en docs/roadmap.md lo tiene que revisar Santiago.
 */
export const perfil = {
  nombre: 'Santiago Ariel Villanueva',
  nombreCorto: 'Santiago',
  rol: 'Desarrollador Full Stack',
  ubicacion: 'Buenos Aires, Argentina',
  // Borrador: revisar el tono y el contenido.
  titular: 'Construyo aplicaciones web de punta a punta y aprendo en público a llevarlas a la nube.',
  enlaces: {
    github: 'https://github.com/santiagoarielv98',
    linkedin: 'https://www.linkedin.com/in/santiagoarielv/',
  },
  stack: {
    frontend: ['TypeScript', 'React', 'Next.js', 'Astro', 'Tailwind CSS'],
    backend: ['Node.js', 'NestJS', 'Hono', 'Laravel'],
    datos: ['PostgreSQL', 'MySQL', 'MongoDB'],
    // Lo que estoy aprendiendo ahora (ver proyectos/docs/ideas/proyectos.md).
    aprendiendo: ['Docker', 'AWS', 'Terraform', 'Colas y eventos', 'Observabilidad'],
  },
} as const;

export type Perfil = typeof perfil;
