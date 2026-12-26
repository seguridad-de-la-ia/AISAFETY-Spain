import type { Charla } from '../data/charlas';

// Datos estructurados (schema.org) para que Google muestre la ruta de la página y los vídeos de las charlas.
const WEB = 'https://aisafety.es';

// Ruta de la página en los resultados: [['Seminario', '/seminario-bluedot-impact'], ['Título', '/…']]
export const migasJsonLd = (lang: 'es' | 'en', pasos: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [[lang === 'es' ? 'Inicio' : 'Home', lang === 'es' ? '/' : '/en'] as [string, string], ...pasos]
    .map(([name, ruta], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${WEB}${ruta}` })),
});

// Fecha de publicación y duración de cada vídeo, tal como figuran en YouTube (comprobado el 26-12-2026).
// Al añadir `videoYoutube` a una charla, añade aquí su vídeo; sin estos datos no se anuncia a Google.
const videos: Record<string, { subido: string; segundos: number }> = {
  QgO8qcoPIvc: { subido: '2026-07-02T14:44:50-07:00', segundos: 1103 },
  KHuADKlcXso: { subido: '2026-07-23T14:25:44-07:00', segundos: 2381 },
  Ix1CyobqDxk: { subido: '2026-09-01T08:43:45-07:00', segundos: 2976 },
  z3VUyHcMzMQ: { subido: '2026-09-13T11:52:39-07:00', segundos: 1157 },
  J9xTbEmGFd0: { subido: '2026-10-13T01:48:30-07:00', segundos: 2406 },
  Rp4nRPE_rHw: { subido: '2026-10-25T16:43:03-07:00', segundos: 2042 },
  rqEzsLkqW5w: { subido: '2026-10-26T02:25:19-07:00', segundos: 1056 },
  DDtcDXw4cOo: { subido: '2026-12-11T12:14:51-08:00', segundos: 633 },
  '1uNTRJM2jIk': { subido: '2026-11-18T14:00:49-08:00', segundos: 2382 },
  SbqMMCKlFzU: { subido: '2026-11-24T05:36:20-08:00', segundos: 2819 },
};

export const videoJsonLd = (charla: Charla, lang: 'es' | 'en') => {
  const id = charla.videoYoutube?.match(/(?:youtu\.be\/|v=)([\w-]{11})/)?.[1];
  const video = id ? videos[id] : undefined;
  if (!id || !video) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: lang === 'es' ? charla.tituloEs : charla.tituloEn,
    description: lang === 'es' ? charla.descripcionCortaEs : charla.descripcionCortaEn,
    thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    uploadDate: video.subido,
    duration: `PT${Math.floor(video.segundos / 60)}M${video.segundos % 60}S`,
    embedUrl: `https://www.youtube.com/embed/${id}`,
    inLanguage: 'es',
    publisher: { '@type': 'Organization', name: 'iaS', url: WEB },
  };
};
