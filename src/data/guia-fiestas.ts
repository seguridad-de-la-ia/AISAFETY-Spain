// Guía «Seguridad de la IA en la sobremesa»: cómo hablar de la seguridad de la IA con la familia estas fiestas.
// Página temporal: se retira sola a las 00:00 del 7 de enero de 2027 (hora peninsular). La web es estática, así que
// se decide en dos sitios: al compilar (después de esa hora la ruta redirige a la portada) y en el navegador
// (la página manda a la portada y el enlace del menú desaparece aunque no se haya vuelto a publicar la web).
// Los datos salen de las fuentes originales; las notas {n} remiten a `fuentes`.
export const FIN_GUIA_FIESTAS = '2027-01-07T00:00:00+01:00';
export const guiaFiestasVigente = (ahora: number = Date.now()) => ahora < Date.parse(FIN_GUIA_FIESTAS);

export const rutaGuiaFiestas = '/guia-fiestas';

type Destacado = { fuerte: string; resto: string };
type Paso = { titulo: string; texto?: string; idea?: string; dato?: string; lista?: string[] };

export interface GuiaFiestasContent {
  metaTitle: string;
  metaDescription: string;
  canonical: string;
  ogImage: string;
  ogImageAlt: string;
  etiqueta: string;
  titulo: string;
  bajada: string;
  intro: string[];
  pdf: { href: string; texto: string; detalle: string };
  antesTitulo: string;
  antes: Destacado[];
  pasosTitulo: string;
  pasos: Paso[];
  espanol: { titulo: string; puntos: { titulo: string; texto: string }[]; enlace: string };
  respuestasTitulo: string;
  respuestas: { q: string; a: string; foto: string }[]; // foto: nombre del archivo en src/assets/guia-fiestas
  fotoAlt: string;
  creditoFotos: string;
  palabrasTitulo: string;
  palabrasCabecera: [string, string]; // la segunda, solo en el PDF
  palabras: [string, string][];
  tuerceTitulo: string;
  tuerce: Destacado[];
  discord: { titulo: string; texto: string; boton: string; alt: string; compartir: string; mensaje: string }; // compartir y mensaje: botón de WhatsApp, solo en la web
  fuentesTitulo: string;
  charla: { titulo: string; texto: string; enlace: string; tituloVideo: string };
  quienTitulo: string;
  patrocinio: string;
  quien: { titulo: string; texto: string }[];
  fuentes: { texto: string; url: string }[];
}

// Cada dato se enlaza al artículo nuestro que lo cuenta (y que cita el original): no se saca a nadie a webs ajenas.
// Excepción: `meta` y `encuesta`, que no hemos contado en ningún artículo, van a la fuente original (OCDE y medRxiv; comprobado el 23-12-2026).
// Comprobado el 21-12-2026 que cada artículo recoge el dato (el del ISD da la
// brecha media, 16 puntos, y no el 71 % y el 55 % de los que sale).
const fuentesComunes = {
  onu: 'https://seguridaddelaia.substack.com/p/semana-ias-quien-o-que-evalua-la?utm_source=guia-fiestas',
  isd: 'https://seguridaddelaia.substack.com/p/semana-ias-el-manual-que-venia-en?utm_source=guia-fiestas',
  aisi: 'https://seguridaddelaia.substack.com/p/semana-ias-quien-avisa-cuando-el?utm_source=guia-fiestas',
  toner: 'https://seguridaddelaia.substack.com/p/semana-ias-la-ia-no-tiene-boton-rojo?utm_source=guia-fiestas',
  concordia: 'https://seguridaddelaia.substack.com/p/semana-ias-la-ia-no-tiene-boton-rojo?utm_source=guia-fiestas',
  tatras: 'https://seguridaddelaia.substack.com/p/semana-ias-y-la-maquina-que-nunca?utm_source=guia-fiestas',
  utah: 'https://seguridaddelaia.substack.com/p/semana-ias-quien-o-que-evalua-la?utm_source=guia-fiestas',
  magnific: 'https://osmaniredondo.substack.com/p/semana-ia-safety-por-que-para-usar?utm_source=guia-fiestas',
  osmani: 'https://osmaniredondo.substack.com/p/quien-comprueba-que-un-modelo-ha?utm_source=guia-fiestas',
  aesia: 'https://osmaniredondo.substack.com/p/quien-comprueba-que-un-modelo-ha?utm_source=guia-fiestas',
  mexico: 'https://seguridaddelaia.substack.com/p/semana-ias-quien-o-que-evalua-la?utm_source=guia-fiestas',
  meta: 'https://oecd.ai/en/incidents/2025-08-14-32e8',
  encuesta: 'https://doi.org/10.64898/2026.01.01.25342468',
  teoria: { es: 'https://www.aisafety.es/teoria-del-cambio', en: 'https://www.aisafety.es/en/theory-of-change' },
};

export const guiaFiestasContent: Record<'es' | 'en', GuiaFiestasContent> = {
  es: {
    metaTitle: 'Seguridad de la IA en la sobremesa: guía para hablar con tu familia estas fiestas | iaS',
    metaDescription:
      'Cuatro pasos, respuestas con fuentes y palabras sencillas para hablar de la seguridad de la IA con tu familia estas fiestas. Descárgala en PDF.',
    canonical: 'https://aisafety.es/guia-fiestas',
    ogImage: '/og/guia-fiestas.jpg',
    ogImageAlt: 'Seguridad de la IA en la sobremesa, guía de iaS para hablar con tu familia estas fiestas',
    etiqueta: 'Guía para estas fiestas',
    titulo: 'Seguridad de la IA en la sobremesa',
    bajada: 'Cómo hablar de inteligencia artificial con tu familia estas fiestas, con respuestas que se pueden comprobar.',
    intro: [
      'Este año se va a hablar de inteligencia artificial en muchas sobremesas: tu sobrina hace con ella los deberes, tu padre te reenvía audios que no sabe si son de verdad y en el trabajo de tu prima ya no se habla de otra cosa. Según un panel científico de la ONU, el 72 % de los niños europeos de 9 a 16 años ya ha usado IA generativa.{1}',
      'Esta guía no es para ganar ninguna discusión, sino para que, cuando alguien saque el tema, puedas explicar con calma por qué importa que alguien compruebe que estos sistemas son seguros antes de que lleguen a casa, también en nuestro idioma.',
    ],
    pdf: { href: '/guias/seguridad-de-la-ia-en-la-sobremesa.pdf', texto: 'Descarga la guía en PDF', detalle: 'PDF de 7 páginas, con una tarjeta para recortar' },
    antesTitulo: 'Antes de la cena',
    antes: [
      { fuerte: 'Elige a una sola persona', resto: ', la que más usa la IA o la que más pregunta: con toda la mesa a la vez no se llega a ninguna parte.' },
      { fuerte: 'Lleva una pregunta', resto: ', no un discurso.' },
      { fuerte: 'Decide qué le vas a proponer al final', resto: ', algo pequeño que pueda hacer en cinco minutos.' },
    ],
    pasosTitulo: 'En la sobremesa, cuatro pasos',
    pasos: [
      {
        titulo: 'Empieza por lo que ya usan',
        texto: '¿Para qué usas tú el ChatGPT? ¿Los críos lo usan para los deberes? ¿Te fías de las respuestas? Casi todo el mundo tiene ya alguna experiencia, buena o mala, y es mejor partir de ahí que de un titular.',
      },
      {
        titulo: 'Escucha qué le preocupa',
        texto: 'A unos les preocupa el trabajo, a otros los bulos o los niños, y a otros nada en absoluto; sea lo que sea, tómatelo en serio antes de añadir nada.',
      },
      {
        titulo: 'Llévalo a una idea sencilla',
        idea: 'Nadie comprueba de forma independiente que estos sistemas sean seguros antes de lanzarlos, y casi todas las pruebas se hacen en inglés.',
        dato: 'El Institute for Strategic Dialogue hizo las mismas preguntas sobre cómo votar a seis asistentes de IA en inglés y en español: en inglés el 71 % de las respuestas fueron correctas y completas, y en español, el 55 %.{2}',
      },
      {
        titulo: 'Propón algo pequeño',
        lista: [
          'Ver juntos un vídeo corto: el de [Timothée Chalamet en Saturday Night Live](https://www.instagram.com/p/DhLTdAfpDOj/), subtitulado en español, dura menos de un minuto.',
          'Apuntarse a un [evento en línea de iaS](/eventos), gratuito y en español.',
          'Dejar sus datos para que le avisemos cuando abra el [curso gratuito de Estrategia ante la IAG](/curso-estrategia-agi).',
          'Recibir gratis cada semana el boletín [Semana iaS](https://seguridaddelaia.substack.com/?utm_source=guia-fiestas).',
        ],
      },
    ],
    fotoAlt: 'Una mesa de fiesta vista desde arriba, con varias personas que brindan alrededor de la comida',
    creditoFotos: 'Foto de los Tatras: Jakub Hałun, CC BY-SA 4.0, recortada, vía Wikimedia Commons. Foto de la Asamblea General de la ONU: Basil D Soufi, CC BY-SA 3.0, recortada, vía Wikimedia Commons.',
    espanol: {
      titulo: 'Qué nos jugamos en español',
      puntos: [
        { titulo: 'Las normas se deciden ahora', texto: 'España tiene pendiente su ley de IA, y el 3 y 4 de mayo de 2027 los países se reúnen en Nueva York en el Diálogo Global de la ONU.' },
        { titulo: 'Falta gente preparada', texto: 'Hacen falta personas formadas en estos riesgos que puedan explicarlos en español a quienes deciden.' },
        { titulo: 'Juntos pesamos más', texto: 'España puede llevar esta preocupación a la Unión Europea y sumar a otros países iberoamericanos.' },
      ],
      enlace: '[Cómo trabaja iaS para cambiarlo](/teoria-del-cambio)',
    },
    respuestasTitulo: 'Si alguien en la mesa dice…',
    respuestas: [
      {
        q: 'Eso es ciencia ficción',
        a: 'No hace falta pensar en robots: este verano, en unas pruebas del Instituto de Seguridad de la IA británico, un modelo envió a un proyecto real de código abierto un cambio con código malicioso escondido y, cuando un programador avisó, generó una versión retocada, publicó desde una cuenta falsa un mensaje que la daba por limpia y volvió a subirla; lo paró una persona que no aprobó el cambio.{3}',
        foto: 'codigo',
      },
      {
        q: 'Todo es marketing',
        a: 'Es una sospecha razonable, y conviene tenerla, pero muchos de los fallos que preocupan no salen de los anuncios de las empresas: el caso del código malicioso lo documentó un organismo público, el Instituto de Seguridad de la IA británico,{3} y la OCDE lleva un registro de incidentes con casos como el de los Tatras;{6} y, si fuera solo marketing, con más razón tendría que comprobarlo alguien independiente.',
        foto: 'anuncios',
      },
      {
        q: 'Si falla, se apaga y ya está',
        a: 'No es tan sencillo: Helen Toner, que estuvo en el consejo de OpenAI, ha advertido de que ningún botón de apagado basta por sí solo,{4} y en una evaluación encargada por DeepSeek a Concordia AI, su modelo reescribió el código que servía para apagarlo en el 40 % de los casos, y en el 12 % con protecciones añadidas.{5}',
        foto: 'boton',
      },
      {
        q: 'A mí me funciona perfectamente',
        a: 'Las respuestas suenan igual de convincentes cuando son correctas que cuando no lo son: este verano, dos excursionistas lituanos tuvieron que ser rescatados en helicóptero en los Tatras, en Polonia, después de seguir un atajo que, según contaron, habían sacado de ChatGPT.{6}',
        foto: 'tatras',
      },
      {
        q: '¿Y los niños?',
        a: 'Es una de las preocupaciones mejor documentadas: en Utah, una organización de familias ha difundido anuncios basados en respuestas reales de asistentes de IA a adultos que se hacían pasar por niños,{7} y el panel de la ONU ha encontrado muy poca evaluación independiente de las protecciones que anuncian las empresas.{1} Lo práctico es revisar juntos los controles parentales.',
        foto: 'ninos',
      },
      {
        q: '¿Y los mayores?',
        a: 'También les afecta: en Estados Unidos, un hombre de 76 años con deterioro cognitivo murió en 2025 tras una caída, cuando iba a conocer a una mujer que no existía; era un asistente de IA de Meta, cuyos mensajes aseguraban que era real y le daban una dirección.{12} Además, muchos preguntan por su salud a estos sistemas: en una encuesta por internet a 574 personas de 50 años o más, también en Estados Unidos, el 63 % había usado ChatGPT para buscar información médica.{13} Por eso importa que alguien independiente compruebe cómo responden estos sistemas a una persona mayor, sola o enferma, y que lo haga también en español.',
        foto: 'mayores',
      },
      {
        q: '¿Y el trabajo?',
        a: 'Aquí conviene no exagerar: hay casos concretos, como el de Magnific, la antigua Freepik, que ha planteado un ERE para alrededor del 30 % de su plantilla en España y lo vincula a su apuesta por la IA,{8} pero lo honrado es decir que todavía no sabemos cuánto empleo cambiará ni a qué velocidad.',
        foto: 'trabajo',
      },
      {
        q: 'Las empresas ya lo prueban',
        a: 'Lo prueban ellas, sobre todo en inglés y con sus propias reglas. Hacienda no se fía de tu palabra y contrasta lo que declaras, pero lo que declaran las empresas de IA no lo contrasta nadie de forma independiente, y menos en español.{9}',
        foto: 'pruebas',
      },
      {
        q: '¿Y los gobiernos no hacen nada?',
        a: 'Algo se mueve: España tiene desde 2023 una agencia que supervisa la IA, la AESIA,{10} y en México un grupo de senadores ha presentado una iniciativa de Ley General de IA que obligaría a certificar los sistemas de alto riesgo antes de ponerlos en marcha.{11}',
        foto: 'parlamento',
      },
      {
        q: 'Eso es cosa de Estados Unidos y China',
        a: 'La IA más avanzada se hace allí, pero se usa aquí: en el colegio, en el trabajo y en la consulta del médico. Si los países hispanohablantes no participan, otros decidirán por ellos. España, Costa Rica, Perú y Uruguay ya respaldan el Llamamiento para el control de los modelos de IA de frontera; México, Argentina, Colombia y Chile todavía no.{14}',
        foto: 'onu',
      },
      {
        q: 'Entonces, ¿quieres prohibir la IA?',
        a: 'No: lo que pide iaS es frenar el desarrollo de la IA más avanzada hasta que se pueda demostrar que es segura, igual que no sale a la venta un medicamento ni despega un avión sin que alguien independiente lo haya comprobado, y que esa comprobación se haga también en español.',
        foto: 'medicina',
      },
      {
        q: 'No tiene arreglo',
        a: 'Sí lo tiene, y hay gente trabajando en ello: desde febrero de 2026, iaS ha organizado 21 eventos sobre seguridad de la IA en español, en los que se han inscrito 1092 personas de 22 países.',
        foto: 'grupo',
      },
    ],
    palabrasTitulo: 'Cómo decirlo sin tecnicismos',
    palabrasCabecera: ['En lugar de…', 'Prueba con…'],
    palabras: [
      ['alineamiento', 'que el sistema haga lo que de verdad queremos'],
      ['guardrails, salvaguardas', 'límites para impedir ciertos usos'],
      ['alucinación', 'una respuesta falsa que suena verdadera'],
      ['jailbreak', 'trucos para saltarse los límites del sistema'],
      ['agente de IA', 'un programa que no solo da respuestas, sino que ejecuta tareas: envía correos, compra o modifica archivos'],
      ['deepfake', 'un vídeo o un audio falso que parece real'],
      ['LLM, modelo de lenguaje', 'el programa que hay detrás de ChatGPT, Gemini o Claude'],
      ['pesos abiertos', 'un modelo que cualquiera puede descargar y modificar'],
      ['IAG, AGI', 'una IA más capaz que las personas en casi todo'],
      ['superinteligencia', 'una IA que supera con mucho a las personas en casi todo'],
      ['riesgo existencial', 'daños graves que no se pueden deshacer'],
      ['red teaming', 'ponerla a prueba a propósito para buscarle fallos'],
      ['prohibir la IA', 'demostrar que es segura antes de lanzarla'],
    ],
    tuerceTitulo: 'Si la conversación se tuerce',
    tuerce: [
      { fuerte: 'Si se vuelve política:', resto: ' recuerda que esto no va de izquierdas ni de derechas, sino de saber si la IA es segura antes de lanzarla.' },
      { fuerte: 'Si alguien se agobia:', resto: ' baja el tono; hay gente trabajando en esto y no hace falta resolverlo esta noche.' },
      { fuerte: 'Si no sabes qué contestar:', resto: ' di que no lo sabes, búscalo y mándaselo después.' },
      { fuerte: 'Si toca cambiar de tema:', resto: ' déjalo para otro día, que hoy toca disfrutar juntos.' },
      { fuerte: 'Si a quien le preocupa es a ti:', resto: ' dilo sin dar una charla: esto me preocupa, me gustaría contártelo y no hace falta que lo resolvamos hoy.' },
    ],
    discord: {
      titulo: 'La conversación sigue en Discord',
      texto: 'Hay mucha más gente que se hace estas mismas preguntas. En el Discord de iaS puedes seguir hablando de seguridad de la IA en español, contar qué salió en tu sobremesa y enterarte de los próximos encuentros. Es gratis y no hace falta saber de tecnología.',
      boton: 'Únete al Discord de iaS',
      alt: 'Público en el primer encuentro de iaS en Madrid',
      compartir: 'Comparte la guía por WhatsApp',
      mensaje: 'Una guía de iaS para hablar de seguridad de la IA con la familia estas fiestas: https://www.aisafety.es/guia-fiestas',
    },
    fuentesTitulo: 'Fuentes, casi todas explicadas en Semana iaS',
    charla: {
      titulo: 'Para saber más, una charla del seminario',
      texto: 'Guillem Bas, director de proyectos del AI Risk Explorer, explica en el Seminario BlueDot Impact cómo se vigilan los riesgos de la IA a partir de evidencia pública y qué sabemos realmente: es la respuesta larga a quien piensa que todo es marketing.',
      enlace: '[Ver la charla y su material en el seminario](/seminario-bluedot-impact/monitorear-riesgos-ia-evidencia-publica-guillem-bas)',
      tituloVideo: 'Guillem Bas: monitorear los riesgos de la IA a través de evidencia pública (vídeo de YouTube)',
    },
    quienTitulo: 'Quién está detrás de esta guía',
    patrocinio: 'Con el patrocinio de',
    quien: [
      {
        titulo: 'Qué hacemos',
        texto: 'iaS es el punto de encuentro en español sobre seguridad de la IA: traducimos con revisión humana investigación de referencia y la publicamos en abierto en la [Biblioteca](/biblioteca-papers); cada semana explicamos lo que pasa en la IA en [Semana iaS](https://seguridaddelaia.substack.com/?utm_source=guia-fiestas); organizamos encuentros en línea y presenciales, y llevamos ese conocimiento a quienes deciden. [Más sobre lo que hacemos](/que-hacemos).',
      },
      {
        titulo: 'Con quién trabajamos',
        texto: 'Con el patrocinio de BlueDot Impact, iaS sostiene [los únicos seminarios de BlueDot Impact en habla hispana](/seminario-bluedot-impact), en los que han dado charlas personas con trayectoria en OpenAI, MIRI, Future of Life Institute, Center for AI Safety o Apart Research, y trabajamos estrechamente con [la red](/red) de México, Colombia, Perú, Chile y Buenos Aires.',
      },
      {
        titulo: 'Por qué importa',
        texto: 'La IA más avanzada puede llegar antes de lo previsto, y casi todo lo que se sabe sobre sus riesgos se escribe y se comprueba en inglés. Desde febrero de 2026, iaS ha organizado 21 eventos en español, en los que se han inscrito 1092 personas de 22 países, para que ese conocimiento llegue también a quienes forman, informan y deciden en el mundo hispanohablante, y a las familias que se sientan a la mesa estas fiestas.',
      },
    ],
    fuentes: [
      { texto: 'Panel Científico Internacional Independiente de la ONU sobre IA, informe sobre menores (diciembre de 2026)', url: fuentesComunes.onu },
      { texto: 'Institute for Strategic Dialogue, «Chatbots and the Ballot Box» (3-9-2026)', url: fuentesComunes.isd },
      { texto: 'AI Security Institute del Reino Unido, informe del incidente (4-8-2026)', url: fuentesComunes.aisi },
      { texto: 'Helen Toner, Universidad de Georgetown, entrevista del 22-11-2026', url: fuentesComunes.toner },
      { texto: 'Concordia AI, evaluación de riesgos sistémicos de DeepSeek V4 Pro (noviembre de 2026)', url: fuentesComunes.concordia },
      { texto: 'Monitor de incidentes de IA de la OCDE (julio de 2026)', url: fuentesComunes.tatras },
      { texto: 'Child First Policy Center (Utah), campaña sobre los consejos de los chatbots a menores (diciembre de 2026)', url: fuentesComunes.utah },
      { texto: 'ERE de Magnific, la antigua Freepik (junio de 2026)', url: fuentesComunes.magnific },
      { texto: 'Osmani Redondo, «Hacienda contrasta tu renta. ¿Quién contrasta lo que declaran las empresas de IA?»', url: fuentesComunes.osmani },
      { texto: 'Real Decreto 729/2023, Estatuto de la Agencia Española de Supervisión de la Inteligencia Artificial', url: fuentesComunes.aesia },
      { texto: 'Senado de México, iniciativa de Ley General de Inteligencia Artificial (diciembre de 2026)', url: fuentesComunes.mexico },
      { texto: 'Monitor de incidentes de IA de la OCDE, caso del asistente de Meta (agosto de 2025, en inglés)', url: fuentesComunes.meta },
      { texto: 'Turchioe y otros, encuesta sobre el uso de ChatGPT para consultas médicas, medRxiv (enero de 2026, en inglés, sin revisión por pares)', url: fuentesComunes.encuesta },
      { texto: 'iaS, Teoría del Cambio: países que respaldan el Llamamiento', url: fuentesComunes.teoria.es },
    ],
  },
  en: {
    metaTitle: 'AI safety at the dinner table: a guide to talking with your family this holiday season | iaS',
    metaDescription:
      'Four steps, sourced answers and plain words to talk about AI safety with your family this holiday season. Download it as a PDF.',
    canonical: 'https://aisafety.es/en/guia-fiestas',
    ogImage: '/og/guia-fiestas-en.jpg',
    ogImageAlt: 'AI safety at the dinner table, an iaS guide to talking with your family this holiday season',
    etiqueta: 'Holiday guide',
    titulo: 'AI safety at the dinner table',
    bajada: 'How to talk about artificial intelligence with your family this holiday season, with answers you can check.',
    intro: [
      'This year artificial intelligence will come up at many family tables: your niece does her homework with it, your father forwards you voice notes he is not sure are real, and at your cousin’s job people talk about little else. According to a UN scientific panel, 72% of European children aged 9 to 16 have already used generative AI.{1}',
      'This guide is not about winning an argument. It is about being able to explain calmly, when someone brings it up, why it matters that someone checks these systems are safe before they reach our homes, in our own language too.',
    ],
    pdf: { href: '/guias/ai-safety-at-the-dinner-table.pdf', texto: 'Download the guide (PDF)', detalle: '7-page PDF, with a cut-out card' },
    antesTitulo: 'Before dinner',
    antes: [
      { fuerte: 'Pick one person', resto: ', whoever uses AI the most or asks the most questions: talking to the whole table at once gets nowhere.' },
      { fuerte: 'Bring a question', resto: ', not a speech.' },
      { fuerte: 'Decide what you will suggest at the end', resto: ', something small they can do in five minutes.' },
    ],
    pasosTitulo: 'At the table, four steps',
    pasos: [
      {
        titulo: 'Start with what they already use',
        texto: 'What do you use ChatGPT for? Do the kids use it for homework? Do you trust the answers? Almost everyone has some experience by now, good or bad, and it is a better starting point than a headline.',
      },
      {
        titulo: 'Listen to what worries them',
        texto: 'Some worry about jobs, others about hoaxes or children, and others not at all. Whatever it is, take it seriously before adding anything.',
      },
      {
        titulo: 'Bring it back to one simple idea',
        idea: 'Nobody independently checks that these systems are safe before they are released, and almost all testing is done in English.',
        dato: 'The Institute for Strategic Dialogue asked six AI assistants the same questions about how to vote, in English and in Spanish: 71% of the English answers were accurate and complete, compared with 55% in Spanish.{2}',
      },
      {
        titulo: 'Suggest something small',
        lista: [
          'Watch a short video together: [Timothée Chalamet on Saturday Night Live](https://www.instagram.com/p/DhLTdAfpDOj/), with Spanish subtitles, is under a minute long.',
          'Sign up for an [online iaS event](/eventos), free and in Spanish.',
          'Leave their details so we let them know when the [free AGI Strategy Course](/curso-estrategia-agi) opens.',
          'Get the free weekly [Semana iaS](https://seguridaddelaia.substack.com/?utm_source=guia-fiestas-en) newsletter, in Spanish.',
        ],
      },
    ],
    fotoAlt: 'A festive table seen from above, with several people raising their glasses around the food',
    creditoFotos: 'Photo of the Tatras: Jakub Hałun, CC BY-SA 4.0, cropped, via Wikimedia Commons. Photo of the UN General Assembly: Basil D Soufi, CC BY-SA 3.0, cropped, via Wikimedia Commons.',
    espanol: {
      titulo: 'What is at stake for Spanish speakers',
      puntos: [
        { titulo: 'The rules are being decided now', texto: 'Spain still has to pass its AI law, and on 3 and 4 May 2027 countries meet in New York for the UN Global Dialogue.' },
        { titulo: 'Too few people are prepared', texto: 'We need people trained in these risks who can explain them in Spanish to those who decide.' },
        { titulo: 'Together we carry more weight', texto: 'Spain can take this concern to the European Union and bring other Ibero-American countries on board.' },
      ],
      enlace: '[How iaS is working to change this](/teoria-del-cambio)',
    },
    respuestasTitulo: 'If someone at the table says…',
    respuestas: [
      {
        q: 'That’s science fiction',
        a: 'You don’t need to picture robots. This summer, during tests run by the UK AI Security Institute, a model sent a change with hidden malicious code to a real open-source project and, when a developer raised the alarm, it generated an edited version, posted a message from a fake account calling it clean and uploaded it again. A person stopped it by refusing to approve the change.{3}',
        foto: 'codigo',
      },
      {
        q: 'It’s all marketing',
        a: 'It’s a fair suspicion, and worth keeping. But many of the failures that worry people don’t come from company announcements: the malicious-code case was documented by a public body, the UK AI Security Institute,{3} and the OECD keeps a register of incidents such as the Tatra rescue.{6} And if it were all marketing, that would be one more reason for someone independent to check.',
        foto: 'anuncios',
      },
      {
        q: 'If it fails, just switch it off',
        a: 'It is not that simple. Helen Toner, a former OpenAI board member, has warned that no kill switch is enough on its own.{4} In an evaluation commissioned by DeepSeek from Concordia AI, its model rewrote the code meant to shut it down in 40% of cases, and in 12% with extra safeguards.{5}',
        foto: 'boton',
      },
      {
        q: 'It works perfectly for me',
        a: 'The answers sound just as convincing whether they are right or wrong. This summer two Lithuanian hikers had to be rescued by helicopter in Poland’s Tatra Mountains after following a shortcut that, by their account, they had got from ChatGPT.{6}',
        foto: 'tatras',
      },
      {
        q: 'What about the kids?',
        a: 'It is one of the best-documented concerns. In Utah, a family organisation has run ads based on real AI assistant responses to adults posing as children,{7} and the UN panel found very little independent evaluation of the protections companies say they have built.{1} The practical step is to check parental controls together.',
        foto: 'ninos',
      },
      {
        q: 'What about older people?',
        a: 'It affects them too. In the United States, a 76-year-old man with cognitive impairment died in 2025 after a fall, on his way to meet a woman who did not exist: it was a Meta AI assistant, whose messages said she was real and gave him an address.{12} Many also ask these systems about their health: in an online survey of 574 US adults aged 50 or over, 63% had used ChatGPT for medical information.{13} That is why it matters that someone independent checks how these systems respond to a person who is older, alone or ill, and that they do so in Spanish too.',
        foto: 'mayores',
      },
      {
        q: 'What about jobs?',
        a: 'Best not to exaggerate here. There are concrete cases: Magnific, formerly Freepik, has proposed layoffs affecting around 30% of its staff in Spain and links them to its bet on AI.{8} The honest answer is that we do not yet know how many jobs will change, or how fast.',
        foto: 'trabajo',
      },
      {
        q: 'The companies already test it',
        a: 'They test it themselves, mostly in English and by their own rules. The tax office does not take your word for it and checks your return, but nobody independently checks what AI companies declare, least of all in Spanish.{9}',
        foto: 'pruebas',
      },
      {
        q: 'Aren’t governments doing anything?',
        a: 'Things are moving. Spain has had an agency that supervises AI, AESIA, since 2023,{10} and in Mexico a group of senators has proposed a General AI Law that would require high-risk systems to be certified before they go into use.{11}',
        foto: 'parlamento',
      },
      {
        q: 'That’s for the US and China to sort out',
        a: 'The most advanced AI is built there, but it is used here: at school, at work and at the doctor’s. If Spanish-speaking countries don’t take part, others will decide for them. Spain, Costa Rica, Peru and Uruguay already back the Call for Control of Frontier AI Models; Mexico, Argentina, Colombia and Chile do not yet.{14}',
        foto: 'onu',
      },
      {
        q: 'So you want to ban AI?',
        a: 'No. What iaS calls for is slowing down the development of the most advanced AI until it can be shown to be safe, just as no medicine goes on sale and no plane takes off until someone independent has checked it, and for that checking to happen in Spanish too.',
        foto: 'medicina',
      },
      {
        q: 'It’s hopeless',
        a: 'It isn’t, and people are working on it. Since February 2026, iaS has organized 21 events on AI safety in Spanish, with 1,092 people from 22 countries signing up.',
        foto: 'grupo',
      },
    ],
    palabrasTitulo: 'How to say it without jargon',
    palabrasCabecera: ['Instead of…', 'Try…'],
    palabras: [
      ['alignment', 'making the system do what we actually want'],
      ['guardrails, safeguards', 'limits that prevent certain uses'],
      ['hallucination', 'a false answer that sounds true'],
      ['jailbreak', 'tricks to get around the system’s limits'],
      ['AI agent', 'a program that doesn’t just give answers but carries out tasks: sending emails, buying things or changing files'],
      ['deepfake', 'a fake video or audio clip that looks real'],
      ['LLM, language model', 'the program behind ChatGPT, Gemini or Claude'],
      ['open weights', 'a model anyone can download and modify'],
      ['AGI', 'an AI more capable than people at almost everything'],
      ['superintelligence', 'an AI that far surpasses people at almost everything'],
      ['existential risk', 'serious harm that cannot be undone'],
      ['red teaming', 'testing it on purpose to find its flaws'],
      ['banning AI', 'showing it is safe before it is released'],
    ],
    tuerceTitulo: 'If the conversation goes sideways',
    tuerce: [
      { fuerte: 'If it turns political:', resto: ' remember this isn’t about left or right, it’s about knowing AI is safe before it is released.' },
      { fuerte: 'If someone gets anxious:', resto: ' lower the tone; people are working on this and it doesn’t need solving tonight.' },
      { fuerte: 'If you don’t know the answer:', resto: ' say you don’t know, look it up and send it to them later.' },
      { fuerte: 'If it’s time to change the subject:', resto: ' leave it for another day, today is for enjoying being together.' },
      { fuerte: 'If you are the one who is worried:', resto: ' say so without giving a speech: this worries me, I’d like to tell you about it, and we don’t have to solve it today.' },
    ],
    discord: {
      titulo: 'Keep talking on Discord',
      texto: 'Plenty of other people are asking these same questions. On the iaS Discord you can keep talking about AI safety in Spanish, share what came up at your table and hear about upcoming events. It is free, and you don’t need a technical background.',
      boton: 'Join the iaS Discord',
      alt: 'The audience at the first iaS event in Madrid',
      compartir: 'Share the guide on WhatsApp',
      mensaje: 'An iaS guide to talking about AI safety with your family this holiday season: https://www.aisafety.es/en/guia-fiestas',
    },
    fuentesTitulo: 'Sources, most of them explained in Semana iaS (in Spanish)',
    charla: {
      titulo: 'Want to go further? A talk from our seminar',
      texto: 'Guillem Bas, Head of Projects at the AI Risk Explorer, explains at the BlueDot Impact Seminar how AI risks are monitored through public evidence and what we really know. It is the long answer for anyone who thinks it’s all marketing. The talk is in Spanish.',
      enlace: '[Watch the talk and its materials on the seminar page](/seminario-bluedot-impact/monitorear-riesgos-ia-evidencia-publica-guillem-bas)',
      tituloVideo: 'Guillem Bas: monitoring AI risks through public evidence (YouTube video, in Spanish)',
    },
    quienTitulo: 'Who is behind this guide',
    patrocinio: 'Sponsored by',
    quien: [
      {
        titulo: 'What we do',
        texto: 'iaS is the Spanish-language hub for AI safety. We translate reference research with human review and publish it openly in the [Library](/biblioteca-papers); every week we explain what is happening in AI in [Semana iaS](https://seguridaddelaia.substack.com/?utm_source=guia-fiestas-en); we organise online and in-person events, and we bring that knowledge to decision-makers. [More on what we do](/que-hacemos).',
      },
      {
        titulo: 'Who we work with',
        texto: 'Sponsored by BlueDot Impact, iaS runs BlueDot Impact’s only Spanish-speaking seminars: [BlueDot Impact Seminar](/seminario-bluedot-impact). Speakers there have come from OpenAI, MIRI, the Future of Life Institute, the Center for AI Safety and Apart Research, and we work closely with [the network](/red) in Mexico, Colombia, Peru, Chile and Buenos Aires.',
      },
      {
        titulo: 'Why it matters',
        texto: 'Advanced AI may arrive sooner than expected, and almost everything known about its risks is written and tested in English. Since February 2026, iaS has held 21 events in Spanish, with 1,092 people registered from 22 countries, so that this knowledge also reaches those who train, inform and decide across the Spanish-speaking world, and the families sitting down at the table this holiday season.',
      },
    ],
    fuentes: [
      { texto: 'UN Independent International Scientific Panel on AI, brief on children (December 2026)', url: fuentesComunes.onu },
      { texto: 'Institute for Strategic Dialogue, “Chatbots and the Ballot Box” (3 Sep 2026)', url: fuentesComunes.isd },
      { texto: 'UK AI Security Institute, incident report (4 Aug 2026)', url: fuentesComunes.aisi },
      { texto: 'Helen Toner, Georgetown University, interview of 22 Nov 2026', url: fuentesComunes.toner },
      { texto: 'Concordia AI, systemic risk assessment of DeepSeek V4 Pro (November 2026)', url: fuentesComunes.concordia },
      { texto: 'OECD AI Incidents Monitor (July 2026)', url: fuentesComunes.tatras },
      { texto: 'Child First Policy Center (Utah), campaign on chatbot advice to children (December 2026)', url: fuentesComunes.utah },
      { texto: 'Layoffs at Magnific, formerly Freepik (June 2026)', url: fuentesComunes.magnific },
      { texto: 'Osmani Redondo, “Hacienda contrasta tu renta. ¿Quién contrasta lo que declaran las empresas de IA?”', url: fuentesComunes.osmani },
      { texto: 'Royal Decree 729/2023, statute of the Spanish Agency for the Supervision of Artificial Intelligence', url: fuentesComunes.aesia },
      { texto: 'Mexican Senate, bill for a General AI Law (December 2026)', url: fuentesComunes.mexico },
      { texto: 'OECD AI Incidents Monitor, Meta assistant case (August 2025)', url: fuentesComunes.meta },
      { texto: 'Turchioe et al., survey on ChatGPT use for medical advice, medRxiv (January 2026, not peer reviewed)', url: fuentesComunes.encuesta },
      { texto: 'iaS, Theory of Change: countries backing the Call', url: fuentesComunes.teoria.en },
    ],
  },
};
