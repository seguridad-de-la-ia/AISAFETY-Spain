// Noticias de regulación de la IA en los países donde se habla español (página «Red»).
// Solo se pueden pulsar los países con noticia; el resto se ve de fondo. Una noticia abierta cada vez.
import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import mapa from '@data/mapa-hispanohablante.json';
import { noticias, paises, revisado } from '@data/noticias-paises';

const fecha = (iso: string, opciones: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-ES', { ...opciones, timeZone: 'UTC' });
const ordenadas = [...noticias].sort((a, b) => b.fecha.localeCompare(a.fecha));
const conNoticias = new Set(noticias.map((n) => n.pais));
// Dónde va el nombre de cada país en el mapa (x, y, alineación). Al añadir un país nuevo, añadir aquí su posición.
const rotulos: Record<string, [number, number, 'start' | 'end']> = {
  MEX: [84, 168, 'end'], ESP: [506, 34, 'end'], BOL: [296, 312, 'start'], CHL: [198, 420, 'end'], ARG: [306, 420, 'start'],
};

const MapaNoticias: React.FC = () => {
  const [abierta, setAbierta] = useState(0);
  const activo = ordenadas[abierta]?.pais;
  const abrirPais = (id: string) => setAbierta(ordenadas.findIndex((n) => n.pais === id));
  const enlace = 'text-white underline underline-offset-4 decoration-principal decoration-2 hover:no-underline';

  return (
    <div className="rounded-anthro bg-secundarios-dark dark:bg-white/5 text-white px-5 py-8 md:p-12">
      <div className="lg:grid lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col justify-between">
          <h2 className="!text-white !text-3xl md:!text-5xl !leading-[1.05] !mt-0 !mb-8 md:!mb-10 text-balance">Qué está decidiendo cada país sobre la IA</h2>
          <svg viewBox="0 0 630 515" aria-hidden="true" className="block w-full h-auto max-lg:mb-8 [mask-image:linear-gradient(to_right,transparent,black_3%,black_88%,transparent)]">
            {mapa.paises.map((p) => {
              const pulsable = conNoticias.has(p.id);
              return (
                <path
                  key={p.id}
                  d={p.d}
                  fillRule="evenodd"
                  strokeWidth={0.8}
                  strokeLinejoin="round"
                  onClick={pulsable ? () => abrirPais(p.id) : undefined}
                  className={`stroke-secundarios-dark transition-colors duration-300 ${
                    p.id === activo ? 'fill-cuartos-yellow cursor-pointer' : pulsable ? 'fill-principal hover:fill-cuartos-yellow cursor-pointer' : p.es ? 'fill-white/25' : 'fill-white/[0.07]'
                  }`}
                />
              );
            })}
            {[...conNoticias].filter((id) => rotulos[id]).map((id) => (
              <text
                key={id}
                x={rotulos[id][0]}
                y={rotulos[id][1]}
                textAnchor={rotulos[id][2]}
                onClick={() => abrirPais(id)}
                className={`cursor-pointer font-sans text-[19px] transition-opacity ${id === activo ? 'fill-white font-bold' : 'fill-white opacity-70'}`}
              >
                {paises[id]}
              </text>
            ))}
          </svg>
        </div>

        <div>
          {ordenadas.map((n, i) => (
            <article key={n.fuente.url} className="border-t border-white/20 last:border-b">
              <h3 className="!m-0 !text-white">
                <button
                  type="button"
                  aria-expanded={i === abierta}
                  aria-controls={`noticia-${i}`}
                  onClick={() => setAbierta(i)}
                  className="w-full text-left py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal"
                >
                  <span className="flex justify-between gap-4 font-sans text-sm font-normal opacity-80">
                    <span>{paises[n.pais]}</span>
                    <time dateTime={n.fecha}>{fecha(n.fecha, { day: 'numeric', month: 'long' })}</time>
                  </span>
                  <span className={`block mt-1 font-sans font-bold leading-tight text-balance ${i === abierta ? 'text-xl md:text-2xl' : 'text-lg opacity-80 hover:opacity-100'}`}>{n.titular}</span>
                </button>
              </h3>
              <div id={`noticia-${i}`} hidden={i !== abierta} className="pb-6">
                <p className="!mt-0 !mb-3 !text-white">{n.texto}</p>
                <a href={n.fuente.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 font-sans text-base ${enlace}`}>
                  {n.fuente.nombre} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 font-sans text-base">
        <a href="/riesgos-de-la-ia" className={enlace}>Entiende los riesgos de la IA</a>
        <a href="/seguridad-ia-en-espanol" className={enlace}>Quién trabaja en esto en tu país</a>
        <small className="text-sm opacity-70">Revisado el {fecha(revisado, { day: 'numeric', month: 'long', year: 'numeric' })}</small>
      </div>
    </div>
  );
};

export default MapaNoticias;
