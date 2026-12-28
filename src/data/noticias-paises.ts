// Noticias del mapa de la página «Red» (solo en español). Se eligen y se redactan a mano: el scraper «ultima-hora-ias»
// avisa de lo que se publica, pero aquí solo entra lo que se ha leído y contrastado en la fuente.
// Para añadir una: un objeto más en «noticias» y cambiar «revisado». «pais» es el código del mapa (mapa-hispanohablante.json).
export const revisado = '2026-12-25';

export const paises: Record<string, string> = {
  ARG: 'Argentina', BOL: 'Bolivia', CHL: 'Chile', COL: 'Colombia', CRI: 'Costa Rica', CUB: 'Cuba', ECU: 'Ecuador',
  SLV: 'El Salvador', ESP: 'España', GTM: 'Guatemala', GNQ: 'Guinea Ecuatorial', HND: 'Honduras', MEX: 'México',
  NIC: 'Nicaragua', PAN: 'Panamá', PRY: 'Paraguay', PER: 'Perú', PRI: 'Puerto Rico', DOM: 'República Dominicana',
  URY: 'Uruguay', VEN: 'Venezuela',
};

export interface NoticiaPais {
  pais: string;
  fecha: string; // AAAA-MM-DD, fecha del hecho
  titular: string;
  texto: string;
  fuente: { nombre: string; url: string };
}

export const noticias: NoticiaPais[] = [
  {
    pais: 'CHL', fecha: '2026-12-22',
    titular: 'El Senado apoya regular la IA, pero falta decidir cómo',
    texto: 'El Senado aprobó la idea con 34 votos a favor y cuatro abstenciones, pero todavía no es una ley: el Gobierno propone quitar los niveles de riesgo que incluía el proyecto, y los cambios se pueden presentar hasta el 8 de enero.',
    fuente: { nombre: 'Diario Financiero', url: 'https://www.df.cl/df-lab/tech-empresas/senado-aprueba-idea-de-legislar-el-proyecto-de-ley-que-regula-los-sistemas' },
  },
  {
    pais: 'BOL', fecha: '2026-12-17',
    titular: 'El vicepresidente anuncia un proyecto de ley de IA y datos personales',
    texto: 'Edmand Lara ha dicho que presentará el texto a la Asamblea, pero de momento es solo un anuncio, porque el proyecto se está redactando.',
    fuente: { nombre: 'Oxígeno Digital', url: 'https://oxigeno.bo/lara-propone-una-ley-para-regular-la-inteligencia-artificial-y-proteger-los-datos-personales/' },
  },
  {
    pais: 'ARG', fecha: '2026-12-15',
    titular: 'Milei dice en el G20 que Argentina no regulará la IA de manera preventiva',
    texto: 'El presidente defendió la libertad para innovar como condición para crecer, una postura contraria a la europea, que pone obligaciones antes de que se produzca el daño.',
    fuente: { nombre: 'RPP, con información de EFE', url: 'https://rpp.pe/mundo/argentina/javier-milei-afirma-en-el-g20-que-argentina-no-regulara-la-ia-de-manera-preventiva-noticia-1722933' },
  },
  {
    pais: 'MEX', fecha: '2026-12-10',
    titular: 'Llega al Senado una propuesta de ley general de IA por niveles de riesgo',
    texto: 'La firman seis senadoras y senadores de cinco grupos, pero para aprobarla hay que reformar antes el artículo 73 de la Constitución, así que aún no obliga a nadie.',
    fuente: { nombre: 'Debate', url: 'https://www.debate.com.mx/tecnologia/ley-general-de-ia-en-mexico-que-propone-el-congreso-y-el-candado-constitucional-20261221-0063.html' },
  },
  {
    pais: 'ESP', fecha: '2026-12-10',
    titular: 'Madrid aprueba una ley sobre el uso de la IA en la Administración',
    texto: 'La Asamblea de Madrid ha aprobado la Ley de Administración Digital e Inteligencia Artificial, que regula cómo se utiliza la IA en los servicios públicos de la región.',
    fuente: { nombre: 'Comunidad de Madrid', url: 'https://www.comunidad.madrid/noticias/2026/12/10/ley-administracion-digital-e-inteligencia-artificial-regulara-uso-nuevas-tecnologias-servicios-publicos-simplificar-tramites' },
  },
];
