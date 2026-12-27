// Textos de la página "Qué es la seguridad de la IA" (cabecera y SEO). El cuerpo del artículo está en
// src/content/que-es-la-seguridad-de-la-ia/es.md. `title`, `subtitle` y `canonical` deben coincidir con el
// frontmatter de ese archivo (la página lo comprueba al compilar). Solo existe en español.
export const queEsLaSeguridadDeLaIaContent = {
  es: {
    seoTitle: 'Qué es la seguridad de la inteligencia artificial | iaS',
    // Descripción para buscadores (la entradilla visible es `subtitle`)
    seoDescription: 'Qué es la seguridad de la inteligencia artificial, qué puede salir mal y qué puedes hacer tú, explicado sin tecnicismos.',
    breadcrumbParent: 'Aprender',
    breadcrumbParentHref: '/#eventos',
    breadcrumbCurrent: 'Qué es la seguridad de la IA',
    eyebrow: 'AI safety, en español',
    title: 'Qué es la seguridad de la inteligencia artificial',
    subtitle: 'La seguridad de la inteligencia artificial estudia cómo evitar que la IA cause daños graves, ya sea porque falla, porque alguien la usa mal o porque cambia la sociedad más rápido de lo que podemos controlar. En inglés se llama AI safety.',
    path: '/que-es-la-seguridad-de-la-ia',
    canonical: 'https://aisafety.es/que-es-la-seguridad-de-la-ia',
    // Fecha de publicación del artículo (datos estructurados y Open Graph)
    datePublished: '2026-11-18',
    // Palabras clave para buscadores: todas aparecen en el propio artículo
    keywords: [
      'seguridad de la inteligencia artificial',
      'seguridad de la IA',
      'AI safety',
      'riesgos de la IA',
      'ciberseguridad',
      'alineación',
      'desalineación',
      'pérdida de control',
      'interpretabilidad',
      'concentración de poder',
      'jailbreak',
      'gobernanza',
    ],
  },
} as const;
