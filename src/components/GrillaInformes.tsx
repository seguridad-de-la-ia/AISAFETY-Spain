import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { informes } from '@data/informes';

// Tarjeta con la portada del informe. Toda la tarjeta lleva a la página oficial.
const GrillaInformes: React.FC<{ lang: 'es' | 'en'; t: any }> = ({ lang, t }) => (
  <ul className="grid gap-6 list-none p-0 m-0">
    {informes.map((i) => (
      <li
        key={i.url}
        className="group relative border border-neutral-300 dark:border-neutral-800 rounded-md p-6 md:p-10 grid gap-6 md:grid-cols-[260px_1fr] md:gap-10 items-start bg-white dark:bg-transparent shadow-sm hover:shadow-lg transition-all focus-within:ring-2 focus-within:ring-principal"
      >
        <img
          src={i.portada}
          alt={i.portadaAlt[lang]}
          width={640}
          height={905}
          loading="lazy"
          className="w-full max-w-[220px] md:max-w-none h-auto border border-neutral-300 dark:border-neutral-700"
        />
        <div>
          <p className="!font-sans !text-xs !leading-normal !mb-4 uppercase text-neutral-600 dark:text-neutral-400">
            <span className="font-bold text-principal-texto">{t.biblioteca.tipos.informe}</span> • {i.temas[lang].join(' • ')}
          </p>
          <h3 className="como-h4 !mb-2">{i.titulo[lang]}</h3>
          <p className="!text-base !leading-normal !mb-4 italic text-neutral-600 dark:text-neutral-400">
            <span lang="en">{i.tituloOriginal}</span>, {i.fecha[lang]}
          </p>
          <p className="!mb-4 text-secundarios-dark dark:text-secundarios-light">{i.resumen[lang]}</p>
          <p className="!text-base !leading-normal !mb-4 text-neutral-600 dark:text-neutral-400">{i.autoria[lang]}</p>
          <a
            href={i.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-1 font-sans font-bold text-principal-texto underline underline-offset-2 focus:outline-none after:absolute after:inset-0"
          >
            {i.enlace[lang]}
            <span className="sr-only"> {lang === 'es' ? '(se abre en una pestaña nueva)' : '(opens in a new tab)'}</span>
            <ArrowUpRight size={16} aria-hidden="true" className="inline ml-1 align-[-2px]" />
          </a>
        </div>
      </li>
    ))}
  </ul>
);

export default GrillaInformes;
