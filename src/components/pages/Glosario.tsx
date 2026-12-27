// Página «Glosario inglés-español»: las equivalencias que usa iaS para traducir (src/data/glosario.json, [inglés, español]).
// Son traducciones, no definiciones. Todas las filas van en el HTML; el buscador solo las filtra.
import React, { useMemo, useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import JoinModal from '@components/JoinModal';
import { translations } from '@locales/translations';

interface Props { terminos: string[][]; titulo: string; entradilla: string }

const normal = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const inicial = (t: string) => normal(t).replace(/[^a-z0-9]/g, '').charAt(0).toUpperCase();
const tonos = ['suave-naranja', 'suave-morado', 'suave-verde', 'suave-gris'];
const enlace = 'font-bold text-principal-texto underline underline-offset-4';

const Glosario: React.FC<Props> = ({ terminos, titulo, entradilla }) => {
  const t = translations.es;
  const [alta, setAlta] = useState(false);
  const [busca, setBusca] = useState('');
  const grupos = useMemo(() => {
    const q = normal(busca.trim());
    const m = new Map<string, string[][]>();
    for (const par of terminos) {
      if (q && !par.some((x) => normal(x).includes(q))) continue;
      const letra = inicial(par[0]);
      m.set(letra, [...(m.get(letra) ?? []), par]);
    }
    return [...m];
  }, [busca, terminos]);
  const total = grupos.reduce((n, [, g]) => n + g.length, 0);

  return (
    <>
      <Navbar lang="es" />
      <main className="min-h-screen bg-secundarios-light pt-32 pb-20 transition-colors duration-300 dark:bg-secundarios-dark md:pt-40">
        <div className="mx-auto max-w-[1100px] px-6 md:px-8">
          <nav aria-label="breadcrumb" className="mb-6 flex items-center gap-2 font-sans text-sm font-semibold">
            <a href="/#eventos" className="hover:text-principal transition-colors">Aprender</a>
            <ChevronRight size={14} aria-hidden="true" className="shrink-0 opacity-60" />
            <span>Glosario</span>
          </nav>
          <h1 className="!mb-5 !text-pagina !leading-none !font-extrabold text-balance">{titulo}</h1>
          <p className="!mb-4 max-w-3xl !text-subtitulo !leading-relaxed">{entradilla}</p>
          <p className="!mb-8 max-w-3xl !text-parrafo">
            Son traducciones, no definiciones. Para entender los conceptos, ve al <a className={enlace} href="/mapa-conceptual">mapa conceptual</a>; si empiezas de cero, a <a className={enlace} href="/que-es-la-seguridad-de-la-ia">qué es la seguridad de la IA</a>.
          </p>

          <label htmlFor="busca-termino" className="mb-2 block font-sans font-bold">Busca un término en inglés o en español</label>
          <div className="relative max-w-xl">
            <Search size={20} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              id="busca-termino" type="search" value={busca} onChange={(e) => setBusca(e.target.value)} autoComplete="off" placeholder="alignment, alineación…"
              className="w-full rounded-2xl border border-black/50 bg-white py-3 pl-12 pr-4 font-sans text-lg text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal dark:border-white/50 dark:bg-white/5 dark:text-white"
            />
          </div>
          <p role="status" className="!mt-3 !mb-0 font-sans !text-sm">{total === 1 ? '1 término' : `${total} términos`}</p>

          {!busca && (
            <nav aria-label="Letras" className="mt-6 flex flex-wrap gap-1">
              {grupos.map(([l]) => <a key={l} href={`#letra-${l.toLowerCase()}`} className="grid h-10 w-10 place-items-center rounded-xl font-sans font-bold text-principal-texto hover:underline">{l}</a>)}
            </nav>
          )}

          <div className="mt-8 space-y-6">
            {grupos.map(([l, g]) => (
              <section key={l} id={`letra-${l.toLowerCase()}`} aria-labelledby={`t-${l}`} className={`scroll-mt-navbar rounded-[28px] p-6 md:p-8 ${tonos[(l.charCodeAt(0) - 65) % 4]} dark:border dark:border-white/15 dark:bg-white/5`}>
                <h2 id={`t-${l}`} className="!mt-0 !mb-3 !text-seccion !leading-none">{l}</h2>
                <dl className="divide-y divide-black/15 dark:divide-white/15">
                  {g.map(([en, es]) => (
                    <div key={en} className="py-3 md:grid md:grid-cols-2 md:gap-8">
                      <dt lang="en" className="font-sans font-semibold">{en}</dt>
                      <dd className="m-0 text-parrafo leading-snug">{es}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
            {total === 0 && <p className="!text-parrafo">No está en el glosario. Prueba con otra palabra o escríbenos a <a className={enlace} href="mailto:hola@aisafety.es">hola@aisafety.es</a>.</p>}
          </div>
        </div>
      </main>
      <JoinModal
        isOpen={alta} onClose={() => setAlta(false)} lang="es" title={t.subscribe.title} subtitle={t.subscribe.subtitle}
        action="https://script.google.com/macros/s/AKfycbwYyiRXPZdeFNO1ybtrnd5xa9ndfNvIfXr-e7rF0HsfKcz4eWckOsswSD9yoEO_87w63g/exec"
        subject="Nuevo suscriptor desde Glosario" successMessage="Te hemos registrado correctamente."
      />
      <Footer lang="es" onSubscribeClick={() => setAlta(true)} />
    </>
  );
};

export default Glosario;
