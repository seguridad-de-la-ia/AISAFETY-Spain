import React, { useEffect, useId, useState } from 'react';

// Aviso del encuentro presencial del 21 de enero de 2027: se deja el correo y la invitación se manda a mano.
// Se apaga solo en `hasta`. Cuando el evento tenga página en Luma, quitar este bloque: ya saldrá en la lista de eventos.
export const hastaEventoPresencial = Date.parse('2027-01-21T12:00:00+01:00');

// La misma hoja que el resto de altas; `name` lleva el evento para distinguir estas filas de las demás
const HOJA_ALTAS = 'https://script.google.com/macros/s/AKfycbwYyiRXPZdeFNO1ybtrnd5xa9ndfNvIfXr-e7rF0HsfKcz4eWckOsswSD9yoEO_87w63g/exec';
const ETIQUETA = 'Evento presencial 21-1-2027';

const textos = {
  es: {
    mes: 'ene', etiqueta: 'Evento presencial', titulo: 'Nos vemos el jueves 21 de enero',
    texto: 'La invitación llega por correo. Dinos a qué dirección te la mandamos.',
    campo: 'Tu correo electrónico', boton: 'Quiero mi invitación', enviando: 'Enviando…',
    listo: '¡Hecho! Te mandaremos la invitación a',
    error: 'No se ha podido enviar. Inténtalo otra vez o escríbenos a hola@aisafety.es.',
    datos: 'iaS usará tu correo para enviarte la invitación.', privacidad: 'Política de privacidad', ruta: '/privacidad',
  },
  en: {
    mes: 'Jan', etiqueta: 'In-person event', titulo: 'See you on Thursday 21 January',
    texto: 'Invitations go out by email. Tell us where to send yours.',
    campo: 'Your email address', boton: 'Get my invitation', enviando: 'Sending…',
    listo: 'Done! We will send your invitation to',
    error: 'It could not be sent. Please try again or write to hola@aisafety.es.',
    datos: 'iaS will use your email to send you the invitation.', privacidad: 'Privacy policy', ruta: '/en/privacidad',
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
      className={`suave-naranja dark:bg-white/10 mx-auto w-full max-w-4xl rounded-[28px] border-[3px] border-principal p-4 md:p-6 text-left shadow-anthro-card flex gap-4 md:gap-7 md:items-center ${className}`}
    >
      <div aria-hidden="true" className="hidden md:flex shrink-0 flex-col items-center justify-center w-36 h-36 rounded-3xl bg-principal text-white font-sans font-black leading-none">
        <span className="text-[5rem] leading-[0.95] pt-2">21</span>
        <span className="text-[1.75rem]">{t.mes}</span>
      </div>
      <div className="min-w-0 flex-1">
        <span className="block font-sans text-sm md:text-base font-bold text-principal-texto">{t.etiqueta}</span>
        <div id={`${id}-titulo`} className="font-sans text-[clamp(1.5rem,1.1rem+1.7vw,2.25rem)] leading-tight font-black mb-1 text-secundarios-dark dark:text-secundarios-light text-balance">{t.titulo}</div>
        <div role="status">
          {estado === 'listo' && (
            <p className="!mb-0 !font-bold break-words text-secundarios-dark dark:text-secundarios-light">{t.listo} {correo}.</p>
          )}
        </div>
        {estado !== 'listo' && (
          <>
            <p className="!mb-3 !leading-snug text-secundarios-dark dark:text-secundarios-light">{t.texto}</p>
            <form onSubmit={enviar} className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
              <label htmlFor={`${id}-correo`} className="sr-only">{t.campo}</label>
              <input
                id={`${id}-correo`} type="email" name="email" required autoComplete="email" placeholder={t.campo}
                value={correo} onChange={(e) => setCorreo(e.target.value)}
                className="min-w-0 sm:flex-[1_1_14.5rem] px-4 py-3 rounded-2xl bg-white dark:bg-secundarios-dark border-2 border-[#5f6673] dark:border-[#b4b9c2] text-black dark:text-white placeholder:text-[#5f6673] dark:placeholder:text-[#b4b9c2] font-sans text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-principal focus-visible:ring-offset-2"
              />
              <button type="submit" disabled={estado === 'enviando'} className="sm:grow lg:grow-0 px-6 py-3 rounded-2xl bg-principal text-white font-sans font-bold text-[1.1875rem] cursor-pointer hover:bg-principal/90 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2">
                {estado === 'enviando' ? t.enviando : t.boton}
              </button>
            </form>
            {estado === 'error' && <p role="alert" className="!mt-2 !mb-0 !font-bold text-principal-texto">{t.error}</p>}
            <p className="!mt-2 !mb-0 !font-sans !text-sm !leading-snug text-secundarios-dark dark:text-secundarios-light">
              {t.datos} <a href={t.ruta} className="font-semibold underline underline-offset-2">{t.privacidad}</a>
            </p>
          </>
        )}
      </div>
    </section>
  );
};

export default EventoPresencial;
