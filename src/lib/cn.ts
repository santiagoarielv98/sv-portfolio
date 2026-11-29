import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Une clases y resuelve choques de Tailwind: `cn('size-5', 'size-6')` → `size-6`.
 * Necesario cuando un componente tiene clases por defecto (cva) y quien lo usa pasa otras.
 */
export function cn(...entradas: ClassValue[]): string {
  return twMerge(clsx(entradas));
}
