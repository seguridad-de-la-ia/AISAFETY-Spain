import React, { useEffect, useId, useState } from 'react';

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
    mes: 'ene', titulo: 'Evento presencial', fecha: 'jueves 21 de enero',
    texto: 'Te mandamos la invitación por correo.',
    campo: 'Tu correo', boton: 'Quiero ir', enviando: 'Enviando…',
    listo: '¡Hecho! Te mandaremos la invitación a',
    error: 'No se ha podido enviar. Inténtalo otra vez o escríbenos a hola@aisafety.es.',
    privacidad: 'Privacidad', ruta: '/privacidad',
  },
  en: {
    mes: 'Jan', titulo: 'In-person event', fecha: 'Thursday 21 January',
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
      className={`suave-naranja dark:bg-white/10 mx-auto w-full max-w-3xl rounded-2xl border-2 border-principal px-3 py-2.5 text-left font-sans text-secundarios-dark dark:text-secundarios-light ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-center gap-2.5 md:gap-4">
        <div className="flex flex-1 min-w-0 items-center gap-3">
          <div aria-hidden="true" className="shrink-0 flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-principal text-white font-black leading-none">
            <span className="text-[1.75rem] leading-none pt-0.5">21</span>
            <span className="text-[1.1875rem] leading-none">{t.mes}</span>
          </div>
          <div className="min-w-0">
            <div id={`${id}-titulo`} className="text-[1.1875rem] leading-tight font-bold">
              {t.titulo}{LUGAR[lang] && (lang === 'es' ? ` en ${LUGAR.es}` : ` in ${LUGAR.en}`)}<span className="sr-only">, {t.fecha}</span>
            </div>
            <div role="status" className="mt-0.5 text-sm leading-snug break-words">
              {estado === 'listo'
                ? <strong>{t.listo} {correo}.</strong>
                : <>{t.texto} <a href={t.ruta} className="font-semibold underline underline-offset-2">{t.privacidad}</a></>}
            </div>
          </div>
        </div>
        {estado !== 'listo' && (
          <form onSubmit={enviar} className="flex gap-2 md:w-[21.5rem] shrink-0">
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
      {estado === 'error' && <div role="alert" className="mt-2 text-sm font-bold text-principal-texto">{t.error}</div>}
    </section>
  );
};

export default EventoPresencial;
