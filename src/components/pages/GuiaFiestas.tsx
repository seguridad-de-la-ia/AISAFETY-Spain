import React, { useEffect } from 'react';
import { ChevronDown, Download, Share2, Snowflake } from 'lucide-react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import { ConEnlaces, tituloSeccion, textoBase } from '@components/pages/Voluntariado';
import EmbedAlPulsar from '@components/EmbedAlPulsar';
import { guiaFiestasContent, guiaFiestasVigente } from '@data/guia-fiestas';
import { discordInviteUrl } from '@data/delegaciones';
import logoBlueDot from '@assets/logos__bluedot_impact.svg';
import logoBlueDotWhite from '@assets/logos__bluedot_impact_white.svg';

const src = (img: any) => (typeof img === 'string' ? img : img.src);

// Fotos reales de src/assets/guia-fiestas, por nombre de archivo
const archivos = import.meta.glob('../../assets/guia-fiestas/*.webp', { eager: true, import: 'default' }) as Record<string, any>;
const foto = (nombre: string) => src(archivos[`../../assets/guia-fiestas/${nombre}.webp`]);

// Nieve de la cabecera: [izquierda %, arriba %, tamaño px, retraso s]. Cae una sola vez, en menos de
// 5 s (WCAG 2.2.2), y se queda quieta. Nunca se posa sobre el texto: solo en los bordes.
type Copo = [number, number, number, number];
const copos: Copo[] = [
  [3, 5, 10, 0.2], [11, 3, 22, 0.9], [21, 6, 8, 0.4], [33, 3, 12, 1.1], [45, 5, 24, 0.1], [57, 3, 9, 0.7], [70, 5, 14, 0.3], [83, 3, 20, 1.2], [94, 6, 11, 0.6],
  [5, 95, 20, 0.5], [16, 97, 9, 1], [28, 94, 13, 0.2], [40, 96, 8, 0.8], [51, 95, 22, 0.4], [64, 97, 10, 1.1], [77, 95, 12, 0], [88, 96, 24, 0.9], [97, 94, 8, 0.3],
];
const Nieve = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-white">
    {copos.map(([x, y, t, d], i) => (
      <div key={i} className="copo absolute inset-0" style={{ animationDelay: `${d}s` }}>
        {t >= 20 ? (
          <Snowflake size={t} strokeWidth={2} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }} />
        ) : (
          <span className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" style={{ left: `${x}%`, top: `${y}%`, width: t, height: t }} />
        )}
      </div>
    ))}
  </div>
);

type Language = 'es' | 'en';

// Texto con notas {n}: cada nota es un superíndice que lleva a su fuente, al final de la página
const ConNotas: React.FC<{ texto: string; lang: Language }> = ({ texto, lang }) => (
  <>
    {texto.split(/(\{\d+\})/g).map((parte, i) => {
      const m = parte.match(/^\{(\d+)\}$/);
      if (!m) return <ConEnlaces key={i} texto={parte} lang={lang} />;
      return (
        <sup key={i} className="font-sans text-xs font-bold">
          <a
            href={`#fuente-${m[1]}`}
            onClick={() => abrirFuente(m[1])}
            className="px-0.5 text-principal-texto no-underline hover:underline"
            aria-label={`${lang === 'es' ? 'Fuente' : 'Source'} ${m[1]}`}
          >
            {m[1]}
          </a>
        </sup>
      );
    })}
  </>
);

// Desplegable nativo: funciona con teclado y sin JavaScript, y la página no se hace eterna
const Plegable: React.FC<{ titulo: React.ReactNode; children: React.ReactNode }> = ({ titulo, children }) => (
  <details className="group border-b border-secundarios-dark/20 dark:border-white/20">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded py-4 [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal focus-visible:ring-offset-2">
      {titulo}
      <ChevronDown size={24} aria-hidden="true" className="shrink-0 text-principal-texto transition-transform group-open:rotate-180 motion-reduce:transition-none" />
    </summary>
    <div className="pb-6">{children}</div>
  </details>
);
const listaPlegable = 'border-t border-secundarios-dark/20 dark:border-white/20';
const tituloPlegable = '!text-xl md:!text-2xl !leading-snug !m-0 text-secundarios-dark dark:text-secundarios-light';

// Las fuentes están plegadas: al pulsar una nota se abren antes de que el navegador salte a ella
const abrirFuente = (n: string) => {
  const plegable = document.getElementById(`fuente-${n}`)?.closest('details');
  if (plegable) plegable.open = true;
};

const BotonPdf: React.FC<{ href: string; texto: string; detalle: string }> = ({ href, texto, detalle }) => (
  <div className="flex flex-col items-start gap-2">
    <a
      href={href}
      download
      className="inline-flex items-center justify-center gap-2 rounded-full bg-principal px-6 py-3 font-sans text-[1.1875rem] font-bold text-white no-underline shadow-md transition hover:-translate-y-0.5 hover:bg-principal/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal focus-visible:ring-offset-2"
    >
      <Download size={20} aria-hidden="true" /> {texto}
    </a>
    <span className="font-sans text-sm text-secundarios-dark/80 dark:text-secundarios-light/80">{detalle}</span>
  </div>
);

const GuiaFiestas: React.FC<{ lang: Language }> = ({ lang }) => {
  const c = guiaFiestasContent[lang];

  // Pasada la fecha, aunque la web no se haya vuelto a publicar, la página lleva a la portada
  useEffect(() => {
    if (!guiaFiestasVigente()) window.location.replace(lang === 'es' ? '/' : '/en/');
  }, [lang]);

  return (
    <>
      <Navbar lang={lang} />

      <main className="pt-[72px] md:pt-[114px] bg-secundarios-light dark:bg-secundarios-dark min-h-screen transition-colors duration-300">
        {/* Portada en naranja: título grande y grueso (el blanco sobre naranja solo vale en letra grande) */}
        <section className="relative overflow-hidden bg-principal text-white">
          <style>{`@keyframes nevar{from{transform:translateY(-100%)}to{transform:none}}.copo{animation:nevar 3.6s cubic-bezier(.3,.6,.4,1) both}@media (prefers-reduced-motion:reduce){.copo{animation:none}}`}</style>
          <Nieve />
          <div className="relative max-w-5xl mx-auto px-6 md:px-12 lg:px-8 py-10 md:py-16 grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div className="relative">
            {/* Etiqueta en blanco con texto naranja oscuro: en letra pequeña, el blanco sobre naranja no llega a 4,5:1 */}
            <p className="inline-block rounded-full bg-white px-3 pt-1.5 pb-1 !font-sans !text-sm !font-extrabold uppercase !tracking-widest !text-[#ad2f00] !mb-5">{c.etiqueta}</p>
            <h1 className="como-h2 mb-6 leading-tight tracking-tight text-balance !text-white">{c.titulo}</h1>
            <p className="font-sans !text-2xl font-bold !leading-snug text-white max-w-3xl">{c.bajada}</p>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-anthro md:aspect-[4/3]">
              <img src={foto('familia')} srcSet={`${foto('familia-640')} 640w, ${foto('familia')} 900w`} sizes="(min-width: 1024px) 456px, (min-width: 768px) 45vw, calc(100vw - 48px)" alt={c.fotoAlt} width={900} height={675} fetchPriority="high" className="h-full w-full object-cover" />
            </div>
          </div>
        </section>

        {/* Introducción y descarga */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-14 md:pt-20">
          {c.intro.map((parrafo) => (
            <p key={parrafo} className={`${textoBase} mb-5`}>
              <ConNotas texto={parrafo} lang={lang} />
            </p>
          ))}
          <div className="mt-8">
            <BotonPdf href={c.pdf.href} texto={c.pdf.texto} detalle={c.pdf.detalle} />
          </div>
        </section>

        {/* Antes de la cena */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-14 md:pt-20">
          <div className="rounded-anthro bg-white dark:bg-white/5 border border-secundarios-gray dark:border-white/10 p-6 md:p-8">
            <h2 className="!text-2xl md:!text-3xl !leading-tight text-secundarios-dark dark:text-secundarios-light mb-4">{c.antesTitulo}</h2>
            <ul className="list-disc pl-6 space-y-2">
              {c.antes.map((a) => (
                <li key={a.fuerte} className={textoBase}>
                  <strong>{a.fuerte}</strong>
                  {a.resto}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cuatro pasos */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-14 md:pt-20">
          <h2 className={`${tituloSeccion} mb-10`}>{c.pasosTitulo}</h2>
          <ol className="space-y-10">
            {c.pasos.map((p, i) => (
              <li key={p.titulo} className="grid grid-cols-[3rem_1fr] md:grid-cols-[3.5rem_1fr] gap-4 md:gap-6">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-principal pt-1 font-sans text-2xl md:text-3xl font-black text-white"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="!text-xl md:!text-2xl !leading-snug text-secundarios-dark dark:text-secundarios-light mb-2">{p.titulo}</h3>
                  {p.texto && <p className={textoBase}><ConNotas texto={p.texto} lang={lang} /></p>}
                  {p.idea && (
                    <p className="my-3 rounded-anthro bg-terciarios-green px-5 py-4 font-sans text-lg md:text-xl font-extrabold leading-snug !text-black">
                      {p.idea}
                    </p>
                  )}
                  {p.dato && <p className={textoBase}><ConNotas texto={p.dato} lang={lang} /></p>}
                  {p.lista && (
                    <ul className="list-disc pl-6 space-y-2">
                      {p.lista.map((l) => (
                        <li key={l} className={textoBase}><ConNotas texto={l} lang={lang} /></li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Por qué importa en los países hispanohablantes (resumen de la Teoría del Cambio) */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-14 md:pt-20">
          <h2 className={`${tituloSeccion} mb-8`}>{c.espanol.titulo}</h2>
          <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
            {c.espanol.puntos.map((p) => (
              <li key={p.titulo} className="rounded-anthro border border-secundarios-gray border-t-4 !border-t-principal bg-white p-5 dark:border-white/10 dark:bg-white/5">
                <h3 className="!m-0 !mb-2 !text-xl !leading-snug text-balance text-secundarios-dark dark:text-secundarios-light">{p.titulo}</h3>
                <p className={`${textoBase} !m-0`}>{p.texto}</p>
              </li>
            ))}
          </ul>
          <p className={`${textoBase} mt-6 font-bold`}><ConEnlaces texto={c.espanol.enlace} lang={lang} /></p>
        </section>

        {/* Respuestas */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-14 md:pt-20">
          <h2 className={`${tituloSeccion} mb-10`}>{c.respuestasTitulo}</h2>
          <div className="grid items-start gap-4 md:grid-cols-2 md:gap-5">
            {c.respuestas.map((r) => (
              <details key={r.q} className="group overflow-hidden rounded-anthro border border-secundarios-gray bg-white transition-shadow hover:shadow-lg open:shadow-lg dark:border-white/10 dark:bg-white/5">
                <summary className="flex cursor-pointer list-none items-stretch [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-principal">
                  <span className="relative w-28 shrink-0 overflow-hidden sm:w-44 md:w-28 lg:w-44">
                    <img src={foto(r.foto)} alt="" width={640} height={480} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
                  </span>
                  <span className="flex min-h-28 flex-1 items-center justify-between gap-3 p-4 sm:min-h-32 sm:p-5 md:p-4 lg:p-5">
                    <h3 className="!m-0 !text-lg lg:!text-xl !leading-snug text-balance text-secundarios-dark dark:text-secundarios-light">{r.q}</h3>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cuartos-yellow text-black">
                      <ChevronDown size={22} aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                    </span>
                  </span>
                </summary>
                <p className={`${textoBase} border-t-4 border-cuartos-yellow p-5`}><ConNotas texto={r.a} lang={lang} /></p>
              </details>
            ))}
          </div>
        </section>

        {/* Una charla del seminario: rompe la página de solo texto y lleva visitas a la ficha de la charla.
            El vídeo no se descarga hasta pulsar (EmbedAlPulsar), como en el resto de la web */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-14 md:pt-20">
          <h2 className={`${tituloSeccion} mb-6`}>{c.charla.titulo}</h2>
          <p className={`${textoBase} mb-8`}>{c.charla.texto}</p>
          <EmbedAlPulsar
            lang={lang}
            proveedor="youtube"
            src="https://www.youtube-nocookie.com/embed/J9xTbEmGFd0?rel=0&modestbranding=1"
            title={c.charla.tituloVideo}
            miniatura="https://img.youtube.com/vi/J9xTbEmGFd0/sddefault.jpg"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            className="w-full max-w-3xl aspect-video overflow-hidden rounded-anthro border border-secundarios-gray dark:border-white/10"
          />
          <p className={`${textoBase} mt-6 font-bold`}>
            <ConEnlaces texto={c.charla.enlace} lang={lang} />
          </p>
        </section>

        {/* Tecnicismos: la palabra técnica y, debajo, cómo decirla. En el móvil se pasan con el dedo; en pantallas grandes, cuadrícula */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-14 md:pt-20">
          <h2 id="tecnicismos" className={`${tituloSeccion} mb-8`}>{c.palabrasTitulo}</h2>
          <ul
            tabIndex={0}
            aria-labelledby="tecnicismos"
            className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal"
          >
            {c.palabras.map(([antes, ahora], i) => {
              const ultima = i === c.palabras.length - 1;
              return (
                <li
                  key={antes}
                  className={`w-[78%] shrink-0 snap-start rounded-anthro p-5 sm:w-[45%] md:w-auto ${ultima ? 'bg-terciarios-green !text-black md:col-span-2 lg:col-span-3' : 'border border-secundarios-gray bg-white text-secundarios-dark dark:border-white/10 dark:bg-white/5 dark:text-secundarios-light'}`}
                >
                  <p className={`!m-0 !mb-2 !font-sans !text-base !leading-snug ${ultima ? '!text-black' : ''}`}>
                    {c.palabrasCabecera[0].replace('…', '')} <strong>{antes}</strong>
                  </p>
                  <p className={`!m-0 !font-sans !text-lg !font-extrabold !leading-snug ${ultima ? '!text-black' : ''}`}>{ahora}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Si se tuerce */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-14 md:pt-20">
          <h2 className={`${tituloSeccion} mb-8`}>{c.tuerceTitulo}</h2>
          <ul className="list-disc pl-6 space-y-3">
            {c.tuerce.map((t) => (
              <li key={t.fuerte} className={textoBase}>
                <strong>{t.fuerte}</strong>
                {t.resto}
              </li>
            ))}
          </ul>
        </section>

        {/* Discord y compartir la guía */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-14 md:pt-20">
          <div className="grid overflow-hidden rounded-anthro border border-secundarios-gray bg-white dark:border-white/10 dark:bg-white/5 md:grid-cols-2">
            <img src={foto('encuentro')} alt={c.discord.alt} width={960} height={720} loading="lazy" className="aspect-[16/10] h-full w-full object-cover md:aspect-auto" />
            <div className="flex flex-col items-start gap-5 p-6 md:p-8 lg:p-10">
              <h2 className="!m-0 !text-3xl !leading-tight text-balance text-secundarios-dark dark:text-secundarios-light">{c.discord.titulo}</h2>
              <p className={`${textoBase} !m-0`}>{c.discord.texto}</p>
              <a href={discordInviteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-principal px-6 py-3 text-center font-sans text-[1.1875rem] font-bold text-white no-underline shadow-md transition hover:-translate-y-0.5 hover:bg-principal/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal focus-visible:ring-offset-2">
                {c.discord.boton}
              </a>
              <a href={`https://wa.me/?text=${encodeURIComponent(c.discord.mensaje)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center gap-2 rounded font-sans text-base font-bold text-principal-texto underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal">
                <Share2 size={18} aria-hidden="true" />
                {c.discord.compartir}
              </a>
            </div>
          </div>
        </section>

        {/* Quién está detrás: qué hace iaS, con quién trabaja (BlueDot como patrocinador, igual que en la portada) y por qué importa */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-14 md:pt-20">
          <h2 className={`${tituloSeccion} mb-8`}>{c.quienTitulo}</h2>
          <a href={lang === 'es' ? '/seminario-bluedot-impact' : '/en/seminario-bluedot-impact'} className="inline-flex flex-col items-start gap-1 mb-8 text-secundarios-dark dark:text-secundarios-light no-underline hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal rounded">
            <span className="text-xs font-bold uppercase tracking-[0.12em] opacity-70">{c.patrocinio}</span>
            <img src={src(logoBlueDot)} alt="BlueDot Impact" width={261} height={101} loading="lazy" className="w-[260px] h-auto -my-[31px] -ml-[14px] dark:hidden" />
            <img src={src(logoBlueDotWhite)} alt="BlueDot Impact" width={261} height={101} loading="lazy" className="w-[260px] h-auto -my-[31px] -ml-[14px] hidden dark:block" />
          </a>
          <div className={listaPlegable}>
            {c.quien.map((q) => (
              <Plegable key={q.titulo} titulo={<h3 className={tituloPlegable}>{q.titulo}</h3>}>
                <p className={textoBase}><ConEnlaces texto={q.texto} lang={lang} /></p>
              </Plegable>
            ))}
          </div>
        </section>

        {/* Material de consulta, plegado */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 py-14 md:py-20">
          <div className={listaPlegable}>
            <Plegable titulo={<h2 className={tituloPlegable}>{c.fuentesTitulo}</h2>}>
              <ol className="list-decimal pl-6 space-y-2">
                {c.fuentes.map((f, i) => (
                  <li key={f.url + i} id={`fuente-${i + 1}`} className="!scroll-mt-32 font-serif text-base leading-relaxed text-secundarios-dark dark:text-secundarios-light">
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-principal/60 underline-offset-2 hover:text-principal-texto hover:decoration-principal transition-colors"
                    >
                      {f.texto}
                    </a>
                  </li>
                ))}
              </ol>
              <p className="!m-0 !mt-4 !font-sans !text-sm text-secundarios-dark dark:text-secundarios-light">{c.creditoFotos}</p>
            </Plegable>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </>
  );
};

export default GuiaFiestas;
