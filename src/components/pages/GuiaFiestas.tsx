import React, { useEffect } from 'react';
import { Download } from 'lucide-react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import { ConEnlaces, tituloSeccion, textoBase } from '@components/pages/Voluntariado';
import EmbedAlPulsar from '@components/EmbedAlPulsar';
import { guiaFiestasContent, guiaFiestasVigente } from '@data/guia-fiestas';
import logoBlueDot from '@assets/logos__bluedot_impact.svg';
import logoBlueDotWhite from '@assets/logos__bluedot_impact_white.svg';

const src = (img: any) => (typeof img === 'string' ? img : img.src);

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
        <section className="bg-principal text-white">
          <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-14 md:pt-20 pb-14 md:pb-20">
            {/* Etiqueta en blanco con texto naranja oscuro: en letra pequeña, el blanco sobre naranja no llega a 4,5:1 */}
            <p className="inline-block rounded-full bg-white px-3 pt-1.5 pb-1 !font-sans !text-sm !font-extrabold uppercase !tracking-widest !text-[#ad2f00] !mb-5">{c.etiqueta}</p>
            <h1 className="como-h2 mb-6 leading-tight tracking-tight text-balance !text-white">{c.titulo}</h1>
            <p className="font-sans text-xl md:text-2xl font-bold leading-snug text-white max-w-3xl">{c.bajada}</p>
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

        {/* Respuestas */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-16 md:pt-24">
          <h2 className={`${tituloSeccion} mb-10`}>{c.respuestasTitulo}</h2>
          <div className="space-y-8">
            {c.respuestas.map((r) => (
              <div key={r.q}>
                <h3 className="inline-block rounded-md bg-cuartos-yellow px-3 pt-1.5 pb-1 !text-lg md:!text-xl !leading-snug !text-black mb-3">{r.q}</h3>
                <p className={textoBase}><ConNotas texto={r.a} lang={lang} /></p>
              </div>
            ))}
          </div>
        </section>

        {/* Una charla del seminario: rompe la página de solo texto y lleva visitas a la ficha de la charla.
            El vídeo no se descarga hasta pulsar (EmbedAlPulsar), como en el resto de la web */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-16 md:pt-24">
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

        {/* Palabras */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-16 md:pt-24">
          <h2 className={`${tituloSeccion} mb-8`}>{c.palabrasTitulo}</h2>
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-principal text-white">
                <th scope="col" className="px-4 py-3 font-sans text-lg font-extrabold">{c.palabrasCabecera[0]}</th>
                <th scope="col" className="px-4 py-3 font-sans text-lg font-extrabold">{c.palabrasCabecera[1]}</th>
              </tr>
            </thead>
            <tbody>
              {c.palabras.map(([antes, ahora]) => (
                <tr key={antes} className="border-b border-secundarios-gray dark:border-white/15">
                  <td className={`${textoBase} px-4 py-3 align-top`}>{antes}</td>
                  <td className={`${textoBase} px-4 py-3 align-top`}>{ahora}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Si se tuerce y WhatsApp */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-16 md:pt-24">
          <h2 className={`${tituloSeccion} mb-8`}>{c.tuerceTitulo}</h2>
          <ul className="list-disc pl-6 space-y-3">
            {c.tuerce.map((t) => (
              <li key={t.fuerte} className={textoBase}>
                <strong>{t.fuerte}</strong>
                {t.resto}
              </li>
            ))}
          </ul>

          <h2 className={`${tituloSeccion} mt-16 md:mt-24 mb-8`}>{c.whatsappTitulo}</h2>
          <blockquote className="rounded-anthro bg-white dark:bg-white/5 border border-secundarios-gray dark:border-white/10 p-6 md:p-8 font-serif text-lg italic leading-relaxed text-secundarios-dark dark:text-secundarios-light">
            {c.whatsapp}
          </blockquote>

          <div className="mt-12">
            <BotonPdf href={c.pdf.href} texto={c.pdf.texto} detalle={c.pdf.detalle} />
          </div>
        </section>

        {/* Quién está detrás: qué hace iaS, con quién trabaja (BlueDot como patrocinador, igual que en la portada) y por qué importa */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 pt-16 md:pt-24">
          <h2 className={`${tituloSeccion} mb-8`}>{c.quienTitulo}</h2>
          <a href="https://bluedot.org/" target="_blank" rel="noopener noreferrer" className="inline-flex flex-col items-start gap-1 mb-8 text-secundarios-dark dark:text-secundarios-light no-underline hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal rounded">
            <span className="text-xs font-bold uppercase tracking-[0.12em] opacity-70">{c.patrocinio}</span>
            <img src={src(logoBlueDot)} alt="BlueDot Impact" width={261} height={101} loading="lazy" className="w-[260px] h-auto -my-[31px] -ml-[14px] dark:hidden" />
            <img src={src(logoBlueDotWhite)} alt="BlueDot Impact" width={261} height={101} loading="lazy" className="w-[260px] h-auto -my-[31px] -ml-[14px] hidden dark:block" />
          </a>
          <div className="grid gap-6 md:grid-cols-3">
            {c.quien.map((q) => (
              <div key={q.titulo} className="rounded-anthro bg-white dark:bg-white/5 border border-secundarios-gray dark:border-white/10 p-6">
                <h3 className="!text-xl !leading-tight !text-principal-texto mb-3">{q.titulo}</h3>
                <p className="font-serif text-base leading-relaxed text-secundarios-dark dark:text-secundarios-light">
                  <ConEnlaces texto={q.texto} lang={lang} />
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Fuentes */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 lg:px-8 py-16 md:py-24">
          <h2 className="!text-2xl md:!text-3xl !leading-tight text-secundarios-dark dark:text-secundarios-light mb-6">{c.fuentesTitulo}</h2>
          <ol className="list-decimal pl-6 space-y-2">
            {c.fuentes.map((f, i) => (
              <li key={f.url + i} id={`fuente-${i + 1}`} className="scroll-mt-32 font-serif text-base leading-relaxed text-secundarios-dark dark:text-secundarios-light">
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
        </section>
      </main>

      <Footer lang={lang} />
    </>
  );
};

export default GuiaFiestas;
