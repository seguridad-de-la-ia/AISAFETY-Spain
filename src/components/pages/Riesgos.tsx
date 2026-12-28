// Página «Riesgos de la IA»: bloques cortos, tarjetas y caras. El texto completo sale de riesgos.md y va plegado en «Leer más»,
// así está a mano (y en el HTML, para los buscadores) sin convertir la página en un documento. Los resúmenes están aquí.
import React, { useState } from 'react';
import { ArrowRight, Bug, ChevronDown, Globe2, ShieldAlert } from 'lucide-react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import JoinModal from '@components/JoinModal';
import { translations } from '@locales/translations';
import foto from '@assets/madrid/codemeet-charla.webp';

export interface Ponente { id: string; nombre: string; titulo: string; imagen: string; href: string }
interface Props {
  textos: Record<string, string>; // título del apartado (###) → HTML de sus párrafos
  ponentes: Record<string, Ponente>;
}

const tipos = [
  {
    id: 'uso-indebido', titulo: 'Uso indebido', Icono: ShieldAlert, tono: 'suave-naranja', frase: 'Alguien usa la IA para hacer daño.', estado: 'Ya ocurre',
    riesgos: [
      { t: 'Estafas, fraudes y contenido falso', c: 'La IA ya se usa para estafar, chantajear y crear imágenes íntimas sin consentimiento.' },
      { t: 'Ciberataques', c: 'Hay grupos criminales y atacantes vinculados a Estados que ya se sirven de ella.', p: ['ai-x-cyber-risks', 'mythos-glasswing-zero-days-emergencia-ventana'] },
      { t: 'Armas biológicas y químicas', c: 'Varias empresas no pudieron descartar que sus modelos ayudaran a fabricarlas.' },
    ],
  },
  {
    id: 'fallos', titulo: 'Fallos de la IA', Icono: Bug, tono: 'suave-morado', frase: 'El sistema hace algo que nadie quería.', estado: 'Los errores, a diario; perder el control, todavía no',
    riesgos: [
      { t: 'Información falsa y errores', c: 'La IA da datos falsos y consejos equivocados, y con los agentes, que ejecutan tareas por su cuenta, es más difícil corregir el error a tiempo.' },
      { t: 'Pérdida de control', c: 'Sería que una IA actuara sin que nadie pudiera pararla, algo que los sistemas de febrero de 2026 todavía no podían provocar, aunque iban mejorando.', p: ['cot-red-handed-monitorizar-pensamientos-ia', 'ai-safety-via-debate-capacidades-asimetricas'] },
    ],
  },
  {
    id: 'riesgos-sistemicos', titulo: 'Riesgos para la sociedad', Icono: Globe2, tono: 'suave-verde', frase: 'La IA se extiende y cambia cómo vivimos.', estado: 'Primeros indicios',
    riesgos: [
      { t: 'Empleo', c: 'Hay indicios de menos trabajo para quien empieza en ocupaciones como la escritura.' },
      { t: 'Autonomía de las personas', c: 'Depender de la IA puede debilitar el pensamiento crítico.' },
      { t: 'Dependencia de unos pocos países y empresas', c: 'Si la IA más avanzada está en pocas manos, los demás países pierden capacidad de decidir.', p: ['europa-2031-dependencia-ia-soberania-tecnologica-lucia-kubusch'] },
      { t: 'Una IA que entiende peor el español', c: 'Se entrena sobre todo con textos en inglés, y eso afecta a más de 650 millones de personas.', p: ['sesgo-linguistico-digital-gobernanza-ia', 'detectando-sesgos-contextuales-en-modelos-de-lenguaje'] },
    ],
  },
];
const medidas = [
  ['Varias capas de protección', 'Probar antes de lanzar, proteger el modelo y vigilar después.'],
  ['Mejores pruebas', 'Las de ahora no predicen bien lo que pasa en el uso real.'],
  ['Normas obligatorias', 'La mayoría de las medidas de las empresas son voluntarias.'],
  ['Decidir sin certeza', 'Esperar a tener todas las pruebas también es un riesgo.'],
];
const niveles = [
  ['Prohibido', 'Puntuación social, manipulación dañina', 'bg-principal text-black'],
  ['Alto riesgo', 'Selección de personal, crédito, justicia', 'bg-[#ff9a73] text-black'],
  ['Hay que avisar', 'Chatbots y contenido generado con IA', 'bg-[#ffc79f] text-black'],
  ['Sin obligaciones nuevas', 'Filtros de correo no deseado', 'bg-[#d6efa0] text-black'],
];
const preguntas = ['¿Qué es una IA segura?', '¿Qué riesgos tiene utilizar la IA en el día a día?', '¿Cuáles son los peligros de la IA para la humanidad?', '¿Qué beneficios y riesgos tiene la IA?', '¿Cuál es el riesgo más grave de la IA?', '¿Cómo puedo aprender más sobre los riesgos de la IA en español?'];
const voces = ['monitorear-riesgos-ia-evidencia-publica-guillem-bas', 'gobernanza-determinista-modelos-probabilisticos-andres-lage', 'mythos-fable-gpt-5-6-control-estatal-ia-frontera', 'participar-politicas-publicas-ia-frontera-luis-urtubey', 'cuello-de-botella-seguridad-ia-jose-gelves', 'como-tratar-ia-si-no-sabemos-si-es-consciente-juan-cadile', 'como-hacer-carrera-en-ai-safety', 'carrera-ia-safety-buenos-aires', 'encontrar-crear-oportunidades-seguridad-ia-tobias-martin', 'seguridad-ia-empieza-con-las-personas-ana-castillo', 'ai-safety-latam'];

const seccion = 'mx-auto max-w-[1100px] px-6 md:px-8 mt-20 md:mt-28';
const h2 = '!text-seccion !leading-tight !mt-0 !mb-3 text-balance';
const boton = 'inline-flex items-center gap-2 rounded-2xl bg-principal px-6 py-3 font-sans text-[1.1875rem] font-bold text-white no-underline hover:opacity-90';
const oscuro = 'dark:bg-white/5 dark:border dark:border-white/15';
const plegado = '[&_p]:!text-base [&_p]:!mb-3 [&_a]:font-bold [&_a]:text-principal-texto [&_a]:underline [&_a]:underline-offset-4';

const Resumen: React.FC<{ children: React.ReactNode; grande?: boolean }> = ({ children, grande = false }) => (
  <summary className={`flex cursor-pointer list-none items-center gap-1 font-sans font-bold [&::-webkit-details-marker]:hidden ${grande ? 'justify-between gap-4 text-lg md:text-xl' : 'text-base text-principal-texto'}`}>
    {children}
    <ChevronDown size={grande ? 24 : 18} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" />
  </summary>
);

const Riesgos: React.FC<Props> = ({ textos, ponentes }) => {
  const t = translations.es;
  const [alta, setAlta] = useState(false);
  return (
    <>
      <Navbar lang="es" />
      <main className="min-h-screen bg-secundarios-light dark:bg-secundarios-dark text-secundarios-dark dark:text-secundarios-light pt-32 md:pt-40 pb-20 md:pb-28">
        <header className="mx-auto max-w-[1100px] px-6 md:px-8 grid lg:grid-cols-[6fr_5fr] gap-8 lg:gap-12 items-center">
          <div>
            <h1 className="como-h2 !mb-5">Riesgos de la IA</h1>
            <p className="bajada !mb-6">Algunos riesgos de la IA ya causan daños y otros todavía no se han producido; aquí te explicamos, uno por uno, qué se sabe de ellos.</p>
            <a href="#uso-indebido" className={boton}>Ver los riesgos <ArrowRight size={20} aria-hidden="true" /></a>
          </div>
          <img src={foto.src} width={foto.width} height={foto.height} alt="Charla de iaS sobre los riesgos de la IA, con el público delante" fetchPriority="high" className="w-full aspect-[3/2] rounded-[28px] object-cover" />
        </header>

        <section className={seccion} aria-label="Los tres tipos de riesgo">
          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            {tipos.map(({ id, titulo, Icono, tono, frase, estado }) => (
              <a key={id} href={`#${id}`} className={`group flex flex-col rounded-[28px] p-7 no-underline text-inherit ${tono} ${oscuro}`}>
                <Icono size={52} strokeWidth={1.6} aria-hidden="true" className="mb-8 text-principal" />
                <span className="font-sans text-tarjeta font-bold leading-tight">{titulo}</span>
                <span className="mt-2 mb-6 font-serif text-xl leading-snug">{frase}</span>
                <span className="mt-auto font-sans text-base font-bold text-principal-texto">{estado}</span>
              </a>
            ))}
          </div>
        </section>

        <section className={seccion}>
          <div className={`grid md:grid-cols-[auto_1fr] items-center gap-4 md:gap-12 rounded-[28px] p-8 md:p-12 suave-naranja ${oscuro}`}>
            <p className="!mb-0 !font-sans !text-7xl md:!text-9xl !leading-none font-extrabold text-principal">77 %</p>
            <div>
              <p className="!mb-2 !font-sans !text-subtitulo !leading-snug font-bold text-balance">de los fallos de seguridad de un software real los encontró un agente de IA en una competición.</p>
              <p className="!mb-0 !text-base">Informe Internacional sobre la Seguridad de la IA, 2026.</p>
            </div>
          </div>
        </section>

        {tipos.map(({ id, titulo, frase, tono, riesgos }) => (
          <section key={id} id={id} className={`${seccion} scroll-mt-navbar`}>
            <h2 className={h2}>{titulo}</h2>
            <p className="!mb-8">{frase}</p>
            <div className={`grid gap-5 md:gap-6 ${riesgos.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {riesgos.map((r) => (
                <article key={r.t} className={`flex flex-col rounded-[28px] p-6 md:p-7 ${tono} ${oscuro}`}>
                  <h3 className="!text-tarjeta !font-bold !leading-tight !mt-0 !mb-3 text-balance">{r.t}</h3>
                  <p className="!mb-5">{r.c}</p>
                  {textos[r.t] && (
                    <details className="group mb-5">
                      <Resumen>Leer más</Resumen>
                      <div className={`pt-3 ${plegado}`} dangerouslySetInnerHTML={{ __html: textos[r.t] }} />
                    </details>
                  )}
                  {'p' in r && r.p && (
                    <ul className="mt-auto grid gap-3 list-none !p-0 !m-0">
                      {r.p.map((c) => ponentes[c] && (
                        <li key={c} className="!m-0">
                          <a href={ponentes[c].href} className="group flex items-center gap-3 no-underline text-inherit">
                            <img src={ponentes[c].imagen} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 shrink-0 rounded-full object-cover" />
                            <span className="font-sans text-base leading-snug"><strong>{ponentes[c].nombre}</strong><br /><span className="text-principal-texto underline underline-offset-4 group-hover:no-underline">Ver su charla</span></span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className={seccion}>
          <h2 className={h2}>Qué se puede hacer</h2>
          <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 list-none !p-0">
            {medidas.map(([titulo, texto], i) => (
              <li key={titulo} className={`!m-0 rounded-[28px] p-6 suave-gris ${oscuro}`}>
                <span className="block font-sans text-5xl font-extrabold text-principal" aria-hidden="true">{i + 1}</span>
                <span className="mt-4 mb-2 block font-sans text-xl font-bold leading-tight">{titulo}</span>
                <span className="font-serif text-lg leading-snug">{texto}</span>
              </li>
            ))}
          </ol>
          <p className="!mt-6 !mb-0">iaS pide frenar la IA más avanzada hasta que se demuestre que es segura. <a href="/pausar-la-ia" className="font-bold text-principal-texto underline underline-offset-4">Por qué</a></p>
        </section>

        <section className={seccion}>
          <h2 className={h2}>Qué dice la ley europea</h2>
          <p className="!mb-8">Cuanto más riesgo, más obligaciones.</p>
          <ul className="grid gap-2 list-none !p-0 !m-0">
            {niveles.map(([nivel, ejemplo, color], i) => (
              <li key={nivel} className={`!m-0 rounded-2xl px-6 py-4 font-sans md:flex md:items-baseline md:justify-between md:gap-6 ${color} ${['md:w-[55%]', 'md:w-[70%]', 'md:w-[85%]', 'md:w-full'][i]}`}>
                <strong className="block text-xl">{nivel}</strong>
                <span className="text-base">{ejemplo}</span>
              </li>
            ))}
          </ul>
          <a href="/niveles-de-riesgo-ia" className="mt-6 inline-flex items-center gap-1 font-sans text-lg font-bold text-principal-texto underline underline-offset-4">Ejemplos, plazos y multas <ArrowRight size={18} aria-hidden="true" /></a>
        </section>

        <section className={seccion}>
          <h2 className={h2}>Escúchalo de quien trabaja en ello</h2>
          <p className="!mb-8">Charlas de nuestro seminario, en español y gratis.</p>
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6 list-none !p-0 !m-0">
            {voces.map((c) => ponentes[c] && (
              <li key={c} className="!m-0">
                <a href={ponentes[c].href} className="group block no-underline text-inherit">
                  <img src={ponentes[c].imagen} alt="" width={320} height={320} loading="lazy" className="aspect-square w-full rounded-[24px] object-cover" />
                  <span className="mt-3 block font-sans text-lg font-bold leading-tight">{ponentes[c].nombre}</span>
                  <span className="mt-1 block font-sans text-base leading-snug text-principal-texto group-hover:underline">{ponentes[c].titulo}</span>
                </a>
              </li>
            ))}
            <li className="!m-0">
              <a href="/seminario-bluedot-impact" className={`flex h-full min-h-48 flex-col justify-between rounded-[24px] p-5 no-underline text-inherit suave-morado ${oscuro}`}>
                <span className="font-sans text-tarjeta font-bold leading-tight">Ven a la próxima charla</span>
                <ArrowRight size={32} aria-hidden="true" className="text-principal" />
              </a>
            </li>
          </ul>
        </section>

        <section className={seccion}>
          <h2 className={`${h2} !mb-8`}>Preguntas frecuentes</h2>
          <div className="space-y-3">
            {preguntas.map((p) => (
              <details key={p} className={`group rounded-[24px] p-6 suave-gris ${oscuro}`}>
                <Resumen grande><h3 className="!m-0 !text-tarjeta !font-bold !leading-snug">{p}</h3></Resumen>
                <div className={`pt-4 ${plegado}`} dangerouslySetInnerHTML={{ __html: textos[p] ?? '' }} />
              </details>
            ))}
          </div>
        </section>

        <section className={seccion}>
          <div className={`rounded-[28px] p-8 md:p-14 text-center suave-naranja ${oscuro}`}>
            <h2 className={h2}>¿Quieres hacer algo con esto?</h2>
            <p className="!mb-8">Curso gratuito, en línea y en español.</p>
            <a href="/curso-estrategia-agi" className={boton}>Ver el curso <ArrowRight size={20} aria-hidden="true" /></a>
            <p className="!mt-6 !mb-0 !font-sans !text-base"><a href="/red" className="font-bold text-principal-texto underline underline-offset-4">Conoce a gente de tu país</a></p>
          </div>
          <p className="!mt-8 !mb-0 !font-sans !text-sm">
            Fuentes: <a href="https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">International AI Safety Report 2026</a> (en inglés) y <a href="https://digital-strategy.ec.europa.eu/es/policies/regulatory-framework-ai" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Reglamento de IA, Comisión Europea</a>.
          </p>
        </section>
      </main>
      <JoinModal
        isOpen={alta}
        onClose={() => setAlta(false)}
        lang="es"
        title={t.subscribe.title}
        subtitle={t.subscribe.subtitle}
        action="https://script.google.com/macros/s/AKfycbwYyiRXPZdeFNO1ybtrnd5xa9ndfNvIfXr-e7rF0HsfKcz4eWckOsswSD9yoEO_87w63g/exec"
        subject="Nuevo suscriptor desde Riesgos de la IA"
        successMessage="Te hemos registrado correctamente."
      />
      <Footer lang="es" onSubscribeClick={() => setAlta(true)} />
    </>
  );
};

export default Riesgos;
