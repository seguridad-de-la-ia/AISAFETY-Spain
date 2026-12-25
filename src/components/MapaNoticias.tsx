// Mapa de noticias de seguridad y regulación de la IA en los 21 territorios donde el español es lengua oficial.
// Al pulsar un país (en el mapa o en la lista de nombres) se filtran sus noticias. Sin JavaScript se ven todas.
import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import mapa from '@data/mapa-hispanohablante.json';
import { noticias, paises, revisado } from '@data/noticias-paises';

const fechaLarga = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const conNoticias = new Set(noticias.map((n) => n.pais));
const nombres = Object.entries(paises).sort((a, b) => a[1].localeCompare(b[1], 'es'));
const ordenadas = [...noticias].sort((a, b) => b.fecha.localeCompare(a.fecha));

const MapaNoticias: React.FC = () => {
  const [activo, setActivo] = useState<string | null>(null);
  const elegir = (id: string) => setActivo((actual) => (actual === id ? null : id));
  const visibles = activo ? ordenadas.filter((n) => n.pais === activo) : ordenadas;
  const chip = (encendido: boolean, tiene: boolean) =>
    `rounded-full border px-3 py-1 font-sans text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal ${
      encendido
        ? 'border-principal bg-principal text-white font-bold'
        : tiene
          ? 'border-principal text-principal-texto font-bold hover:bg-principal/10'
          : 'border-secundarios-dark/20 dark:border-white/20 opacity-75 hover:opacity-100'
    }`;

  return (
    <div className="lg:grid lg:grid-cols-2 lg:gap-12">
      <div>
        <svg viewBox={`0 0 ${mapa.w} ${mapa.h}`} aria-hidden="true" className="block w-full h-auto">
          <g className="fill-secundarios-dark/[0.07] dark:fill-white/10 stroke-white dark:stroke-secundarios-dark">
            {mapa.paises.filter((p) => !p.es).map((p) => (
              <path key={p.id} d={p.d} fillRule="evenodd" strokeWidth={0.6} strokeLinejoin="round" />
            ))}
          </g>
          <g className="stroke-white dark:stroke-secundarios-dark">
            {mapa.paises.filter((p) => p.es).map((p) => (
              <path
                key={p.id}
                d={p.d}
                fillRule="evenodd"
                strokeWidth={0.6}
                strokeLinejoin="round"
                onClick={() => elegir(p.id)}
                className={`cursor-pointer transition-opacity fill-principal ${
                  activo ? (activo === p.id ? 'opacity-100' : 'opacity-25 hover:opacity-60') : conNoticias.has(p.id) ? 'opacity-100 hover:opacity-80' : 'opacity-35 hover:opacity-60'
                }`}
              >
                <title>{paises[p.id]}</title>
              </path>
            ))}
          </g>
        </svg>
        <div role="group" aria-label="Elige un país" className="mt-6 flex flex-wrap gap-2">
          <button type="button" aria-pressed={!activo} onClick={() => setActivo(null)} className={chip(!activo, true)}>Todos</button>
          {nombres.map(([id, nombre]) => (
            <button key={id} type="button" aria-pressed={activo === id} onClick={() => elegir(id)} className={chip(activo === id, conNoticias.has(id))}>
              {nombre}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="mt-10 lg:mt-0">
        {visibles.length === 0 && activo && (
          <p>
            Todavía no hemos publicado ninguna noticia de {paises[activo]}. Si conoces alguna, escríbenos a{' '}
            <a href="mailto:hola@aisafety.es" className="text-principal-texto underline underline-offset-4 hover:no-underline">hola@aisafety.es</a>.
          </p>
        )}
        {visibles.map((n) => (
          <article key={n.fuente.url} className="mb-8">
            <p className="!mb-1 !font-sans !text-sm font-bold text-principal-texto">
              {paises[n.pais]} · <time dateTime={n.fecha}>{fechaLarga(n.fecha)}</time>
            </p>
            <h3 className="!text-xl !leading-tight !mt-0 !mb-2 text-balance">{n.titular}</h3>
            <p className="!mb-1">{n.texto}</p>
            <a href={n.fuente.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-sans text-sm underline underline-offset-4 hover:no-underline">
              Fuente: {n.fuente.nombre} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </article>
        ))}
        <p className="!mb-0 !text-base">
          Para entenderlas:{' '}
          <a href="/niveles-de-riesgo-ia" className="text-principal-texto underline underline-offset-4 hover:no-underline">qué son los niveles de riesgo</a> y{' '}
          <a href="/riesgos-de-la-ia" className="text-principal-texto underline underline-offset-4 hover:no-underline">qué riesgos tiene la IA</a>.
        </p>
        <small className="block mt-3 font-sans text-xs opacity-80">Última revisión: {fechaLarga(revisado)}.</small>
      </div>
    </div>
  );
};

export default MapaNoticias;
