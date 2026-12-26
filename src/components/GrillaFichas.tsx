import React from 'react';
import { ArrowUpRight } from 'lucide-react';

type Language = 'es' | 'en';

export interface FichaEntry {
  id: string;
  data: { title: string; numero: string; fuente: string; fecha: string; fechaEn: string; originalUrl: string; writtenBy: string };
}

// Las fichas solo existen en español: en la página en inglés se enlaza la versión en español y se avisa.
const GrillaFichas: React.FC<{ fichas: FichaEntry[]; lang: Language; t: any }> = ({ fichas, lang, t }) => (
  <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0 m-0">
    {fichas.map(({ id, data }) => (
      <li
        key={id}
        className="group relative border border-neutral-300 dark:border-neutral-800 rounded-md p-6 md:p-8 flex flex-col bg-white dark:bg-transparent shadow-sm hover:shadow-lg transition-all focus-within:ring-2 focus-within:ring-principal"
      >
        <p className="!font-sans !text-xs !leading-normal !mb-4 uppercase text-neutral-600 dark:text-neutral-400">
          <span className="font-bold text-principal-texto">{t.biblioteca.tipos.ficha}</span> • {data.numero}
        </p>
        <h3 className="como-h4 !mb-4" lang="es">
          {/* El enlace ocupa toda la tarjeta; el de la fuente queda por encima */}
          <a href={`/biblioteca/${id}`} className="focus:outline-none after:absolute after:inset-0">{data.title}</a>
        </h3>
        <div className="mt-auto border-t border-neutral-100 dark:border-neutral-800 pt-3 text-neutral-600 dark:text-neutral-400">
          <p className="!text-base !leading-normal !mb-1"><strong>{t.biblioteca.writtenBy}:</strong> {data.writtenBy}</p>
          <p className="!text-base !leading-normal !mb-1"><strong>{lang === 'es' ? 'Fecha del original' : 'Original date'}:</strong> {lang === 'es' ? data.fecha : data.fechaEn}</p>
          <a
            href={data.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-1 py-1 font-sans text-sm font-bold text-principal-texto underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal"
          >
            {t.biblioteca.fuenteOriginal}: {data.fuente}
            <span className="sr-only">{lang === 'es' ? '(se abre en una pestaña nueva)' : '(opens in a new tab)'}</span>
            <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
          </a>
        </div>
      </li>
    ))}
  </ul>
);

export default GrillaFichas;
