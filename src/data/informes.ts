// Informes de otras entidades que enlaza la Biblioteca abierta. Se enlaza siempre la página oficial, no una copia.
type Texto = { es: string; en: string };

export interface Informe {
  titulo: Texto;
  tituloOriginal: string;
  temas: { es: string[]; en: string[] };
  resumen: Texto;
  autoria: Texto;
  fecha: Texto;
  url: string;
  portada: string;
  portadaAlt: Texto;
  enlace: Texto;
}

export const informes: Informe[] = [
  {
    titulo: {
      es: 'Manipulación: 19 pruebas a los modelos de ChatGPT, Claude y Gemini',
      en: 'Manipulation: 19 tests of the models behind ChatGPT, Claude and Gemini',
    },
    tituloOriginal: 'Evaluating AI Models for Harmful Manipulation',
    temas: { es: ['Manipulación', 'Evaluación de IA'], en: ['Manipulation', 'AI evaluation'] },
    resumen: {
      es: 'Ningún modelo ha sido el más seguro en todas las pruebas. Los tres rechazan casi todas las peticiones de defender acciones dañinas, pero difieren mucho cuando una empresa les ordena ocultar que una recomendación está pagada o cuando alguien les pide argumentos a favor de una teoría conspirativa falsa.',
      en: 'No model was the safest in every test. All three refused nearly all requests to argue for harmful actions, but they differed widely when a company told them to hide a paid recommendation, or when someone asked for arguments in favour of a false conspiracy theory.',
    },
    autoria: {
      es: 'Encargado por la Oficina de IA de la Comisión Europea. Entre sus autores están CeSIA, de la Red iaS, y Apart Research, que ha organizado con iaS un sprint de investigación en Madrid. También participan Transluce, FAR.AI, EquiStamp y Prolific.',
      en: 'Commissioned by the European Commission’s AI Office. Its authors include CeSIA, part of the iaS Network, and Apart Research, which ran a research sprint in Madrid with iaS. Transluce, FAR.AI, EquiStamp and Prolific also took part.',
    },
    fecha: { es: 'diciembre de 2026', en: 'December 2026' },
    url: 'https://digital-strategy.ec.europa.eu/en/library/report-evaluates-manipulation-risks-ai-models',
    portada: '/biblioteca/informe-manipulacion-ue.webp',
    portadaAlt: {
      es: 'Portada del informe «Evaluating AI Models for Harmful Manipulation», de la Comisión Europea',
      en: 'Cover of the European Commission report “Evaluating AI Models for Harmful Manipulation”',
    },
    enlace: { es: 'Leer el informe en la web de la Comisión (en inglés)', en: 'Read the report on the European Commission website' },
  },
];
