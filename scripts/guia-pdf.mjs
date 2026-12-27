// Genera los dos PDF de la guía de las fiestas (public/guias/) con los mismos textos que la web: src/data/guia-fiestas.ts.
// Uso: node scripts/guia-pdf.mjs   (desde la raíz del repo; Node 22.18 o posterior, Playwright y conexión para las fuentes)
// Avisa y falla si el contenido de alguna página llega al pie.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { guiaFiestasContent } from '../src/data/guia-fiestas.ts';
import { rutasEsEn } from '../src/data/rutas-traducidas.ts';

const imagen = (ruta) => `data:image/svg+xml;base64,${readFileSync(ruta).toString('base64')}`;
const WEB = 'https://www.aisafety.es';

// Textos que solo están en el PDF
const propios = {
  es: {
    sub: 'Guía para hablar de inteligencia artificial con tu familia estas fiestas',
    pie: 'iaS &ndash; Hub de seguridad de la IA',
    tarjeta: 'La guía en una tarjeta',
    puntos: ['Pregunta qué usan.', 'Escucha qué les preocupa.', 'Una idea: nadie independiente comprueba que la IA sea segura, y menos en español.', 'Una propuesta pequeña.'],
    boletin: 'Semana iaS: boletín gratuito, cada semana, en español',
    qr: 'Código QR al boletín Semana iaS',
  },
  en: {
    sub: 'A guide to talking about artificial intelligence with your family this holiday season',
    pie: 'iaS &ndash; AI safety hub',
    tarjeta: 'The guide on one card',
    puntos: ['Ask what they use.', 'Listen to what worries them.', 'One idea: nobody independent checks that AI is safe, least of all in Spanish.', 'One small suggestion.'],
    boletin: 'Semana iaS: free weekly newsletter, in Spanish',
    qr: 'QR code to the Semana iaS newsletter',
  },
};

const css = `
@page{size:A4;margin:0}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Alegreya,serif;color:#000;font-size:12.5pt;line-height:1.4}
.pag{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;padding:15mm 18mm 16mm;background:#fff}
.pag:last-child{page-break-after:auto}
h1,h2,h3,.ov{font-family:Overpass,sans-serif}
h2{font-weight:900;font-size:24pt;line-height:1.05;color:#ff4500;margin-bottom:5mm}
h3{font-weight:800;font-size:13pt;line-height:1.2;margin:4.5mm 0 1.2mm}
p{margin-bottom:2.2mm}
a{color:inherit;text-decoration:underline;text-decoration-color:#ff4500;text-underline-offset:.6mm}
.pie{position:absolute;left:18mm;right:18mm;bottom:8mm;font-family:Overpass;font-weight:600;font-size:8pt;color:#555;display:flex;justify-content:space-between}
sup{font-family:Overpass;font-size:7pt;line-height:0;color:#ad2f00;font-weight:800}
.portada{background:#ff4500;color:#fff;padding:24mm 20mm}
.portada img{width:62mm}
.portada h1{font-weight:900;font-size:44pt;line-height:.98;margin-top:42mm;letter-spacing:-.5px}
.portada .sub{font-family:Overpass;font-weight:800;font-size:17pt;line-height:1.2;margin-top:8mm}
.portada .intro{background:#fff;color:#000;border-radius:3mm;padding:8mm 9mm;margin-top:16mm;font-size:13pt}
.portada .intro p:last-child{margin-bottom:0}
.portada .pie{color:#fff;font-weight:800}
.antes{background:#f2f2f2;border-radius:3mm;padding:5mm 7mm;margin-bottom:6mm}
.antes h3{margin-top:0}
.antes ul,.paso ul{margin-left:5mm}
.antes li,.paso li{margin-bottom:1mm}
.paso{display:flex;gap:5mm;margin-bottom:4.5mm}
.num{flex:0 0 13mm;height:13mm;border-radius:50%;background:#ff4500;color:#fff;font-family:Overpass;font-weight:900;font-size:19pt;display:flex;align-items:center;justify-content:center;padding-top:1.2mm}
.paso h3{margin-top:1mm}
.idea{background:#aeef0f;border-radius:3mm;padding:4mm 6mm;font-family:Overpass;font-weight:800;font-size:12.5pt;line-height:1.3;margin:2mm 0 3mm}
.dato{font-size:11pt}
.resp{margin-bottom:2.2mm;break-inside:avoid}
.resp .q{font-family:Overpass;font-weight:800;font-size:12pt;background:#ffc00b;display:inline-block;padding:1.2mm 3mm .4mm;border-radius:1.5mm;margin-bottom:1.4mm}
.resp p{font-size:11pt;line-height:1.33;margin:0}
table{width:100%;border-collapse:collapse;margin:2mm 0 6mm;font-size:11.5pt}
th{font-family:Overpass;font-weight:800;text-align:left;background:#ff4500;color:#fff;padding:2mm 3mm 1.2mm;font-size:14pt}
td{padding:1.8mm 3mm;border-bottom:.3mm solid #e3e5e5}
td:first-child{color:#555;width:27%}
.tuerce li{margin:0 0 2mm 5mm}
.wa{background:#e3e5e5;border-radius:3mm;padding:5mm 7mm;margin-bottom:10mm}
.tarjeta{border:1mm dashed #ff4500;border-radius:4mm;padding:9mm 10mm}
.tarjeta h2{font-size:21pt}
.tarjeta ol{margin-left:6mm;font-size:13pt}
.tarjeta li{margin-bottom:2mm}
.tarjeta .fila{display:flex;gap:9mm;align-items:center;margin-top:5mm}
.tarjeta .fila img{width:34mm}
.tarjeta .ov{font-weight:800;font-size:12pt;line-height:1.3}
.tarjeta .ov a{color:#ad2f00;font-size:14pt}
.patro{text-decoration:none;display:flex;align-items:center;gap:4mm;margin:-1mm 0 5mm}
.patro span{font-family:Overpass;font-weight:800;font-size:8.5pt;letter-spacing:.12em;text-transform:uppercase;color:#555}
.patro img{width:62mm;margin:-8mm -3mm}
.quien{display:grid;gap:4mm}
.quien div{background:#f2f2f2;border-radius:3mm;padding:4.5mm 6mm}
.quien h3{margin:0 0 1.5mm;color:#ad2f00}
.quien p{font-size:10.5pt;line-height:1.45;margin:0}
.fuentes{font-size:9.5pt;line-height:1.3;margin-top:7mm}
.fuentes h3{font-size:11pt;margin-bottom:1.5mm}
.fuentes ol{margin-left:6mm}
.fuentes li{margin-bottom:1mm}
`;

const documento = (lang) => {
  const c = guiaFiestasContent[lang];
  const t = propios[lang];
  const abrir = (h) => {
    if (!h.startsWith('/')) return h;
    if (lang === 'es') return WEB + h;
    const base = Object.keys(rutasEsEn).find((r) => h === r || h.startsWith(`${r}/`));
    return WEB + (base ? rutasEsEn[base] + h.slice(base.length) : `/en${h}`);
  };
  const visible = (url) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/?(\?.*)?$/, '');
  // `conDireccion`: escribe además la dirección, para quien lo lea en papel
  const txt = (s, conDireccion = false) =>
    s
      .replace(/ %/g, '&nbsp;%')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, etiqueta, h) => {
        const url = abrir(h);
        return `<a href="${url}">${etiqueta}</a>${conDireccion && !url.includes('instagram') ? ` (<b>${visible(url)}</b>)` : ''}`;
      })
      .replace(/\{(\d+)\}/g, '<sup>$1</sup>');
  const lista = (l) => l.map((x) => `<li>${x}</li>`).join('');
  const destacados = (l) => lista(l.map((a) => `<b>${a.fuerte}</b>${txt(a.resto)}`));
  const resp = (r) => `<div class="resp"><div class="q">${r.q}</div><p>${txt(r.a)}</p></div>`;
  const pie = (n) => `<div class="pie"><span>${c.titulo} &ndash; iaS</span><span>${n}</span></div>`;
  const utm = lang === 'es' ? 'guia-fiestas' : 'guia-fiestas-en';
  const corte = 8; // respuestas que caben en la página 3; las demás van en la 4
  const invitacion = 'discord.gg/gm6v9Cwa58';

  return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>${c.titulo} – iaS</title>
<link href="https://fonts.googleapis.com/css2?family=Overpass:wght@600;800;900&family=Alegreya:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
<style>${css}</style></head><body>
<section class="pag portada"><img src="${imagen('src/assets/logo_blanco_con_leyenda.svg')}" alt="iaS"><h1>${c.titulo}</h1><div class="sub">${t.sub}</div>
<div class="intro">${c.intro.map((p) => `<p>${txt(p)}</p>`).join('')}</div><div class="pie"><span>${t.pie}</span><span>aisafety.es</span></div></section>
<section class="pag"><div class="antes"><h3>${c.antesTitulo}</h3><ul>${destacados(c.antes)}</ul></div><h2>${c.pasosTitulo}</h2>
${c.pasos
  .map(
    (p, i) => `<div class="paso"><div class="num">${i + 1}</div><div><h3>${p.titulo}</h3>${p.texto ? `<p>${txt(p.texto)}</p>` : ''}${p.idea ? `<div class="idea">${p.idea}</div>` : ''}${p.dato ? `<p class="dato">${txt(p.dato)}</p>` : ''}${p.lista ? `<ul>${lista(p.lista.map((l) => txt(l, true)))}</ul>` : ''}</div></div>`,
  )
  .join('')}${pie(2)}</section>
<section class="pag"><h2>${c.respuestasTitulo}</h2>${c.respuestas.slice(0, corte).map(resp).join('')}${pie(3)}</section>
<section class="pag">${c.respuestas.slice(corte).map(resp).join('')}<h2 style="margin-top:9mm">${c.espanol.titulo}</h2>
<div class="quien">${c.espanol.puntos.map((q) => `<div><h3>${q.titulo}</h3><p>${txt(q.texto)}</p></div>`).join('')}</div><p style="margin-top:4mm"><b>${txt(c.espanol.enlace, true)}</b></p>${pie(4)}</section>
<section class="pag"><h2>${c.palabrasTitulo}</h2>
<table><thead><tr>${c.palabrasCabecera.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${c.palabras.map((f) => `<tr>${f.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>
<h2>${c.tuerceTitulo}</h2><ul class="tuerce">${destacados(c.tuerce)}</ul>${pie(5)}</section>
<section class="pag"><h2>${c.discord.titulo}</h2><div class="wa">${c.discord.texto} <b><a href="https://${invitacion}">${invitacion}</a></b></div>
<div class="tarjeta"><h2>${t.tarjeta}</h2><ol>${lista(t.puntos)}</ol><div class="fila"><img src="${imagen(`scripts/guia-pdf/qr-${lang}.svg`)}" alt="${t.qr}"><div class="ov">${t.boletin}<br><a href="https://seguridaddelaia.substack.com/?utm_source=${utm}">seguridaddelaia.substack.com</a></div></div></div>${pie(6)}</section>
<section class="pag"><h2>${c.quienTitulo}</h2><a class="patro" href="${abrir('/seminario-bluedot-impact')}"><span>${c.colaboracion}</span><img src="${imagen('src/assets/logos__bluedot_impact.svg')}" alt="BlueDot Impact"></a>
<div class="quien">${c.quien.map((q) => `<div><h3>${q.titulo}</h3><p>${txt(q.texto)}</p></div>`).join('')}</div>
<div class="fuentes"><h3>${c.fuentesTitulo}</h3><ol>${lista(c.fuentes.map((f) => `<a href="${f.url}">${f.texto}</a>`))}</ol></div>${pie(7)}</section>
</body></html>`;
};

const navegador = await chromium.launch();
await Promise.all(
  ['es', 'en'].map(async (lang) => {
    const p = await navegador.newPage({ viewport: { width: 794, height: 1123 } });
    await p.setContent(documento(lang), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const sobra = await p.evaluate(() =>
      [...document.querySelectorAll('.pag')].map((s) => {
        const ultimo = [...s.children].filter((e) => !e.classList.contains('pie')).pop();
        return Math.round(s.querySelector('.pie').getBoundingClientRect().top - ultimo.getBoundingClientRect().bottom);
      }),
    );
    console.log(lang, 'píxeles libres sobre el pie, por página:', sobra.join(' '));
    if (sobra.some((n) => n < 4)) throw new Error(`${lang}: hay una página que no cabe`);
    await p.pdf({ path: `public${guiaFiestasContent[lang].pdf.href}`, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true });
  }),
);
await navegador.close();
