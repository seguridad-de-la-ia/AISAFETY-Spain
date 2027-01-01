// Guarda en src/data/ultimo-boletin.json el titular, el enlace, la fecha (día en Madrid) y la portada de la última entrega del boletín.
// Lo ejecuta cada día .github/workflows/actualizar-boletin.yml; si falla, el archivo se queda como estaba.
import { readFileSync, writeFileSync } from 'node:fs';

const FEED = 'https://seguridaddelaia.substack.com/feed';
const BASE_ENTREGA = 'https://seguridaddelaia.substack.com/p/';
const DESTINO = new URL('../src/data/ultimo-boletin.json', import.meta.url);

// Substack responde 403 a las máquinas de GitHub, así que allí se lee a través de rss2json.
const leerFeedDirecto = async () => {
  const respuesta = await fetch(FEED, { headers: { 'User-Agent': 'Mozilla/5.0 (aisafety.es)' } });
  if (!respuesta.ok) throw new Error(`El feed respondió ${respuesta.status}`);
  const entrega = (await respuesta.text()).match(/<item>[\s\S]*?<\/item>/)?.[0];
  const leer = (etiqueta) =>
    entrega?.match(new RegExp(`<${etiqueta}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${etiqueta}>`))?.[1].trim();
  return { title: leer('title'), link: leer('link'), pubDate: leer('pubDate'), portada: entrega?.match(/<enclosure[^>]*url="([^"]+)"/)?.[1] };
};

const leerFeedIntermediario = async () => {
  const respuesta = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(FEED)}`);
  if (!respuesta.ok) throw new Error(`rss2json respondió ${respuesta.status}`);
  const entrega = (await respuesta.json()).items?.[0];
  // rss2json da la fecha en UTC sin zona («2026-12-03 23:50:34»)
  const fechaUtc = entrega?.pubDate?.trim();
  return { title: entrega?.title?.trim(), link: entrega?.link?.trim(), pubDate: fechaUtc && `${fechaUtc.replace(' ', 'T')}Z`, portada: entrega?.enclosure?.link };
};

const { title: tituloOriginal, link: url, pubDate, portada } = await leerFeedDirecto().catch((error) => {
  console.log(`${error.message}; se prueba con rss2json.`);
  return leerFeedIntermediario();
});
if (!tituloOriginal || !url?.startsWith(BASE_ENTREGA)) throw new Error('El feed no trae una entrega válida');
const publicada = new Date(pubDate);
if (Number.isNaN(publicada.getTime())) throw new Error('El feed no trae la fecha de la entrega');
// Día de publicación en Madrid (AAAA-MM-DD): una entrega de las 23:50 UTC del jueves es del viernes en España
const fecha = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(publicada);

// «Semana iaS: la confianza…» o «Semana iaS · quién avisa…» pasa a ser solo el titular, con mayúscula inicial.
const sinPrefijo = tituloOriginal.replace(/^Semana iaS\s*[:·|.-]\s*/i, '').replace(/\.$/, '').trim();
const titulo = sinPrefijo.replace(/^[¿¡«"]*\p{L}/u, (inicio) => inicio.toLocaleUpperCase('es'));

// Portada de la entrega, a 320 px de ancho en el servidor de imágenes de Substack. Sin portada, la tarjeta sale sin foto
const original = portada?.match(/https(?::\/\/|%3A%2F%2F)substack-post-media\.s3\.amazonaws\.com[^\s"&]+$/)?.[0];
const imagen = original
  ? `https://substackcdn.com/image/fetch/w_320,c_limit,f_auto,q_auto:good,fl_progressive:steep/${original.includes('%3A') ? original : encodeURIComponent(original)}`
  : null;

const nuevo = `${JSON.stringify({ titulo, url, fecha, imagen }, null, 2)}\n`;
let actual = '';
try { actual = readFileSync(DESTINO, 'utf8'); } catch {}
let fechaActual = '';
try { fechaActual = JSON.parse(actual).fecha ?? ''; } catch {}
if (nuevo === actual) {
  console.log('Sin entregas nuevas.');
} else if (fechaActual && fecha < fechaActual) {
  // rss2json guarda copias del feed y a veces devuelve uno viejo: el 18-12-2026 devolvió la entrega del 10 y la portada
  // retrocedió una semana. Nunca se sustituye una entrega por otra más antigua.
  console.log(`El feed trae una entrega más antigua (${fecha}) que la guardada (${fechaActual}): se deja como está.`);
} else {
  writeFileSync(DESTINO, nuevo);
  console.log(`Última entrega: ${titulo}`);
}
