// Convierte el HTML de un documento largo en bloques cortos: cada apartado (h2 o h3) enseña su primera idea y pliega el
// resto en «Leer más» (<details>). No cambia ni una palabra: el texto completo sigue en el HTML, para quien quiera leerlo,
// para la búsqueda del navegador y para los buscadores. Los encabezados quedan siempre fuera, así funcionan el índice y las anclas.

const VACIOS = new Set(['img', 'br', 'hr', 'input', 'source', 'wbr', 'meta', 'link']);
// Un apartado con menos palabras que estas se ve entero
const MINIMO_PARA_PLEGAR = 45;
const TONOS = ['naranja', 'morado', 'verde', 'gris'];

const texto = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const palabras = (html) => texto(html).split(' ').filter(Boolean).length;

// Elementos de primer nivel de un HTML bien formado
export function bloques(html) {
  const salida = [];
  let nivel = 0;
  let inicio = 0;
  for (const m of html.matchAll(/<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g)) {
    if (!m[2]) continue;
    const tag = m[2].toLowerCase();
    if (nivel === 0 && !m[1]) inicio = m.index;
    if (m[1]) nivel--;
    else if (!VACIOS.has(tag) && !m[3].endsWith('/')) nivel++;
    if (nivel === 0) {
      const trozo = html.slice(inicio, m.index + m[0].length);
      salida.push({ tag: /^<([\w-]+)/.exec(trozo)[1].toLowerCase(), html: trozo });
    }
  }
  return salida;
}

// Primera frase de un párrafo, si se puede cortar sin partir una etiqueta ni una abreviatura
function primeraFrase(p) {
  const m = /^(<p[^>]*>)([\s\S]*)<\/p>$/.exec(p);
  if (!m) return null;
  for (const c of m[2].matchAll(/[\p{Ll}\d)»>]{3}[.?!»]+ (?=[\p{Lu}¿¡«<])/gu)) {
    const corte = c.index + c[0].length;
    const antes = m[2].slice(0, corte);
    const abiertas = (antes.match(/<[a-z][^>]*>/gi) ?? []).length - (antes.match(/<\/[a-z]+>/gi) ?? []).length;
    if (abiertas === 0 && texto(antes).length > 40) return [`${m[1]}${antes.trim()}</p>`, `${m[1]}${m[2].slice(corte)}</p>`];
  }
  return null;
}

const plegado = (resumen, html) => `<details class="doc-mas"><summary>${resumen}</summary><div>${html}</div></details>`;

// Lista de puntos largos que empiezan en negrita: la negrita queda a la vista y la explicación se pliega
function lista(html, leerMas) {
  const items = bloques(html.replace(/^<[ou]l[^>]*>/, '').replace(/<\/[ou]l>$/, ''));
  const partes = items.map((i) => /^<li[^>]*>\s*(?:<p>)?\s*<strong>([\s\S]*?)<\/strong>([\s\S]*?)(?:<\/p>)?\s*<\/li>$/.exec(i.html));
  if (items.length < 2 || !partes.every((p) => p && !p[2].includes('<p>')) || palabras(html) / items.length < 22) return null;
  return `<div class="doc-puntos">${partes.map((p) => {
    // Con un enlace en el título no puede ser un desplegable: el enlace queda suelto y se pliega solo la explicación
    const enlace = p[1].includes('<a');
    const resto = p[2].replace(/^\s*[:.,;]\s*/, '').trim();
    const titulo = p[1].replace(/[.:]$/, '');
    const cuerpoPunto = `<p>${resto.charAt(0) === '<' ? resto : resto.charAt(0).toUpperCase() + resto.slice(1)}</p>`;
    return enlace ? `<div class="doc-enlace"><p>${titulo}</p>${plegado(leerMas, cuerpoPunto)}</div>` : plegado(titulo, cuerpoPunto);
  }).join('')}</div>`;
}

// Cita de Markdown que empieza por «**Para saber más.**»: el autor decide qué se pliega, y el resto del apartado se ve entero
const SABER_MAS = /^<blockquote[^>]*>\s*<p>\s*<strong>Para saber más\.<\/strong>\s*([\s\S]*)<\/blockquote>$/;

function cuerpo(lote, t) {
  if (lote.some((b) => SABER_MAS.test(b.html))) {
    return lote.map((b, i) => {
      const m = SABER_MAS.exec(b.html);
      if (m) return plegado('Para saber más', `<p>${m[1].trim()}`);
      return i === 0 && b.tag === 'p' ? b.html.replace('<p', '<p class="doc-idea"') : b.html;
    }).join('');
  }
  let visto = '';
  let resto = '';
  let dentro = '';
  // Lo que va detrás de una raya (---) dentro de un apartado es una nota, como la licencia o la autoría: siempre a la vista
  const raya = lote.findIndex((b) => b.tag === 'hr');
  const nota = raya < 0 ? '' : lote.slice(raya + 1).map((b) => b.html).join('');
  if (raya >= 0) lote = lote.slice(0, raya);
  const total = lote.reduce((n, b) => n + palabras(b.html), 0);
  lote.forEach((b, i) => {
    // La llamada a participar no se esconde
    if (/^<p>\s*<strong>(Súmate|Join)/.test(b.html)) { dentro += b.html; return; }
    // Figuras, tablas y listas con títulos en negrita: siempre a la vista
    if (b.tag === 'figure' || b.html.includes('table-wrap')) { dentro += b.html; return; }
    const l = b.tag === 'ol' || b.tag === 'ul' ? lista(b.html, t) : null;
    if (l) { dentro += l; return; }
    if (i === 0 && b.tag === 'p') {
      const corte = total > MINIMO_PARA_PLEGAR ? primeraFrase(b.html) : null;
      visto += (corte ? corte[0] : b.html).replace('<p', '<p class="doc-idea"');
      if (corte) resto += corte[1];
      return;
    }
    // Si el apartado no empieza por un párrafo (una cita, una lista), ese primer bloque se ve entero
    if (total <= MINIMO_PARA_PLEGAR || i === 0) visto += b.html;
    else resto += b.html;
  });
  if (resto && palabras(resto) < 12) { visto += resto; resto = ''; }
  return visto + (resto ? plegado(t, resto) : '') + dentro + (nota ? `<div class="doc-nota">${nota}</div>` : '');
}

export function plegarDocumento(html, leerMas = 'Leer más') {
  const lote = bloques(html).filter((b) => !b.html.includes('doc-title'));
  const secciones = [{ titulo: '', intro: [], fichas: [] }];
  for (const b of lote) {
    const s = secciones.at(-1);
    if (b.tag === 'h2') secciones.push({ titulo: b.html, intro: [], fichas: [] });
    else if (b.tag === 'h3') s.fichas.push({ titulo: b.html, bloques: [] });
    else if (s.fichas.length) s.fichas.at(-1).bloques.push(b);
    else s.intro.push(b);
  }
  // Un documento breve, como la Misión, se ve entero
  if (palabras(html) < 200) return `<section class="doc-ficha doc-breve suave-naranja">${lote.filter((b) => b.tag !== 'hr').map((b) => b.html).join('')}</section>`;
  return secciones
    .filter((s) => s.titulo || s.intro.some((b) => b.tag !== 'hr'))
    .map((s, n) => {
      const tono = `suave-${TONOS[n % TONOS.length]}`;
      const intro = cuerpo(s.intro, leerMas);
      if (!s.fichas.length) return s.titulo ? `<section class="doc-ficha ${tono}">${s.titulo}${intro}</section>` : `<section class="doc-intro">${intro}</section>`;
      const fichas = s.fichas.map((f) => `<div class="doc-ficha ${tono}">${f.titulo}${cuerpo(f.bloques, leerMas)}</div>`).join('');
      return `<section class="doc-seccion">${s.titulo}${intro}<div class="doc-fichas">${fichas}</div></section>`;
    })
    .join('');
}
