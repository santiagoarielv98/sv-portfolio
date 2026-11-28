import { getCollection, type CollectionEntry } from 'astro:content';

export type Proyecto = CollectionEntry<'proyectos'>;

export const ETIQUETA_ESTADO: Record<Proyecto['data']['estado'], string> = {
  'en-curso': 'En curso',
  publicado: 'Publicado',
  planificado: 'Planificado',
};

/** Proyectos visibles, primero los destacados y después los más recientes. */
export async function getProyectos(): Promise<Proyecto[]> {
  const todos = await getCollection('proyectos');
  return todos.sort((a, b) => {
    if (a.data.destacado !== b.data.destacado) return a.data.destacado ? -1 : 1;
    return b.data.fecha.getTime() - a.data.fecha.getTime();
  });
}

export function formatearFecha(fecha: Date): string {
  return fecha.toLocaleDateString('es-AR', { year: 'numeric', month: 'long' });
}
