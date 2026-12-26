// Preguntas de la portada. Salen de las búsquedas reales con las que se llega a ella (Google Search Console, junio a diciembre de 2026):
// «ias que es», «ia segura», «ai safety», «ai safety barcelona / colombia / mexico», «hay alguno gratis», «está en español?».
// El texto va siempre en el HTML, aunque esté plegado, para los buscadores y los asistentes de IA.
import React from 'react';
import { ChevronDown } from 'lucide-react';
import { parseText } from '@utils/parseText';

type Language = 'es' | 'en';
interface Pregunta { q: string; a: string; enlace: { href: string; texto: string } }

export const preguntasPortada: Record<Language, { titulo: string; lista: Pregunta[] }> = {
  es: {
    titulo: 'Dudas rápidas',
    lista: [
      { q: '¿Qué es iaS?', a: '**iaS** es Inteligencia Artificial Segura, un hub de seguridad de la IA en español. Informamos sobre los riesgos más graves de la IA, formamos a quienes quieren contribuir y pedimos que se frene la IA más avanzada hasta que se pueda demostrar que es segura.', enlace: { href: '/que-hacemos', texto: 'Qué hacemos' } },
      { q: '¿Qué es una IA segura?', a: 'Una **IA segura** es la que hace lo que queremos que haga, se puede supervisar y corregir, y no causa daños graves ni por un fallo ni porque alguien la utilice mal. Todavía no hay un método que lo garantice en los sistemas más avanzados.', enlace: { href: '/riesgos-de-la-ia', texto: 'Riesgos de la IA' } },
      { q: '¿Qué significa «AI safety» en español?', a: '**AI safety** se traduce como seguridad de la IA: el campo que se ocupa de que la inteligencia artificial no cause daños graves, tanto si falla como si alguien la utiliza mal.', enlace: { href: '/que-es-la-seguridad-de-la-ia', texto: 'Qué es la seguridad de la IA' } },
      { q: '¿Dónde está iaS?', a: 'Tenemos sedes en **Madrid, Valencia y Barcelona**, y el curso y el seminario son en línea, así que puedes participar desde cualquier país. En América Latina trabajamos con grupos de Argentina, México, Colombia, Perú y Chile.', enlace: { href: '/red', texto: 'Busca tu país' } },
      { q: '¿Es gratis? ¿Está en español?', a: 'Sí a las dos cosas: el **curso**, el **seminario** y el **boletín** son gratuitos y en español, y no hace falta tener conocimientos técnicos.', enlace: { href: '/curso-estrategia-agi', texto: 'Ver el curso' } },
    ],
  },
  en: {
    titulo: 'Quick questions',
    lista: [
      { q: 'What is iaS?', a: '**iaS** stands for Inteligencia Artificial Segura (Safe Artificial Intelligence), an AI safety hub for Spanish speakers. We inform people about the most serious risks of AI, train those who want to contribute, and call for the most advanced AI to be paused until it can be shown to be safe.', enlace: { href: '/en/que-hacemos', texto: 'What we do' } },
      { q: 'What is AI safety?', a: '**AI safety** is the field that works to keep artificial intelligence from causing serious harm, whether because it fails or because someone misuses it. In Spanish it is called “seguridad de la IA”.', enlace: { href: '/en/vision', texto: 'Our vision' } },
      { q: 'Where is iaS based?', a: 'We have chapters in **Madrid, Valencia and Barcelona**, and the course and seminar are online, so you can join from any country. In Latin America we work with groups in Argentina, Mexico, Colombia, Peru and Chile.', enlace: { href: '/en/network', texto: 'Find your country' } },
      { q: 'Is it free? Is it in Spanish?', a: 'Yes to both: the **course**, the **seminar** and the **newsletter** are free and in Spanish, and no technical background is needed.', enlace: { href: '/en/curso-estrategia-agi', texto: 'See the course' } },
    ],
  },
};

const PreguntasPortada: React.FC<{ lang: Language }> = ({ lang }) => (
  <div className="space-y-3">
    {preguntasPortada[lang].lista.map(({ q, a, enlace }) => (
      <details key={q} className="group rounded-[24px] p-5 md:p-6 suave-gris dark:border dark:border-white/15 dark:bg-white/5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <h3 className="!m-0 !text-lg md:!text-xl !font-bold !leading-snug">{q}</h3>
          <ChevronDown size={24} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <p className="!mt-4 !mb-3 max-w-3xl">{parseText(a)}</p>
        <a href={enlace.href} className="font-sans font-bold text-principal-texto underline underline-offset-4 hover:no-underline">{enlace.texto}</a>
      </details>
    ))}
  </div>
);

export default PreguntasPortada;
