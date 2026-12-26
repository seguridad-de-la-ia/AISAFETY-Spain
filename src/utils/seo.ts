// Títulos y descripciones para Google: el buscador corta los títulos hacia los 60 caracteres y las descripciones hacia los 155.
const titulosCortos: Record<string, string> = {
  'ai-safety-via-debate-capacidades-asimetricas': 'AI safety via debate: supervisar la IA con jueces débiles',
  'carrera-ia-safety-buenos-aires': 'Trabajar en seguridad de la IA desde Buenos Aires',
  'mythos-fable-gpt-5-6-control-estatal-ia-frontera': 'Mythos, Fable y GPT-5.6: control estatal de la IA',
  'cuello-de-botella-seguridad-ia-jose-gelves': 'El cuello de botella de la seguridad de la IA',
  'monitorear-riesgos-ia-evidencia-publica-guillem-bas': 'Riesgos de la IA: qué dice la evidencia pública',
  'gobernanza-determinista-modelos-probabilisticos-andres-lage': 'Agentes de IA: por qué necesitan límites deterministas',
  'participar-politicas-publicas-ia-frontera-luis-urtubey': 'Cómo participar en las políticas públicas de IA',
  'seguridad-ia-empieza-con-las-personas-ana-castillo': 'Cómo empezar en seguridad de la IA: del interés a la acción',
  'como-tratar-ia-si-no-sabemos-si-es-consciente-juan-cadile': '¿Cómo tratar a la IA si no sabemos si es consciente?',
  'ficha-informativa-001-metr': 'La IA acelera el desarrollo de nuevas IA, según METR',
  'ficha-informativa-002-paul-christiano': '¿Podremos detener la IA si deja de ser segura?',
  'ficha-informativa-003-amadori-y-otros': 'Superinteligencia: qué pueden hacer las potencias medias',
  'ficha-informativa-004-aisi': 'La IA es cada vez más difícil de supervisar',
  'ficha-informativa-005-plan-ia360': 'España prevé crear un Instituto de Seguridad de la IA',
  'ia-que-habla-como-nosotros': 'Sesgos de la IA en español y catalán: EsBBQ y CaBBQ',
  'sesgo-linguistico-y-diversidad-cultural': 'Sesgo lingüístico de la IA en español',
};

export const tituloSeo = (id: string, titulo: string) => `${titulosCortos[id] ?? titulo} | iaS`;

const titulosCortosEn: Record<string, string> = {
  'como-tratar-ia-si-no-sabemos-si-es-consciente-juan-cadile': 'How should we treat AI if it might be conscious?',
  'gobernanza-determinista-modelos-probabilisticos-andres-lage': 'AI agents: why they need deterministic limits',
  'mythos-fable-gpt-5-6-control-estatal-ia-frontera': 'Mythos, Fable and GPT-5.6: state control over AI',
  'participar-politicas-publicas-ia-frontera-luis-urtubey': 'How to take part in AI public policy',
  'seguridad-ia-empieza-con-las-personas-ana-castillo': 'Getting started in AI safety: from interest to action',
  'monitorear-riesgos-ia-evidencia-publica-guillem-bas': 'AI risks: what the public evidence shows',
  'cuello-de-botella-seguridad-ia-jose-gelves': 'The real bottleneck in AI safety',
  'ia-que-habla-como-nosotros': 'AI bias in Spanish and Catalan: EsBBQ and CaBBQ',
  'sesgo-linguistico-y-diversidad-cultural': 'Linguistic bias in AI: the case of Spanish',
};

export const tituloSeoEn = (id: string, titulo: string) => `${titulosCortosEn[id] ?? titulo} | iaS`;

export const descripcionSeo = (texto: string, max = 155) => {
  if (texto.length <= max) return texto;
  const corte = texto.slice(0, max - 1);
  return `${corte.slice(0, corte.lastIndexOf(' ')).replace(/[\s,;:.]+$/, '')}…`;
};
