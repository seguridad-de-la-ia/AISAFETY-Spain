// Genera las imágenes para compartir (1200 × 630) de Misión, Teoría del Cambio, Biblioteca abierta y cada ficha informativa en public/og/.
// Uso: node scripts/og-documentos.mjs   (desde la raíz del repo; necesita Playwright y conexión para las fuentes)
import { chromium } from 'playwright';
import { readFileSync, readdirSync } from 'node:fs';

const logo = (f) => `data:image/svg+xml;base64,${readFileSync(`src/assets/${f}`).toString('base64')}`;
const blanco = logo('logo-ias-blanco.svg');

const piezas = [
  { archivo: 'mision', lang: 'es', etiqueta: 'Para qué existe iaS', titulo: 'Misión', texto: 'Conocimiento en español para ayudar a evitar que la IA avanzada provoque una catástrofe' },
  { archivo: 'mision-en', lang: 'en', etiqueta: 'Why iaS exists', titulo: 'Mission', texto: 'Knowledge in Spanish to help prevent advanced AI from causing a catastrophe' },
  { archivo: 'teoria-del-cambio', lang: 'es', etiqueta: 'Cómo se produce el cambio', titulo: 'Teoría del Cambio', texto: 'Cómo y por qué nuestro trabajo reduce los riesgos más graves de la IA avanzada' },
  { archivo: 'teoria-del-cambio-en', lang: 'en', etiqueta: 'How change happens', titulo: 'Theory of Change', texto: 'How and why our work reduces the most serious risks of advanced AI' },
  { archivo: 'biblioteca', lang: 'es', etiqueta: 'En español y en abierto', titulo: 'Biblioteca abierta', texto: 'Editoriales y fichas informativas sobre seguridad de la IA' },
  { archivo: 'biblioteca-en', lang: 'en', etiqueta: 'By iaS', titulo: 'Open access library', texto: 'Editorials and fact sheets on AI safety' },
  // Una por ficha, con los datos de su cabecera
  ...readdirSync('src/content/fichas').map((f) => {
    const md = readFileSync(`src/content/fichas/${f}`, 'utf8');
    const dato = (campo) => JSON.parse(md.match(new RegExp(`^${campo}: (".*")$`, 'm'))[1]);
    return { archivo: f.replace('.md', ''), lang: 'es', etiqueta: `Ficha informativa ${dato('numero')}: ${dato('fuente')}`, titulo: dato('title'), texto: '', cuerpo: dato('title').length > 80 ? 60 : 68 };
  }),
];

const html = (p) => `<!DOCTYPE html><html lang="${p.lang}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Overpass:wght@800;900&display=swap" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#ff4500;color:#fff;font-family:Overpass,sans-serif;padding:64px 80px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}
img{height:110px;margin-left:-15px}.e{display:inline-block;background:#aeef0f;color:#000;font-weight:800;font-size:28px;line-height:1;padding:15px 22px 9px;border-radius:12px;margin-bottom:26px}
h1{font-weight:900;font-size:112px;line-height:1;letter-spacing:-1px;margin-bottom:20px}p{font-weight:800;font-size:40px;line-height:1.2;text-wrap:balance}
</style></head><body><img src="${blanco}" alt=""><div><div class="e">${p.etiqueta}</div><h1${p.cuerpo ? ` style="font-size:${p.cuerpo}px;line-height:1.08;text-wrap:balance"` : ''}>${p.titulo}</h1><p>${p.texto}</p></div></body></html>`;

const navegador = await chromium.launch();
await Promise.all(
  piezas.map(async (p) => {
    const pag = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
    await pag.setContent(html(p), { waitUntil: 'networkidle' });
    await pag.evaluate(() => document.fonts.ready);
    if (await pag.evaluate(() => document.documentElement.scrollHeight > 630)) throw new Error(`${p.archivo}: no cabe`);
    await pag.screenshot({ path: `public/og/${p.archivo}.jpg`, type: 'jpeg', quality: 90 });
  }),
);
await navegador.close();
