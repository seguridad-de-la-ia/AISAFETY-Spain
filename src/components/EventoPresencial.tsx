import React, { useEffect, useId, useState } from 'react';
import foto from '@assets/madrid/aviso-evento-presencial.webp';

// Aviso del encuentro presencial del 21 de enero de 2027: se deja el correo y la invitación se manda a mano.
// Se apaga solo en `hasta`. Cuando el evento tenga página en Luma, quitar este bloque: ya saldrá en la lista de eventos.
export const hastaEventoPresencial = Date.parse('2027-01-21T12:00:00+01:00');

// La misma hoja que el resto de altas; `name` lleva el evento para distinguir estas filas de las demás
const HOJA_ALTAS = 'https://script.google.com/macros/s/AKfycbwYyiRXPZdeFNO1ybtrnd5xa9ndfNvIfXr-e7rF0HsfKcz4eWckOsswSD9yoEO_87w63g/exec';
const ETIQUETA = 'Evento presencial 21-1-2027';

// Ciudad (y local, si se quiere) del encuentro; vacío = no se muestra
const LUGAR = { es: '', en: '' };

const textos = {
  es: {
    titulo: 'Jueves 21 de enero', tipo: 'Evento presencial',
    alt: 'Osmani Redondo y parte del público en un encuentro anterior',
    texto: 'Te mandamos la invitación por correo.',
    campo: 'Tu correo', boton: 'Quiero ir', enviando: 'Enviando…',
    listo: '¡Hecho! Te mandaremos la invitación a',
    error: 'No se ha podido enviar. Inténtalo otra vez o escríbenos a hola@aisafety.es.',
    privacidad: 'Privacidad', ruta: '/privacidad',
  },
  en: {
    titulo: 'Thursday 21 January', tipo: 'In-person event',
    alt: 'Osmani Redondo and part of the audience at a previous meetup',
    texto: 'We will email you the invitation.',
    campo: 'Your email', boton: 'Count me in', enviando: 'Sending…',
    listo: 'Done! We will send your invitation to',
    error: 'It could not be sent. Please try again or write to hola@aisafety.es.',
    privacidad: 'Privacy', ruta: '/en/privacidad',
  },
} as const;

const EventoPresencial: React.FC<{ lang: 'es' | 'en'; generado?: number; className?: string }> = ({ lang, generado = 0, className = '' }) => {
  const t = textos[lang];
  const id = useId();
  const [ahora, setAhora] = useState(generado);
  const [estado, setEstado] = useState<'inicio' | 'enviando' | 'listo' | 'error'>('inicio');
  const [correo, setCorreo] = useState('');
  useEffect(() => { setAhora(Date.now()); }, []);
  if (ahora >= hastaEventoPresencial) return null;

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEstado('enviando');
    try {
      const r = await fetch(HOJA_ALTAS, {
        method: 'POST',
        body: new URLSearchParams({ name: ETIQUETA, email: correo, linkedin: '', _subject: ETIQUETA, evento_detalles: `${ETIQUETA} (${lang})` }),
      });
      const { result } = await r.json();
      setEstado(result === 'success' ? 'listo' : 'error');
    } catch {
      setEstado('error');
    }
  };

  return (
    <section
      aria-labelledby={`${id}-titulo`}
      className={`suave-naranja dark:bg-white/10 mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border-2 border-principal text-left font-sans text-secundarios-dark dark:text-secundarios-light ${className}`}
    >
      <div className="grid grid-cols-[7rem_1fr] md:grid-cols-[13rem_1fr] lg:grid-cols-[12rem_1fr_auto] items-center">
        <img src={foto.src} width={foto.width} height={foto.height} alt={t.alt} className="w-full h-full min-h-24 max-lg:md:row-span-2 object-cover object-[72%_50%] md:object-center" />
          <div className="min-w-0 px-3 py-2.5 md:px-4">
            <div id={`${id}-titulo`} className="text-[1.25rem] leading-tight font-extrabold">{t.titulo}</div>
            <div className="text-base leading-snug font-bold text-principal-texto">
              {t.tipo}{LUGAR[lang] && (lang === 'es' ? ` en ${LUGAR.es}` : ` in ${LUGAR.en}`)}
            </div>
            <div role="status" className="mt-0.5 text-sm leading-snug break-words">
              {estado === 'listo'
                ? <strong>{t.listo} {correo}.</strong>
                : <>{t.texto} <a href={t.ruta} className="font-semibold underline underline-offset-2">{t.privacidad}</a></>}
            </div>
          </div>
        {estado !== 'listo' && (
          <form onSubmit={enviar} className="flex gap-2 p-3 max-md:col-span-2 md:px-4 max-lg:md:pt-0 lg:w-[23rem]">
            <label htmlFor={`${id}-correo`} className="sr-only">{t.campo}</label>
            <input
              id={`${id}-correo`} type="email" name="email" required autoComplete="email" placeholder={t.campo}
              value={correo} onChange={(e) => setCorreo(e.target.value)}
              className="min-w-0 flex-1 px-3 py-2 rounded-xl bg-white dark:bg-secundarios-dark border-2 border-[#5f6673] dark:border-[#b4b9c2] text-black dark:text-white placeholder:text-[#5f6673] dark:placeholder:text-[#b4b9c2] text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-principal focus-visible:ring-offset-2"
            />
            <button type="submit" disabled={estado === 'enviando'} className="shrink-0 px-4 py-2 rounded-xl bg-principal text-white font-bold text-[1.1875rem] cursor-pointer hover:bg-principal/90 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2">
              {estado === 'enviando' ? t.enviando : t.boton}
            </button>
          </form>
        )}
      </div>
      {estado === 'error' && <div role="alert" className="px-4 pb-3 text-sm font-bold text-principal-texto">{t.error}</div>}
    </section>
  );
};

export default EventoPresencial;
