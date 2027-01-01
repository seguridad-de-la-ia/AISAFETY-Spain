import React, { useEffect, useId, useRef, useState } from 'react';
import foto from '@assets/madrid/aviso-evento-presencial.webp';
import fotoMovil from '@assets/madrid/aviso-evento-movil.webp';
import logoMetro from '@assets/logo-metro-madrid.svg?url';

// Aviso del encuentro presencial del 21 de enero de 2027: se deja el correo y la invitación se manda a mano.
// Se apaga solo en `hasta`. Cuando el evento tenga página en Luma, quitar este bloque: ya saldrá en la lista de eventos.
export const hastaEventoPresencial = Date.parse('2027-01-21T12:00:00+01:00');

// La misma hoja que el resto de altas; `name` lleva el evento para distinguir estas filas de las demás
const HOJA_ALTAS = 'https://script.google.com/macros/s/AKfycbwYyiRXPZdeFNO1ybtrnd5xa9ndfNvIfXr-e7rF0HsfKcz4eWckOsswSD9yoEO_87w63g/exec';
const ETIQUETA = 'Evento presencial 21-1-2027';
// Alta en iaS de quien acaba de apuntarse. La automatización de Airtable distingue las dos etiquetas: no cambiar una sin la otra
const ETIQUETA_ALTA = 'Alta desde el evento 21-1-2027';

// El script responde { result: 'success' }; cualquier otra cosa es un fallo y hay que decirlo
const enviarAHoja = async (etiqueta: string, email: string, lang: string) => {
  try {
    const r = await fetch(HOJA_ALTAS, {
      method: 'POST',
      body: new URLSearchParams({ name: etiqueta, email, linkedin: '', _subject: etiqueta, evento_detalles: `${etiqueta} (${lang})` }),
    });
    return (await r.json()).result === 'success';
  } catch {
    return false;
  }
};

// Solo lo imprescindible: qué es, cuándo y dónde. La hora es aproximada hasta que salga la invitación
const textos = {
  es: {
    aviso: 'Encuentro presencial en Madrid', titulo: 'Qué riesgos tiene la IA avanzada y qué puedes hacer tú',
    fecha: 'Jueves 21 de enero', lugar: 'En Celonis', hora: 'hacia las 19:00',
    alt: 'Osmani Redondo y parte del público en un encuentro anterior',
    etiqueta: '¿Te vienes?', campo: 'Tu correo', boton: 'Quiero ir', enviando: 'Enviando…',
    listo: '¡Hecho! Te enviaremos la invitación a',
    error: 'No se ha podido enviar. Inténtalo otra vez o escríbenos a hola@aisafety.es.',
    pregunta: '¿Quieres también formar parte de iaS? Te escribiremos con eventos, cursos y formas de colaborar.',
    botonAlta: 'Sí, quiero formar parte', listoAlta: '¡Gracias por sumarte! Ya formas parte de iaS.',
    uso: 'Te enviaremos la invitación.', privacidad: 'Privacidad', ruta: '/privacidad',
  },
  en: {
    aviso: 'In-person meetup in Madrid', titulo: 'The risks of advanced AI and what you can do about them',
    fecha: 'Thursday 21 January', lugar: 'At Celonis', hora: 'around 19:00',
    alt: 'Osmani Redondo and part of the audience at a previous meetup',
    etiqueta: 'Are you coming?', campo: 'Your email', boton: 'Count me in', enviando: 'Sending…',
    listo: 'Done! We will send your invitation to',
    error: 'It could not be sent. Please try again or write to hola@aisafety.es.',
    pregunta: 'Would you also like to join iaS? We will write to you about events, courses and ways to get involved.',
    botonAlta: 'Yes, I want to join', listoAlta: 'Thanks for joining! You are now part of iaS.',
    uso: 'We will email you the invitation.', privacidad: 'Privacy', ruta: '/en/privacidad',
  },
} as const;

const EventoPresencial: React.FC<{ lang: 'es' | 'en'; generado?: number; sinFotoEnMovil?: boolean; className?: string }> = ({ lang, generado = 0, sinFotoEnMovil = false, className = '' }) => {
  const t = textos[lang];
  const id = useId();
  const [ahora, setAhora] = useState(generado);
  const [estado, setEstado] = useState<'inicio' | 'enviando' | 'listo' | 'error'>('inicio');
  const [alta, setAlta] = useState<'inicio' | 'enviando' | 'listo' | 'error'>('inicio');
  const [correo, setCorreo] = useState('');
  // Al cambiar el formulario por la respuesta, el foco se perdería: pasa al mensaje
  const mensaje = useRef<HTMLDivElement>(null);
  useEffect(() => { if (estado === 'listo') mensaje.current?.focus(); }, [estado, alta === 'listo']);
  useEffect(() => { setAhora(Date.now()); }, []);
  if (ahora >= hastaEventoPresencial) return null;

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEstado('enviando');
    setEstado((await enviarAHoja(ETIQUETA, correo, lang)) ? 'listo' : 'error');
  };

  // Segundo paso, opcional y después de apuntarse: quien solo quiere ir ya ha terminado
  const sumarse = async () => {
    setAlta('enviando');
    setAlta((await enviarAHoja(ETIQUETA_ALTA, correo, lang)) ? 'listo' : 'error');
  };

  // En el móvil, la foto va arriba y a lo ancho: en una columna estrecha se cortaba la cara. Es la de la sala llena;
  // en /eventos no se pone porque ya sale justo debajo. Desde 768 px, la foto de cerca, a la derecha.
  // Fondo blanco y un solo bloque naranja, el botón.
  return (
    <section
      id="evento-21-enero"
      aria-labelledby={`${id}-titulo`}
      className={`scroll-mt-28 relative mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-secundarios-dark/15 dark:border-secundarios-light/20 bg-white dark:bg-white/10 shadow-anthro-card text-left font-sans text-secundarios-dark dark:text-secundarios-light ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-[1fr_14rem] lg:grid-cols-[1fr_20.5rem_13rem] items-center">
        <div className="min-w-0 px-3.5 py-3 md:p-4 max-lg:md:pb-0 md:pl-6 lg:pr-0">
          <div className="text-sm leading-snug font-bold text-principal-texto">{t.aviso}</div>
          <div id={`${id}-titulo`} className="text-[1.25rem] md:text-[1.375rem] leading-tight font-extrabold text-balance">{t.titulo}</div>
          <div className="mt-2 text-base leading-snug"><strong>{t.fecha}</strong>, <span className="whitespace-nowrap">{t.hora}</span></div>
          <div className="text-base leading-snug flex flex-wrap items-center gap-x-3">
            <span>{t.lugar}</span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><img src={logoMetro} width={37} height={22} alt="Metro" className="h-[22px] w-auto" />Nuevos Ministerios</span>
          </div>
        </div>
        <picture className="contents">
          {!sinFotoEnMovil && <source className="hidden" media="(max-width: 767.98px)" srcSet={fotoMovil.src} width={fotoMovil.width} height={fotoMovil.height} />}
          <img loading={sinFotoEnMovil ? 'lazy' : undefined} src={foto.src} width={foto.width} height={foto.height} alt={t.alt} className={`${sinFotoEnMovil ? 'max-md:hidden' : 'max-md:order-first'} self-stretch w-full h-40 md:h-full md:row-span-2 lg:row-span-1 lg:order-last object-cover object-[50%_60%] md:object-[52%_10%]`} />
        </picture>
        <div role="status" className="min-w-0 px-3.5 py-3 md:p-4 max-md:border-t border-secundarios-dark/10 dark:border-secundarios-light/15 md:pl-6 lg:px-6">
          {estado === 'listo' ? (
            <div ref={mensaje} tabIndex={-1} className="text-base leading-snug focus:outline-none">
              <strong className="block [overflow-wrap:anywhere]">{t.listo} {correo}.</strong>
              {alta === 'listo' ? (
                <div className="mt-2">{t.listoAlta}</div>
              ) : (
                <>
                  <div className="mt-2 text-pretty">{t.pregunta}</div>
                  <button type="button" onClick={sumarse} disabled={alta === 'enviando'} className="mt-2 px-4 py-2 rounded-xl border-2 border-principal text-principal-texto font-bold text-base cursor-pointer hover:bg-principal/10 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-principal focus-visible:ring-offset-2">
                    {alta === 'enviando' ? t.enviando : t.botonAlta}
                  </button>
                  {alta === 'error' && <div role="alert" className="mt-1.5 text-sm font-bold text-principal-texto">{t.error}</div>}
                </>
              )}
            </div>
          ) : (
            <form onSubmit={enviar}>
              <label htmlFor={`${id}-correo`} className="max-md:sr-only block mb-1.5 text-[1.1875rem] leading-snug font-bold">{t.etiqueta}</label>
              <div className="flex gap-2">
                <input
                  id={`${id}-correo`} type="email" name="email" required autoComplete="email" placeholder={t.campo}
                  value={correo} onChange={(e) => setCorreo(e.target.value)}
                  className="min-w-0 flex-1 px-3 py-2 rounded-xl bg-white dark:bg-secundarios-dark border border-[#5f6673] dark:border-[#b4b9c2] text-black dark:text-white placeholder:text-[#5f6673] dark:placeholder:text-[#b4b9c2] text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-principal focus-visible:ring-offset-2"
                />
                <button type="submit" disabled={estado === 'enviando'} className="shrink-0 px-4 py-2 rounded-xl bg-principal text-white font-bold text-[1.1875rem] cursor-pointer hover:bg-principal/90 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2">
                  {estado === 'enviando' ? t.enviando : t.boton}
                </button>
              </div>
              {estado === 'error'
                ? <div role="alert" className="mt-1.5 text-sm leading-snug font-bold text-principal-texto">{t.error}</div>
                : <div className="mt-1.5 text-sm leading-snug">{t.uso} <a href={t.ruta} className="inline-block py-0.5 underline underline-offset-2">{t.privacidad}</a></div>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default EventoPresencial;
