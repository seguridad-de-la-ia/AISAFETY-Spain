import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { translations } from '@locales/translations';
import Navbar from '@components/Navbar';
import BibliotecaHero from '@components/BibliotecaHero';
import GrillaBiblioteca from '@components/GrillaBiblioteca';
import GrillaFichas, { type FichaEntry } from '@components/GrillaFichas';
import GrillaInformes from '@components/GrillaInformes';
import Footer from '@components/Footer';
import JoinModal from '@components/JoinModal';

type Language = 'es' | 'en';
type Filtro = 'todo' | 'editorial' | 'ficha' | 'informe';

interface PaperData {
  title: string;
  summary: string;
  originalAuthors: string[];
  writtenBy: string;
  translatedBy?: string;
  originalPaperUrl: string;
  traslationPaperUrl: string;
  keywords: string[];
  publishDate: Date;
  image?: string;
}

interface PaperEntry {
  id: string;
  data: PaperData;
}

interface BibliotecaHubProps {
  lang: Language;
  papers: PaperEntry[];
  fichas: FichaEntry[];
}

// Lecturas traducidas en altruismoeficaz.net: se enlazan, no se copian
const LECTURAS = [
  { titulo: '¿Qué es la alineación de la inteligencia artificial?', autoria: 'Adam Jones', slug: 'que-es-la-alineacion-de-la-inteligencia-artificial' },
  { titulo: 'Introducción al control de la IA', autoria: 'Sarah Hastings-Woodhouse', slug: 'introduccion-al-control-de-la-ia' },
  { titulo: 'Pérdida gradual de poder: resumen', autoria: 'Aniket Chakravorty y Dewi Erwan', slug: 'perdida-gradual-de-poder-resumen' },
  { titulo: 'La revolución de la IA: el camino hacia la superinteligencia', autoria: 'Tim Urban', slug: 'la-revolucion-de-la-ia-el-camino-hacia-la-superinteligencia' },
];

const BibliotecaHub: React.FC<BibliotecaHubProps> = ({ lang, papers, fichas }) => {
  const t = translations[lang];
  const [showModal, setShowModal] = useState(false);

  const [filtro, setFiltro] = useState<Filtro>('todo');

  // Mismo botón de filtro que en la agenda (ProximosEventos)
  const chip = (valor: Filtro, texto: string) => (
    <button
      type="button"
      onClick={() => setFiltro(valor)}
      aria-pressed={filtro === valor}
      className={`px-4 py-1.5 rounded-full border font-sans text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal ${
        filtro === valor
          ? 'bg-fondo-fuerte text-secundarios-light border-fondo-fuerte dark:bg-secundarios-light dark:text-secundarios-dark dark:border-secundarios-light'
          : 'border-secundarios-dark/20 dark:border-secundarios-light/30 text-secundarios-dark dark:text-secundarios-light hover:border-principal'
      }`}
    >
      {texto}
    </button>
  );
  const tituloApartado = '!text-seccion !mb-6 text-secundarios-dark dark:text-secundarios-light';

  const openModal = () => {
    setShowModal(true);
  };

  return (
    <>
      {/* Barra de navegación global */}
      <Navbar lang={lang} />
      
      {/* Contenedor principal con espaciado superior para el Navbar */}
      <main className="pt-32 md:pt-40 px-4 md:px-8">
        
        {/* Hero de la biblioteca */}
        <BibliotecaHero t={t} />

        <div className="max-w-[1100px] mx-auto space-y-14 md:space-y-20 mb-16 md:mb-24">
          <div role="group" aria-label={t.biblioteca.filtrar} className="flex flex-wrap justify-center gap-2 !mb-10">
            {chip('todo', t.biblioteca.tipos.todo)}
            {chip('editorial', t.biblioteca.tipos.editorial)}
            {chip('ficha', t.biblioteca.tipos.ficha)}
            {chip('informe', t.biblioteca.tipos.informe)}
          </div>

          {(filtro === 'todo' || filtro === 'editorial') && (
            <section id="editoriales" aria-labelledby="t-editoriales" className="scroll-mt-navbar">
              <h2 id="t-editoriales" className={tituloApartado}>{t.biblioteca.apartados.editoriales}</h2>
              <GrillaBiblioteca papers={papers} lang={lang} t={t} />
            </section>
          )}

          {(filtro === 'todo' || filtro === 'ficha') && (
            <section id="fichas-informativas" aria-labelledby="t-fichas" className="scroll-mt-navbar">
              <h2 id="t-fichas" className={tituloApartado}>{t.biblioteca.apartados.fichas}</h2>
              <GrillaFichas fichas={fichas} lang={lang} t={t} />
            </section>
          )}

          {(filtro === 'todo' || filtro === 'informe') && (
            <section id="informes" aria-labelledby="t-informes" className="scroll-mt-navbar">
              <h2 id="t-informes" className={tituloApartado}>{t.biblioteca.apartados.informes}</h2>
              <GrillaInformes lang={lang} t={t} />
            </section>
          )}

          {filtro === 'todo' && (
            <section id="legislacion-y-gobernanza" aria-labelledby="t-legislacion" className="scroll-mt-navbar">
              <h2 id="t-legislacion" className={tituloApartado}>{t.biblioteca.apartados.legislacion}</h2>
              <p className="!mb-0 text-secundarios-dark dark:text-secundarios-light">{t.biblioteca.legislacionTexto}</p>
            </section>
          )}
        </div>

        {/* El glosario solo existe en español */}
        {lang === 'es' && (
          <section className="max-w-2xl mx-auto mb-8 p-6 md:p-8 suave-naranja dark:bg-white/5 dark:border dark:border-white/15 rounded-anthro text-center">
            <h2 className="como-h4 !mb-2 !text-principal-texto">Glosario inglés-español</h2>
            <p className="!mb-4">Consulta cómo se dice en español cada término de seguridad de la IA.</p>
            <a href="/glosario" className="inline-flex items-center gap-2 py-2 font-sans font-bold text-principal-texto hover:underline">
              Ver el glosario
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </section>
        )}

        {lang === 'es' && (
          <section aria-labelledby="t-lecturas" className="max-w-2xl mx-auto mb-8 p-6 md:p-8 suave-naranja dark:bg-white/5 dark:border dark:border-white/15 rounded-anthro">
            <h2 id="t-lecturas" className="como-h4 !mb-4 !text-principal-texto text-center">Lecturas en español para empezar</h2>
            <ul className="!m-0 !p-0 list-none flex flex-col gap-4">
              {LECTURAS.map((l) => (
                <li key={l.slug} className="!m-0">
                  <a
                    href={`https://altruismoeficaz.net/articulos/${l.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans font-bold text-principal-texto hover:underline"
                  >
                    {l.titulo}
                  </a>
                  <span className="block text-secundarios-dark dark:text-secundarios-light">{l.autoria}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Lecturas externas: se enlazan, no se copian, porque el sitio no indica licencia */}
        <section className="max-w-2xl mx-auto mb-16 md:mb-24 p-6 md:p-8 bg-secundarios-gray dark:bg-white/5 rounded-anthro text-center">
          <h2 className="como-h4 !mb-2 !text-principal-texto">{t.biblioteca.masLecturasTitle}</h2>
          <p className="!mb-4 text-secundarios-dark/80 dark:text-secundarios-light/80">{t.biblioteca.masLecturasText}</p>
          <a
            href="https://aistranslate.org/translations/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-2 font-sans font-bold text-principal-texto hover:underline"
          >
            {t.biblioteca.masLecturasCta}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </section>
      </main>

      <JoinModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        lang={lang}
        title={t.subscribe.title}
        subtitle={t.subscribe.subtitle}
        action="https://script.google.com/macros/s/AKfycbwYyiRXPZdeFNO1ybtrnd5xa9ndfNvIfXr-e7rF0HsfKcz4eWckOsswSD9yoEO_87w63g/exec"
        subject="Nuevo suscriptor desde Biblioteca de Papers"
        successMessage={lang === 'es' ? 'Te hemos registrado correctamente.' : 'You have been successfully registered.'}
      />

      <div id="footer">
        <Footer 
          lang={lang} 
          onSubscribeClick={openModal}
        />
      </div>
    </>
  );
};

export default BibliotecaHub;
