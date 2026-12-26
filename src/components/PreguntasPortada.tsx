// Preguntas de la portada y del curso (las del curso, al final). Salen de las búsquedas reales con las que se llega a ella (Google Search Console, junio a diciembre de 2026):
// «ias que es», «ia segura», «ai safety», «ai safety barcelona / colombia / mexico», «hay alguno gratis», «está en español?».
// El texto va siempre en el HTML, aunque esté plegado, para los buscadores y los asistentes de IA.
import React from 'react';
import { ChevronDown } from 'lucide-react';
import { parseText } from '@utils/parseText';

type Language = 'es' | 'en';
interface Pregunta { q: string; a: string; enlace?: { href: string; texto: string } }

export const preguntasPortada: Record<Language, { titulo: string; lista: Pregunta[] }> = {
  es: {
    titulo: 'Dudas rápidas',
    lista: [
      { q: '¿Qué es iaS?', a: '**iaS** es Inteligencia Artificial Segura, un hub de seguridad de la IA en español. Informamos sobre los riesgos más graves de la IA, formamos a quienes quieren contribuir y pedimos que se frene la IA más avanzada hasta que se pueda demostrar que es segura.', enlace: { href: '/que-hacemos', texto: 'Qué hacemos' } },
      { q: '¿Qué es una inteligencia artificial segura?', a: 'Una **inteligencia artificial segura**, o IA segura, es la que hace lo que queremos que haga, se puede supervisar y corregir, y no causa daños graves ni por un fallo ni porque alguien la utilice mal. Todavía no hay un método que lo garantice en los sistemas más avanzados.', enlace: { href: '/riesgos-de-la-ia', texto: 'Riesgos de la IA' } },
      { q: '¿Qué significa «AI safety» en español?', a: '**AI safety** se traduce como seguridad de la IA: el campo que se ocupa de que la inteligencia artificial no cause daños graves, tanto si falla como si alguien la utiliza mal.', enlace: { href: '/que-es-la-seguridad-de-la-ia', texto: 'Qué es la seguridad de la IA' } },
      { q: '¿Cómo empiezo en seguridad de la IA?', a: 'Con el **curso** o el **seminario**, gratuitos, en línea y en español, sin conocimientos técnicos. También puedes hacer **voluntariado** en iaS, de 2 a 4 horas a la semana.', enlace: { href: '/seminario-bluedot-impact/como-hacer-carrera-en-ai-safety', texto: 'Carreras en seguridad de la IA' } },
      { q: '¿Qué significan IA, AI e iaS?', a: '**IA** es inteligencia artificial y **AI** es lo mismo en inglés (*artificial intelligence*). **iaS** somos nosotros: Inteligencia Artificial Segura.' },
      { q: '¿Quién está detrás de iaS?', a: 'Un equipo de personas voluntarias que dirige **Osmani Redondo** y que trabaja desde distintas ciudades.', enlace: { href: '/equipo', texto: 'Conoce al equipo' } },
      { q: '¿Qué IA es la más segura?', a: 'Ninguna lo es en todo. Un informe encargado por la Comisión Europea hizo 19 pruebas de manipulación a los modelos de ChatGPT, Claude y Gemini, y **ninguno fue el más seguro en todas**.', enlace: { href: '/biblioteca', texto: 'Ver el informe en la Biblioteca' } },
      { q: '¿Cómo puede una empresa utilizar la IA de forma segura?', a: 'Lo primero es saber en qué **nivel de riesgo** de la ley europea está cada uso: ordenar notas es de riesgo mínimo, atender a clientes obliga a avisar de que hay una IA y descartar candidatos a un puesto puede ser de alto riesgo.', enlace: { href: '/niveles-de-riesgo-ia', texto: 'Niveles de riesgo de la IA' } },
      { q: '¿Es lo mismo que la ciberseguridad?', a: 'No. La **ciberseguridad de la IA** (*AI security*) protege los sistemas frente a ataques y robos de datos; la **seguridad de la IA** (*AI safety*) protege a las personas de los daños que la IA puede causar, aunque nadie la ataque.', enlace: { href: '/que-es-la-seguridad-de-la-ia', texto: 'En qué se diferencian' } },
      { q: '¿Se puede pausar la IA?', a: 'Hace falta un **acuerdo internacional** que se pueda comprobar. iaS pide frenar el desarrollo de la IA más avanzada hasta que se pueda demostrar que es segura, no apagar la que ya utilizas.', enlace: { href: '/pausar-la-ia', texto: 'Pausar la IA: quién lo pide y cómo participar' } },
      { q: '¿Qué hace España en seguridad de la IA?', a: 'En septiembre de 2026 firmó el **Llamamiento para el control de los modelos de IA de frontera** y anunció un **Instituto de Seguridad de la IA** dentro de la AESIA, la agencia que supervisa la inteligencia artificial.', enlace: { href: '/biblioteca/ficha-informativa-005-plan-ia360', texto: 'Qué se sabe del Instituto' } },
      { q: '¿Dónde está iaS?', a: 'Tenemos sedes en **Madrid, Valencia y Barcelona**, y el curso y el seminario son en línea, así que puedes participar desde cualquier país. En América Latina trabajamos con grupos de Argentina, México, Colombia, Perú y Chile.', enlace: { href: '/red', texto: 'Busca tu país' } },
      { q: '¿Es gratis? ¿Está en español?', a: 'Sí a las dos cosas: el **curso**, el **seminario** y el **boletín** son gratuitos y en español, y no hace falta tener conocimientos técnicos.', enlace: { href: '/curso-estrategia-agi', texto: 'Ver el curso' } },
    ],
  },
  en: {
    titulo: 'Quick questions',
    lista: [
      { q: 'What is iaS?', a: '**iaS** stands for Inteligencia Artificial Segura (Safe Artificial Intelligence), an AI safety hub for Spanish speakers. We inform people about the most serious risks of AI, train those who want to contribute, and call for the most advanced AI to be paused until it can be shown to be safe.', enlace: { href: '/en/que-hacemos', texto: 'What we do' } },
      { q: 'What is AI safety?', a: '**AI safety** is the field that works to keep artificial intelligence from causing serious harm, whether because it fails or because someone misuses it. In Spanish it is called “seguridad de la IA”.', enlace: { href: '/en/vision', texto: 'Our vision' } },
      { q: 'How do I get involved in AI safety?', a: 'Start with our **course** or **seminar**, both free, online and in Spanish, with no technical background needed. You can also **volunteer** with iaS, 2 to 4 hours a week.', enlace: { href: '/en/seminario-bluedot-impact/como-hacer-carrera-en-ai-safety', texto: 'How to build a career in AI safety' } },
      { q: 'Is it AI or IA in Spanish?', a: 'In Spanish, AI is **IA**, short for *inteligencia artificial*. **iaS** is us: Inteligencia Artificial Segura, or Safe Artificial Intelligence.' },
      { q: 'Who is behind iaS?', a: 'A team of volunteers led by **Osmani Redondo** and working from different cities.', enlace: { href: '/en/equipo', texto: 'Meet the team' } },
      { q: 'Which AI is the safest?', a: 'None is safest at everything. A report commissioned by the European Commission ran 19 manipulation tests on the models behind ChatGPT, Claude and Gemini, and **no model was the safest in every test**.', enlace: { href: '/en/biblioteca', texto: 'See the report in our library' } },
      { q: 'Is AI safety the same as AI security?', a: 'No. **AI security** protects systems from attacks and data theft; **AI safety** protects people from the harm AI can cause, even when nobody attacks it.' },
      { q: 'What is Spain doing about AI safety?', a: 'In September 2026 Spain signed **A Call for Control of Frontier AI Models** and announced an **AI Safety Institute** within AESIA, its AI supervision agency. iaS has chapters in Madrid, Valencia and Barcelona.', enlace: { href: '/en/theory-of-change', texto: 'Why now and why Spain' } },
      { q: 'Where is iaS based?', a: 'We have chapters in **Madrid, Valencia and Barcelona**, and the course and seminar are online, so you can join from any country. In Latin America we work with groups in Argentina, Mexico, Colombia, Peru and Chile.', enlace: { href: '/en/network', texto: 'Find your country' } },
      { q: 'Is it free? Is it in Spanish?', a: 'Yes to both: the **course**, the **seminar** and the **newsletter** are free and in Spanish, and no technical background is needed.', enlace: { href: '/en/curso-estrategia-agi', texto: 'See the course' } },
    ],
  },
};

// Curso: en inglés, es la segunda página a la que más gente mandan los asistentes de IA (Umami, octubre a diciembre de 2026). Búsquedas de las que salen: «what is agi strategy»,
// «bluedot agi strategy course», «agi course cost», «ما هي شروط القبول» (requisitos de admisión), «agi españa» y «agi safety fundamentals».
export const preguntasCurso: Record<Language, { titulo: string; lista: Pregunta[] }> = {
  es: {
    titulo: 'Dudas rápidas',
    lista: [
      { q: '¿Hay algún curso gratis de seguridad de la IA en español?', a: 'Sí, este. El **curso de Estrategia ante la IAG de iaS** es gratuito, en línea y **en español de principio a fin**: las lecturas, los ejercicios y los debates. Dura cinco semanas y no pide conocimientos técnicos ni saber inglés. La próxima cohorte empieza a partir de marzo de 2027.' },
      { q: '¿Qué es la estrategia ante la IAG?', a: 'La **estrategia ante la IAG** estudia qué hacer ante una inteligencia artificial general, es decir, una IA capaz de igualar o superar a las personas en la mayoría de las tareas intelectuales: qué impulsa su avance, qué puede salir mal y qué pueden hacer gobiernos, empresas y personas para que la transición salga bien.' },
      { q: '¿Es el curso AGI Strategy de BlueDot Impact?', a: 'Es el mismo currículo, el de **BlueDot Impact**, impartido por iaS **en español**. Si lo prefieres en inglés, BlueDot ofrece el suyo; tienes el enlace en esta página.' },
      { q: '¿Cuánto cuesta?', a: 'Nada: el curso es **gratuito**. Lo que pide es tiempo, unas 25 horas en total: cinco reuniones en línea de 2 horas y unas 3 horas a la semana de lecturas y ejercicios.' },
      { q: '¿Qué requisitos hay para entrar?', a: 'No hacen falta conocimientos técnicos. Se entra **por solicitud** y los grupos son de 4 a 10 personas. Déjanos tu correo y te avisaremos cuando se abran las solicitudes de la próxima cohorte, que empezará a partir de marzo de 2027.' },
      { q: '¿Dan certificado?', a: 'Sí, un **certificado de iaS**, basado en el currículo de BlueDot Impact.' },
      { q: '¿Tengo que estar en España?', a: 'No. El curso es **en línea**, así que puedes hacerlo desde cualquier país.', enlace: { href: '/red', texto: 'Busca tu país' } },
      { q: '¿Es lo mismo que AGI Safety Fundamentals o que el curso de Google DeepMind?', a: 'No, son cursos distintos. Este es **AGI Strategy**: da una visión general de lo que está en juego y termina con tu propio plan para contribuir.' },
    ],
  },
  en: {
    titulo: 'Quick questions',
    lista: [
      { q: 'What is AGI strategy?', a: '**AGI strategy** looks at how to prepare for artificial general intelligence, AI that can match or surpass people at most intellectual tasks: what drives its progress, what could go wrong, and what governments, companies and individuals can do to make the transition go well.' },
      { q: 'Is this the BlueDot Impact AGI Strategy course?', a: 'It uses the same curriculum, by **BlueDot Impact**, and iaS runs it **in Spanish from start to finish**: readings, exercises and discussions. If you prefer English, BlueDot runs its own; the link is on this page.', enlace: { href: '/curso-estrategia-agi', texto: 'Ver esta página en español' } },
      { q: 'How much does the course cost?', a: 'Nothing: the course is **free**. What it takes is time, about 25 hours in total: five 2-hour online meetings plus around 3 hours a week of readings and exercises.' },
      { q: 'What are the admission requirements?', a: 'No technical background is needed. You join **by application**, in groups of 4 to 10 people, and sessions are in Spanish. Leave us your email and we will let you know when applications open for the next cohort, which will start after 1 March 2027.' },
      { q: 'Do I get a certificate?', a: 'Yes, a **certificate from iaS**, based on the BlueDot Impact curriculum.' },
      { q: 'Do I need to be in Spain?', a: 'No. The course is **online**, so you can take it from any country.', enlace: { href: '/en/network', texto: 'Find your country' } },
      { q: 'Is it the same as AGI Safety Fundamentals or the Google DeepMind course?', a: 'No, those are different courses. This one is **AGI Strategy**: it gives you the big picture of what is at stake and ends with your own plan to contribute.' },
    ],
  },
};

export const ListaPreguntas: React.FC<{ lista: Pregunta[] }> = ({ lista }) => (
  <div className="space-y-3">
    {lista.map(({ q, a, enlace }) => (
      <details key={q} className="group rounded-[24px] p-5 md:p-6 suave-gris dark:border dark:border-white/15 dark:bg-white/5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <h3 className="!m-0 !text-lg md:!text-xl !font-bold !leading-snug">{q}</h3>
          <ChevronDown size={24} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <p className="!mt-4 !mb-3 max-w-3xl">{parseText(a)}</p>
        {enlace && <a href={enlace.href} className="font-sans font-bold text-principal-texto underline underline-offset-4 hover:no-underline">{enlace.texto}</a>}
      </details>
    ))}
  </div>
);

const PreguntasPortada: React.FC<{ lang: Language }> = ({ lang }) => <ListaPreguntas lista={preguntasPortada[lang].lista} />;

export default PreguntasPortada;
