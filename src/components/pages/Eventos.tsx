import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import JoinModal from '@components/JoinModal';
import EventoPresencial from '@components/EventoPresencial';
import ProximosEventos, { CALENDARIO_LUMA, conUtm } from '@components/ProximosEventos';
import { translations } from '@locales/translations';

import fotoSala from '@assets/madrid/w4ais-sala-cabecera.webp';
import fotoGrupo from '@assets/madrid/primer-evento-grupo.webp';
import fotoCharla from '@assets/madrid/codemeet-sonrisa.webp';
import fotoBarcelona from '@assets/barcelona/charla-publico.webp';
import fotoHackaton from '@assets/madrid/apart-global-south-jurado-3x2.webp';

type Language = 'es' | 'en';
export interface CharlaVista { id: string; titulo: string; nombre: string; imagen: string }

export const eventosContent = {
  es: {
    seoTitle: 'Eventos de seguridad de la IA en español | iaS',
    description: 'Próximos eventos de iaS: seminario en línea, encuentros presenciales en Madrid, Valencia y Barcelona, y sprints de investigación.',
    titulo: 'Próximos eventos',
    entradilla: 'Seminario en línea, encuentros presenciales y sprints de investigación. Pulsa en un evento para apuntarte.',
    seguir: 'Seguir el calendario en Luma',
    ver: 'Ya puedes ver',
    todas: 'Todas las charlas',
    asi: 'Así son nuestros encuentros',
    pies: ['Primer encuentro de iaS, en Madrid', 'CodeMeet, en Madrid', 'AI Safety Barcelona', 'Jurado del Global South AI Safety Hackathon, en línea'],
    altSala: 'Charla de iaS ante una sala llena en Madrid',
  },
  en: {
    seoTitle: 'AI safety events in Spain and online | iaS',
    description: 'Upcoming iaS events: online seminar, in-person meetups in Madrid, Valencia and Barcelona, and research sprints.',
    titulo: 'Upcoming events',
    entradilla: 'Online seminar, in-person meetups and research sprints. Click an event to register.',
    seguir: 'Follow the calendar on Luma',
    ver: 'Watch now',
    todas: 'All talks',
    asi: 'What our meetups are like',
    pies: ['First iaS meetup, in Madrid', 'CodeMeet, in Madrid', 'AI Safety Barcelona', 'Judging the Global South AI Safety Hackathon, online'],
    altSala: 'iaS talk to a full room in Madrid',
  },
} as const;

// Página «Eventos»: todos los próximos eventos de iaS (sede, delegaciones y seminario), con filtros. Cada tarjeta lleva
// directamente a la inscripción en Luma.
const Eventos: React.FC<{ lang: Language; charlas: CharlaVista[] }> = ({ lang, charlas }) => {
  const t = translations[lang];
  const c = eventosContent[lang];
  const prefijo = lang === 'es' ? '' : '/en';
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Navbar lang={lang} />

      <main className="pt-36 md:pt-44 px-6 md:px-20 lg:px-24 pb-20 md:pb-32 bg-secundarios-light dark:bg-secundarios-dark min-h-screen transition-colors duration-300 text-secundarios-dark dark:text-secundarios-light">
        <div className="max-w-[1100px] mx-auto">
          <EventoPresencial lang={lang} sinFotoEnMovil className="mb-10 md:mb-14" />
          <header className="mb-10 md:mb-14 grid lg:grid-cols-[6fr_5fr] items-center gap-8 lg:gap-12">
            <div>
              <h1 className="como-h2 text-secundarios-dark dark:text-white !mb-3">{c.titulo}</h1>
              <p className="!mb-6 text-balance">{c.entradilla}</p>
            <a
              href={conUtm(CALENDARIO_LUMA, 'eventos')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-2.5 px-5 rounded-xl border-2 border-principal text-principal-texto font-sans font-bold text-base no-underline hover:bg-principal/10 dark:hover:bg-principal/15 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal"
            >
              {c.seguir} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            </div>
            <img src={fotoSala.src} width={fotoSala.width} height={fotoSala.height} alt={c.altSala} fetchPriority="high" className="w-full aspect-[3/2] rounded-[28px] object-cover" />
          </header>

          <ProximosEventos lang={lang} campana="eventos" filtros datosEstructurados />

          <section className="mt-20 md:mt-24">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="!text-seccion !m-0">{c.ver}</h2>
              <a href={`${prefijo}/seminario-bluedot-impact`} className="font-sans text-lg font-bold text-principal-texto underline underline-offset-4">{c.todas}</a>
            </div>
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 list-none !p-0 !m-0">
              {charlas.map((ch) => (
                <li key={ch.id} className="!m-0">
                  <a href={`${prefijo}/seminario-bluedot-impact/${ch.id}`} className="group block no-underline text-inherit">
                    <img src={ch.imagen} alt="" width={320} height={320} loading="lazy" className="aspect-square w-full rounded-[24px] object-cover" />
                    <span className="mt-3 block font-sans text-lg font-bold leading-tight">{ch.nombre}</span>
                    <span className="mt-1 block font-sans text-base leading-snug text-principal-texto group-hover:underline">{ch.titulo}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-20 md:mt-24">
            <h2 className="!text-seccion !mt-0 !mb-6">{c.asi}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
              {[fotoGrupo, fotoCharla, fotoBarcelona, fotoHackaton].map((f, i) => (
                <figure key={f.src} className="!m-0">
                  <img src={f.src} width={f.width} height={f.height} alt="" loading="lazy" className="aspect-[3/2] w-full rounded-[24px] object-cover" />
                  <figcaption className="mt-3 font-sans text-base font-bold">{c.pies[i]}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>
      </main>

      <JoinModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        lang={lang}
        title={t.subscribe.title}
        subtitle={t.subscribe.subtitle}
        action="https://script.google.com/macros/s/AKfycbwYyiRXPZdeFNO1ybtrnd5xa9ndfNvIfXr-e7rF0HsfKcz4eWckOsswSD9yoEO_87w63g/exec"
        subject="Nuevo suscriptor desde Eventos"
        successMessage={lang === 'es' ? 'Te hemos registrado correctamente.' : 'You have been successfully registered.'}
      />

      <Footer lang={lang} onSubscribeClick={() => setShowModal(true)} />
    </>
  );
};

export default Eventos;
