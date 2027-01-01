import type { Evento } from '@components/ProximosEventos';
import { empezarYaCurso } from '@data/cursoEstrategiaAgi';

// Eventos de iaS que NO están en el calendario de Luma de iaS (por ejemplo, un curso con formulario propio, o un
// evento que coorganizamos y que vive en otro calendario). Se juntan con los de Luma (src/data/eventos.json) en la portada y en /eventos. Si un evento se crea también en Luma, hay que quitarlo de aquí
// para que no salga dos veces.
//
// - `porFechas`: se muestra el intervalo de días, sin hora.
// - `fechaAbierta`: aún no hay día; se muestra este texto y, en el recuadro, el mes y el año de `inicio`.
// - `visibleHasta`: hasta cuándo se anuncia (por defecto, hasta que termina). Para un curso, hasta que empieza.
// - `inscripcionHasta` y `trasCierre`: cerrada la inscripción, la tarjeta lleva a `trasCierre` en vez de «Apúntate»
//   y el botón principal de la portada ya no lo ofrece.
// - `sinDatosEstructurados`: no se publica como `Event` de schema.org (el curso ya tiene su `Course` en su página).
export const eventosPropios: Evento[] = [
  // Encuentro presencial del 21 de enero: aún sin página en Luma. La tarjeta lleva al aviso con el formulario (EventoPresencial.tsx).
  // Cuando se cree en Luma, quitar esto y el aviso
  {
    id: 'presencial-2027-01-21',
    nombre: 'Qué riesgos tiene la IA avanzada y qué puedes hacer tú',
    nombreEn: 'The risks of advanced AI and what you can do about them',
    url: 'https://aisafety.es/eventos#evento-21-enero',
    enLaWeb: { es: '/eventos#evento-21-enero', en: '/en/eventos#evento-21-enero' },
    inicio: '2027-01-21T19:00:00+01:00',
    fin: '2027-01-21T21:30:00+01:00',
    visibleHasta: '2027-01-21T12:00:00+01:00', // = hastaEventoPresencial
    zona: 'Europe/Madrid',
    modalidad: 'presencial',
    ciudad: 'Madrid',
    lugar: 'Celonis',
    direccion: 'Celonis SL, Pl. de Manuel Gómez-Moreno, 2, Tetuán, 28020 Madrid, España',
    imagen: null,
  },
  // Preguntas y respuestas del curso AGI Strategy: lo presentan Osmani y Dani, pero está en el calendario de BlueDot Impact
  {
    id: 'evt-ioU95fxGqRjA9gd',
    nombre: 'Curso de Estrategia ante la IAG · Preguntas y respuestas',
    nombreEn: 'AGI Strategy Course · Q&A',
    url: 'https://luma.com/etu8pslk',
    inicio: '2026-12-02T18:00:00+01:00',
    fin: '2026-12-02T19:00:00+01:00',
    zona: 'Europe/Madrid',
    modalidad: 'en-linea',
    ciudad: null,
    lugar: null,
    direccion: null,
    imagen: 'https://images.lumacdn.com/uploads/o5/0f9990d7-00a5-4b23-a200-c1e58a3aef35.png',
  },
  // Women4AISafety en Madrid: lo coorganiza iaS (Osmani es anfitrión), pero está en el calendario rediaS
  {
    id: 'evt-BcpEAcooXiDOpWJ',
    nombre: 'Seguridad de la IA: cómo entrar en el campo · Primer encuentro Women4AISafety en Madrid',
    nombreEn: 'AI safety: how to get into the field · First Women4AISafety meetup in Madrid',
    url: 'https://luma.com/w4ais-spain',
    inicio: '2026-11-24T19:00:00+01:00',
    fin: '2026-11-24T21:30:00+01:00',
    zona: 'Europe/Madrid',
    modalidad: 'presencial',
    ciudad: 'Madrid',
    lugar: 'Celonis',
    direccion: 'Celonis SL, Pl. de Manuel Gómez-Moreno, 2, Tetuán, 28020 Madrid, España',
    imagen: 'https://images.lumacdn.com/uploads/hx/b9862cdf-1476-41db-919b-b6166cdbfb50.png',
  },
  {
    id: 'curso-estrategia-agi-2027-1',
    nombre: 'Curso de Estrategia ante la IAG',
    nombreEn: 'AGI Strategy Course',
    url: 'https://form.jotform.com/262144003863046',
    inicio: '2027-03-01T00:00:00+01:00',
    fin: null,
    // Aún no hay día de inicio: la tarjeta dice el mes. Al fijar las fechas, quitar `fechaAbierta` y poner `inicio` y `fin`
    fechaAbierta: { es: 'A partir de marzo de 2027', en: 'From March 2027' },
    // Se sigue anunciando hasta que empieza (transmite actividad); desde el cierre de la inscripción la tarjeta lleva a su página
    visibleHasta: '2027-03-01T00:00:00+01:00',
    inscripcionHasta: '2026-12-14T12:00:00Z', // = CIERRE_INSCRIPCION_CURSO (AvisoUltimoDia.tsx)
    trasCierre: {
      url: { es: '/curso-estrategia-agi', en: '/en/curso-estrategia-agi' },
      texto: { es: 'Ver el curso', en: 'See the course' },
    },
    porFechas: true,
    sinDatosEstructurados: true,
    extraEs: empezarYaCurso,
    zona: 'Europe/Madrid',
    modalidad: 'en-linea',
    ciudad: null,
    lugar: null,
    direccion: null,
    imagen: null,
  },
];
