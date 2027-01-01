import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import ultimoBoletin from '@data/ultimo-boletin.json';

// Última entrega de Semana iaS: la actualiza cada día .github/workflows/actualizar-boletin.yml (scripts/actualizar-boletin.mjs).
// Como la barra «¡NUEVO!» de HASI: que la portada enseñe que iaS publica cada semana, con fecha.
export const boletin = ultimoBoletin as { titulo: string; url: string; fecha: string; imagen?: string | null };

// La fecha es un día (AAAA-MM-DD), sin hora: se formatea en UTC para que no cambie de día según el navegador
export const fechaBoletin = (lang: 'es' | 'en', larga = false) =>
  new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: larga ? 'long' : 'short', timeZone: 'UTC' })
    .format(new Date(`${boletin.fecha}T12:00:00Z`))
    .replace('.', '');

// Tarjeta de la cabecera de la portada: foto de la entrega, fecha y titular. Sin mayúsculas: «iaS» siempre así
const UltimoBoletin: React.FC<{ lang: 'es' | 'en' }> = ({ lang }) => (
  <a
    href={boletin.url}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center w-full max-w-lg mx-auto mb-4 md:mb-6 bajo:mb-4 overflow-hidden rounded-2xl border border-secundarios-dark/15 dark:border-secundarios-light/20 bg-white dark:bg-white/10 text-left font-sans text-secundarios-dark dark:text-secundarios-light no-underline hover:border-principal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal"
  >
    {boletin.imagen && (
      <img src={boletin.imagen} alt="" width={320} height={230} className="shrink-0 w-[7.25rem] md:w-32 h-auto max-h-24 ml-2 my-2 rounded-lg object-contain" />
    )}
    <span className="min-w-0 flex-1 px-3 md:px-3.5 py-2">
      <span className="block text-sm leading-snug">
        <span className="font-bold text-principal-texto">Semana iaS</span> <span className="font-semibold">{fechaBoletin(lang)}</span>
      </span>
      <span className="mt-0.5 block text-base leading-snug font-bold text-pretty line-clamp-4 group-hover:underline">{boletin.titulo}</span>
    </span>
    <span className="sr-only">{lang === 'es' ? '(se abre en una pestaña nueva)' : '(opens in a new tab; in Spanish)'}</span>
    <ArrowUpRight size={20} aria-hidden="true" className="max-sm:hidden shrink-0 mr-3.5 text-principal-texto" />
  </a>
);

export default UltimoBoletin;
