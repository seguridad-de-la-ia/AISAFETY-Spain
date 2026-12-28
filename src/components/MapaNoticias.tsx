// Noticias de regulación de la IA en los países donde se habla español (página «Red»).
// Arriba, el mapa: cada país con noticia lleva a su tarjeta. Debajo, todas las noticias a la vista, sin desplegables.
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import mapa from '@data/mapa-hispanohablante.json';
import { noticias, paises, revisado } from '@data/noticias-paises';

const fecha = (iso: string, opciones: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-ES', { ...opciones, timeZone: 'UTC' });
const ordenadas = [...noticias].sort((a, b) => b.fecha.localeCompare(a.fecha));
const conNoticias = new Set(noticias.map((n) => n.pais));
const hispanos = mapa.paises.filter((p) => p.es);
// Dónde va el nombre de cada país en el mapa (x, y, alineación). Al añadir un país nuevo, añadir aquí su posición.
const rotulos: Record<string, [number, number, 'start' | 'end']> = {
  MEX: [100, 176, 'end'], ESP: [504, 38, 'end'], BOL: [300, 306, 'start'], CHL: [196, 424, 'end'], ARG: [308, 424, 'start'],
};
// Degradado de cada tarjeta (global.css) y color de la paleta para la silueta del país
const colores = [
  ['suave-naranja', 'fill-principal'],
  ['suave-morado', 'fill-cuartos-purple dark:fill-cuartos-pink'],
  ['suave-gris', 'fill-cuartos-purple dark:fill-cuartos-pink'],
  ['suave-verde', 'fill-cuartos-purple dark:fill-cuartos-yellow'],
  ['suave-naranja', 'fill-principal'],
];
// Encuadre de la silueta de un país: los límites de su trazado, con un margen
const encuadre = (d: string) => {
  const n = (d.match(/-?[\d.]+/g) ?? []).map(Number);
  const xs = n.filter((_, i) => i % 2 === 0);
  const ys = n.filter((_, i) => i % 2 === 1);
  const [x, y] = [Math.min(...xs), Math.min(...ys)];
  return `${x} ${y} ${Math.max(...xs) - x} ${Math.max(...ys) - y}`;
};

const MapaNoticias: React.FC = () => {
  const enlace = 'font-bold text-principal-texto underline underline-offset-4 decoration-2 hover:no-underline';
  const enlaceMapa = 'font-bold text-principal-texto underline underline-offset-4 decoration-2 hover:no-underline';

  return (
    <div>
      <div className="mb-6 grid md:grid-cols-[6fr_5fr] gap-6 md:gap-8 items-center rounded-[28px] suave-gris dark:bg-white/5 p-6 md:p-12">
        <div>
          <h2 className="!text-seccion !leading-tight !mt-0 !mb-4 text-balance">Qué está decidiendo cada país sobre la IA</h2>
          <p className="!mb-5">Las últimas noticias de regulación en español, explicadas en pocas líneas; pulsa un país para leer la suya.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 font-sans text-base md:text-lg">
            <a href="/riesgos-de-la-ia" className={enlaceMapa}>Entiende los riesgos</a>
            <a href="/seguridad-ia-en-espanol" className={enlaceMapa}>Quién trabaja en esto en tu país</a>
          </div>
        </div>
        <svg viewBox="0 0 600 515" role="group" aria-label="Mapa de noticias por país" className="block w-full max-w-sm mx-auto h-auto">
          {hispanos.filter((p) => !conNoticias.has(p.id)).map((p) => (
            <path key={p.id} d={p.d} fillRule="evenodd" strokeWidth={0.8} className="fill-principal/20 dark:fill-white/25 stroke-white dark:stroke-secundarios-dark" />
          ))}
          {hispanos.filter((p) => conNoticias.has(p.id)).map((p) => (
            <a key={p.id} href={`#noticia-${p.id}`} aria-label={`Noticia de ${paises[p.id]}`} className="group">
              <path d={p.d} fillRule="evenodd" strokeWidth={0.8} className="fill-principal stroke-white dark:stroke-secundarios-dark transition-colors group-hover:fill-cuartos-purple" />
              {rotulos[p.id] && (
                <text x={rotulos[p.id][0]} y={rotulos[p.id][1]} textAnchor={rotulos[p.id][2]} className="fill-current font-sans font-bold text-[26px] group-hover:underline">
                  {paises[p.id]}
                </text>
              )}
            </a>
          ))}
        </svg>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {ordenadas.map((n, i) => {
          const pais = mapa.paises.find((p) => p.id === n.pais);
          const [fondo, figura] = colores[i % colores.length];
          return (
            <article
              key={n.fuente.url}
              id={`noticia-${n.pais}`}
              className={`scroll-mt-navbar flex flex-col overflow-hidden rounded-[28px] ${fondo} dark:border dark:border-white/15 dark:bg-white/5 ${i === 0 ? 'md:col-span-2 lg:flex-row' : ''}`}
            >
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="!mb-2 !font-sans !text-base">
                  {paises[n.pais]}, <time dateTime={n.fecha}>{fecha(n.fecha, { day: 'numeric', month: 'long' })}</time>
                </p>
                <h3 className={`!font-semibold !leading-tight !mt-0 !mb-3 text-balance ${i === 0 ? '!text-subtitulo md:!text-seccion' : '!text-tarjeta'}`}>{n.titular}</h3>
                <p className="!mb-5">{n.texto}</p>
                <a href={n.fuente.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 self-start font-sans text-base ${enlace}`}>
                  {n.fuente.nombre} <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
              <div className={`flex items-center justify-center px-8 pb-8 h-52 ${i === 0 ? 'lg:h-auto lg:w-1/3 lg:py-10' : ''}`}>
                {pais && (
                  <svg viewBox={encuadre(pais.d)} aria-hidden="true" className={`h-full w-full ${i === 0 ? 'lg:max-h-96' : ''}`}>
                    <path d={pais.d} fillRule="evenodd" className={figura} />
                  </svg>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <p className="!mt-5 !mb-0 !font-sans !text-base">Revisado el {fecha(revisado, { day: 'numeric', month: 'long', year: 'numeric' })}.</p>
    </div>
  );
};

export default MapaNoticias;
