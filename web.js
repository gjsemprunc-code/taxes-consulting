// Estado compartido y plantillas de la web pública.
const $ = (s, r = document) => r.querySelector(s), copia = o => JSON.parse(JSON.stringify(o));
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const LLAVE = 'cpirela-prototipo-2';
let S = { borrador: copia(INICIAL), publicado: copia(INICIAL), versiones: [], solicitudes: copia(SOLICITUDES), suscritos: [], fotos: {} };
const ui = { servicio: 0, dia: '', hora: null, hecho: null, cat: '', todo: false }; // todo: la vista previa del panel también muestra borradores
const tiene = (o, k) => Object.hasOwn(o, k); // «k in o» también acepta nombres internos como «constructor»
const guardar = () => { const g = () => localStorage.setItem(LLAVE, JSON.stringify(S)); try { g(); return true; } catch { } try { soltarFotos(); g(); return true; } catch { aviso('No queda espacio en este navegador para guardar más fotos.'); return false; } };
// Quita las fotos que ya no usa ni el contenido, ni las versiones, ni Deshacer.
const soltarFotos = () => { const usa = JSON.stringify([S.borrador, S.publicado, S.versiones, typeof pan === 'object' ? pan.deshacer : '']); for (const k in S.fotos) if (!usa.includes('foto:' + k)) delete S.fotos[k]; };
const digitos = t => String(t ?? '').replace(/\D/g, ''), marcar = t => digitos(t).replace(/^(\d{10})$/, '1$1'); // diez dígitos sin prefijo: Estados Unidos
const tel = t => `<a href="tel:+${marcar(t)}">${esc(t)}</a>`;
const wa = c => { const n = marcar(c.contacto.whatsapp) || marcar(c.contacto.florida); return n && 'https://wa.me/' + n; };
const botonWa = c => wa(c) ? `<a class="btn line" href="${wa(c)}">${T('Escribir por WhatsApp')}</a>` : '';
const enlace = u => { u = String(u ?? '').trim(); if (u && !/^https?:\/\//i.test(u)) u = 'https://' + u; return /^https?:\/\/[^\s/]+\.[^\s]+$/i.test(u) ? esc(u) : ''; };
// Las fotos subidas se guardan una sola vez en S.fotos y el contenido solo lleva su nombre (foto:abc).
const url = u => { u = String(u ?? ''); if (u.startsWith('foto:')) u = S.fotos[u.slice(5)] || ''; return /^(https?:\/\/|img\/|data:image\/)/i.test(u) ? esc(u) : ''; };
// Idioma: T() traduce los textos fijos; trad() pone los textos del panel en inglés y deja en español lo que falte.
let idioma = 'es';
// Los que están en TEXTOS salen del contenido: del borrador en la vista previa y de lo publicado en la web. X() los pide por su clave y ya vienen escapados.
const crudo = (s, k, t) => { const o = (ui.todo ? S.borrador : S.publicado)[s], es = String(o[k] ?? '').trim(), ini = INICIAL[s]; return es ? idioma === 'en' && String(o.en?.[k] ?? '').trim() || es : t === 'fijo' ? idioma === 'en' && ini.en[k] || ini[k] : ''; };
const tipoDe = (s, k) => camposDe(s).find(x => x[0] === k)[2];
const X = (s, k) => esc(crudo(s, k, tipoDe(s, k)));
const T = (s, v = {}) => tiene(TX, s) ? esc(crudo(...TX[s])) : (idioma === 'en' && tiene(UI_EN, s) && UI_EN[s] || s).replace(/\{(\w)\}/g, (_, k) => v[k] ?? '');
const mezcla = x => { const r = { ...x }; for (const k in x.en) if (String(x.en[k]).trim()) r[k] = x.en[k]; return r; };
const trad = c => idioma === 'es' ? c : Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Array.isArray(v) ? v.map(mezcla) : mezcla(v)]));
const pub = () => trad(S.publicado);
const visibles = l => l.filter(x => x.visible);
const lineas = t => String(t ?? '').split('\n').map(x => x.trim()).filter(Boolean);
const fecha = s => { const [a, m, d] = String(s).split('-').map(Number); return new Date(a, m - 1, d); };
const hoy = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const fmt = (d, o) => isNaN(d) ? '' : d.toLocaleDateString(idioma === 'en' ? 'en-US' : 'es', o).replace('.', '');
const hora = h => `${(h % 12) || 12}:00 ${h < 12 ? 'AM' : 'PM'}`;
function aviso(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => e.classList.remove('on'), 3600); }

const PAGS = [['inicio', 'Inicio'], ['servicios', 'Servicios'], ['nosotros', 'Nosotros'], ['blog', 'Blog'], ['contacto', 'Contacto']];
const enc = (o, k = 'foto') => o && o[k + 'X'] != null ? ` style="object-position:${+o[k + 'X'] || 0}% ${+o[k + 'Y'] || 0}%"` : '';
const foto = (u, alt = '', cls = '', o = null, k = 'foto') => url(u) ? `<img class="ft ${cls}"${enc(o, k)} src="${url(u)}" alt="${esc(alt)}" loading="lazy">` : '';

const cabecera = (c, p) => `<header class="top"><div class="in"><a href="#inicio"><img src="${url(c.general.logo) || 'img/logo.png'}" alt="${T('CPirela Taxes & Consulting, inicio')}"></a>
<button class="menu" data-a="menu" aria-expanded="false">${T('Menú')}</button><nav aria-label="${T('Principal')}">${PAGS.map(([h, t]) => `<a href="#${h}"${h === p ? ' aria-current="page"' : ''}>${X('general', 'm' + t)}</a>`).join('')}</nav><div class="idi" role="group" aria-label="Idioma / Language">${[['es', 'Español'], ['en', 'English']].map(([v, n]) => `<button data-a="idioma" data-v="${v}" lang="${v}" aria-label="${n}" aria-pressed="${v === idioma}">${v.toUpperCase()}</button>`).join('')}</div><a class="btn" href="#cita">${T('Consulta gratis')}</a></div></header>`;
const heroe = c => { const h = c.portada; return `<section class="hero" id="v-portada"><div class="in"><div class="t"><h1>${esc(h.titulo)}</h1><p>${esc(h.texto)}</p><div class="acts"><a class="btn" href="#cita">${esc(h.boton)}</a>${botonWa(c)}</div></div>${url(h.foto) ? `<div class="arch"><img${enc(h)} src="${url(h.foto)}" alt="${esc(h.fotoAlt)}"></div>` : ''}</div></section>`; };
function situaciones(c) {
  const l = visibles(c.situaciones); if (!l.length) return '';
  const destino = id => visibles(c.servicios).some(s => s.id === id) ? 'servicio-' + esc(id) : 'servicios';
  return `<section class="band sit" id="v-situaciones"><div class="in"><div class="sube">${foto(c.inicio.sitFoto, c.inicio.sitAlt, 'alto', c.inicio, 'sitFoto')}</div><div><h2>${T('¿Cuál es tu situación?')}</h2><p class="lead">${T('Elige la que más se parece a la tuya y te llevamos al servicio que la resuelve.')}</p><ul>${l.map(t => `<li><a href="#${destino(t.servicio)}"><b>${esc(t.texto)}</b><span>${esc(t.detalle)}</span></a></li>`).join('')}</ul></div></div></section>`;
}
function servicios(c) {
  const l = visibles(c.servicios); if (!l.length) return ''; const i = Math.min(ui.servicio, l.length - 1), s = l[i];
  return `<section class="band" id="v-servicios" style="padding-top:0"><div class="in"><h2>${T('¿Con qué te ayudamos?')}</h2><div class="svc"><div class="izq"><div class="tabs" role="tablist" aria-label="${T('Servicios')}">${l.map((x, n) => `<button role="tab" aria-selected="${n === i}" data-a="servicio" data-n="${n}">${esc(x.nombre)}</button>`).join('')}</div>${lineas(c.inicio.svcPasos).length ? `<div class="empieza"><h3>${T('Así empiezas')}</h3><ol>${lineas(c.inicio.svcPasos).map(x => `<li>${esc(x)}</li>`).join('')}</ol><a class="btn" href="#cita">${T('Elegir día y hora')}</a></div>` : ''}</div>
<div class="sheet" role="tabpanel">${foto(s.foto, '', '', s)}<h3>${esc(s.resumen)}</h3>${puntos(s.puntos, 5)}<a class="btn" href="#servicio-${esc(s.id)}">${T('Ver pasos y documentos')}</a></div></div></div></section>`;
}
const puntos = (t, n) => `<ul class="tick">${lineas(t).slice(0, n).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const partes = t => lineas(t).map(x => { const i = x.indexOf(':'); return i < 0 ? [x, ''] : [x.slice(0, i), x.slice(i + 1).trim()]; });
const pasos = s => { const l = partes(s.pasos); return l.length ? `<ol class="steps" style="--n:${Math.min(l.length, 6)}">${l.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>` : ''; };
const camino = c => { const s = visibles(c.servicios).find(x => x.id === 's1'); return s && pasos(s) ? `<section class="band path" id="v-camino"><div class="in"><h2>${T('Tu LLC, del registro a la cuenta bancaria')}</h2><p class="lead">${T('Esto es lo que incluye el servicio de apertura.')}</p>${pasos(s)}</div></section>` : ''; };
const cristina = c => { const h = c.portada; return `<section class="band about" id="v-cita"><div class="in">${url(c.inicio.fraseFoto) ? `<img src="${url(c.inicio.fraseFoto)}" alt="${esc(c.inicio.fraseAlt)}">` : '<div></div>'}<div class="t">${h.cita.trim() ? `<blockquote>“${esc(h.cita)}”</blockquote>` : ''}<p class="who">${X('inicio', 'firma')}</p><div class="nums">${[[h.casos, 'casos'], [h.clientes, 'clientes'], [h.consultas, 'consultas']].filter(x => x[0]).map(([n, t]) => `<div><b>${esc(idioma === 'en' ? String(n).replace(/(\d)\.(\d{3})\b/g, '$1,$2') : n)}</b>${T(t)}</div>`).join('')}</div></div></div></section>`; };
function fechas(c) {
  const l = visibles(c.fechas).map(f => ({ ...f, d: fecha(f.fecha) })).filter(f => f.d >= hoy()).sort((a, b) => a.d - b.d).slice(0, 5); if (!l.length) return '';
  return `<section class="band" id="v-fechas"><div class="in"><h2>${T('Próximas fechas fiscales')}</h2><p class="lead">${T('Escríbenos con tiempo y llegamos juntos.')}</p><ul class="dates">${l.map((f, i) => { const n = Math.round((f.d - hoy()) / 864e5); return `<li${i ? '' : ' class="next"'}><time datetime="${esc(f.fecha)}">${fmt(f.d, { day: 'numeric', month: 'short' })}</time><div><b>${esc(f.nombre)}</b><span>${esc(f.quien)}</span></div><span class="left">${n === 0 ? T('Hoy') : n === 1 ? T('Mañana') : T('Faltan {n} días', { n })}</span></li>`; }).join('')}</ul></div></section>`;
}

// Blog
const minutos = p => Math.max(1, Math.ceil(String(p.cuerpo ?? '').split(/\s+/).length / 200));
const datos = p => `<p class="meta">${p.categoria ? `<span class="cat">${esc(p.categoria)}</span>` : ''}<time datetime="${esc(p.fecha)}">${fmt(fecha(p.fecha), { day: 'numeric', month: 'short', year: 'numeric' })}</time><span>${T('{n} min de lectura', { n: minutos(p) })}</span></p>`;
const tapa = p => `<div class="cover">${foto(p.foto, '', '', p) || `<span aria-hidden="true">${esc(p.categoria || 'CPirela')}</span>`}</div>`;
const tarjeta = p => `<li class="sube"><a href="#post-${esc(p.id)}">${tapa(p)}<h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p></a>${datos(p)}</li>`;
const tarjetas = l => `<ul class="posts">${l.map(tarjeta).join('')}</ul>`;
const blogInicio = c => visibles(c.blog).length ? `<section class="band" id="v-blog"><div class="in"><div class="fila"><h2>${T('Aprende antes de declarar')}</h2><a href="#blog">${T('Ver todos los artículos')}</a></div>${tarjetas(visibles(c.blog).slice(0, 3))}</div></section>` : '';
function listaBlog(c) {
  const l = visibles(c.blog), cats = [...new Set(l.map(p => p.categoria).filter(Boolean))], f = cats.includes(ui.cat) ? ui.cat : '', d = f ? null : l[0];
  return `<section class="band" id="v-lista" style="padding-top:28px"><div class="in"><div class="cats" role="group" aria-label="${T('Temas')}">${['', ...cats].map(x => `<button data-a="cat" data-v="${esc(x)}" aria-pressed="${x === f}">${x ? esc(x) : T('Todos')}</button>`).join('')}</div>
${d ? `<article class="top1"><a href="#post-${esc(d.id)}" tabindex="-1" aria-hidden="true">${tapa(d)}</a><div>${datos(d)}<h2><a href="#post-${esc(d.id)}">${esc(d.titulo)}</a></h2><p class="lead">${esc(d.texto)}</p><a class="btn" href="#post-${esc(d.id)}">${T('Leer el artículo')}</a></div></article>` : ''}
${l.length ? tarjetas(f ? l.filter(p => p.categoria === f) : l.slice(1)) : `<p class="lead">${T('Pronto publicaremos nuevas guías.')}</p>`}</div></section>`;
}
const diagrama = () => {
  const negocio = `<rect x="8" y="58" width="128" height="104" rx="12" fill="#e3cfc5"/><text x="72" y="100" text-anchor="middle" font-weight="700">${T('Tu negocio')}</text><text x="72" y="122" text-anchor="middle">${T('Deudas y')}</text><text x="72" y="141" text-anchor="middle">${T('demandas')}</text>`;
  const casa = `<path d="M270 98l59-42 59 42v64H270z" fill="#a9c9d2"/><text x="329" y="112" text-anchor="middle" font-weight="700">${T('Tu patrimonio')}</text><text x="329" y="133" text-anchor="middle">${T('Casa, ahorros,')}</text><text x="329" y="151" text-anchor="middle">${T('vehículo')}</text>`;
  const flecha = (x, col) => `<path d="M144 110H${x}" stroke="${col}" stroke-width="4"/><path d="M${x - 2} 101l15 9-15 9z" fill="${col}"/>`;
  const svg = (t, m) => `<svg viewBox="0 0 396 200" role="img" aria-label="${t}">${negocio}${casa}${m}</svg>`;
  return `<figure class="diag" id="v-diagrama"><div><h3>${T('LLC bien administrada')}</h3>${svg(T('La LLC actúa como un muro: las deudas del negocio no llegan a tu patrimonio personal.'), `${flecha(180, '#97594a')}<rect x="200" y="24" width="36" height="156" rx="5" fill="#17424f"/><text x="218" y="102" transform="rotate(-90 218 102)" text-anchor="middle" dy="5" fill="#fff" font-weight="700">${T('Tu LLC')}</text>`)}
<ul class="tick"><li>${T('Cuenta bancaria solo para la empresa')}</li><li>${T('Acuerdo operativo firmado')}</li><li>${T('Informe anual y licencias al día')}</li></ul></div>
<div><h3>${T('LLC mal administrada')}</h3>${svg(T('El muro de la LLC está roto: las deudas del negocio alcanzan tu patrimonio personal.'), `<path d="M200 24h36v44l-10 8-9-9-17 11z M200 180h36v-38l-13 5-8-10-15 8z" fill="#8fa6ad"/>${flecha(250, '#a02c1c')}`)}
<ul class="tick no"><li>${T('Pagas gastos personales con la empresa')}</li><li>${T('No hay contrato ni registros')}</li><li>${T('Trámites del estado vencidos')}</li></ul></div><figcaption>${T('Protección de activos: la misma empresa, dos resultados.')}</figcaption></figure>`;
};
// Convierte el texto del panel en artículo: "## " subtítulo, "- " lista, "> " nota destacada, "| a | b |" fila de tabla, **negrita**, [texto](https://...) enlace,
// "[whatsapp] texto" botón, "[nota] texto" aviso final, [diagrama-llc].
const negrita = t => esc(t).replace(/\[([^\]]+)\]\((https?:\/\/[^\s()]+)\)/g, '<a href="$2">$1</a>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const celdas = x => x.replace(/^\||\|$/g, '').split('|').map(y => y.trim());
function rico(t, c) {
  const h = []; let html = '', ul = false, tabla = false; const cierra = () => { if (ul) html += '</ul>'; if (tabla) html += '</tbody></table>'; ul = tabla = false; };
  for (const x of lineas(t)) {
    if (x.startsWith('- ')) { if (!ul) { cierra(); html += '<ul class="pts">'; } ul = true; html += `<li>${negrita(x.slice(2))}</li>`; continue; }
    if (/^\|.+\|$/.test(x)) { if (!tabla) { cierra(); html += '<table class="tabla"><tbody>'; } tabla = true; html += `<tr>${celdas(x).map((y, n) => n ? `<td>${negrita(y)}</td>` : `<th scope="row">${negrita(y)}</th>`).join('')}</tr>`; continue; } cierra();
    if (x.startsWith('[whatsapp] ')) { html += `<a class="btn" href="${wa(c) || '#cita'}">${esc(x.slice(11))}</a>`; continue; }
    if (x.startsWith('[nota] ')) { html += `<p class="note fin">${negrita(x.slice(7))}</p>`; continue; }
    if (x.startsWith('## ')) { h.push(x.slice(3)); html += `<h2 id="p-${h.length}" tabindex="-1">${esc(x.slice(3))}</h2>`; }
    else if (x.startsWith('> ')) html += `<p class="ojo">${negrita(x.slice(2))}</p>`;
    else html += x === '[diagrama-llc]' ? diagrama() : `<p>${negrita(x)}</p>`;
  }
  cierra(); return { h, html };
}
const buscar = (l, id) => (ui.todo ? l : visibles(l)).find(x => x.id === id);
function articulo(c, id) {
  const p = buscar(c.blog, id); if (!p) return cab(T('Artículo no disponible'), `<a href="#blog">${T('Volver al blog')}</a>`);
  const r = rico(p.cuerpo, c), tiene = m => lineas(p.cuerpo).some(x => x.startsWith(m)), otros = visibles(c.blog).filter(x => x.id !== id).sort((a, b) => (b.categoria === p.categoria) - (a.categoria === p.categoria)).slice(0, 3);
  const autor = p.autor ? `<span>${T('Por {n}', { n: esc(p.autor) })}</span>` : '', act = p.actualizado > p.fecha ? `<span>${T('Actualizado el {f}', { f: fmt(fecha(p.actualizado), { day: 'numeric', month: 'long', year: 'numeric' }) })}</span>` : '';
  return `<article><header class="band arthead"><div class="in"><div><a class="volver" href="#blog">${T('Volver al blog')}</a><h1>${esc(p.titulo)}</h1><p class="lead">${esc(p.texto)}</p>${datos(p).replace('</p>', () => act + autor + '</p>')}</div>${tapa(p)}</div></header>
<div class="band cuerpo"><div class="in">${r.h.length > 1 ? `<nav class="indice" aria-label="${T('En este artículo')}"><b>${T('En este artículo')}</b><ol>${r.h.map((x, n) => `<li><button data-a="ir" data-n="${n + 1}">${esc(x)}</button></li>`).join('')}</ol></nav>` : '<div></div>'}<div class="prosa">${r.html}${tiene('[nota] ') ? '' : `<p class="note fin">${T('Esta guía es informativa. Tu caso puede tener detalles que cambien la respuesta.')}</p>`}${tiene('[whatsapp] ') ? '' : `<a class="btn" href="#cita">${T('Consultar mi caso gratis')}</a>`}</div></div></div></article>` +
    (otros.length ? `<section class="band" style="padding-top:0"><div class="in"><h2>${T('Sigue leyendo')}</h2>${tarjetas(otros)}</div></section>` : '') + recibe(c) + agenda(c);
}

// Boletín y lista de documentos
const recibe = c => `<section class="band recibe" id="v-recibe"><div class="in"><div><h2>${T('Un correo antes de cada fecha fiscal')}</h2><p class="lead">${T('Recordatorios y guías cortas en español. Puedes darte de baja cuando quieras.')}</p><form class="sus" data-f="boletin"><label for="s-correo">${T('Tu correo')}<input id="s-correo" name="correo" type="email" required autocomplete="email"></label><button class="btn">${T('Suscribirme')}</button></form><p class="note">${T('Versión de muestra: todavía no se envían correos.')}</p></div>
<div class="hoja sube"><h3>${esc(c.lista.titulo)}</h3><ul aria-hidden="true">${lineas(c.lista.grupos).filter(x => x.startsWith('- ')).slice(0, 4).map(x => `<li>${esc(x.slice(2))}</li>`).join('')}</ul><div class="acts"><button class="btn" data-a="pdf">${T('Descargar en PDF')}</button><a class="btn line" href="#lista">${T('Ver la lista completa')}</a></div></div></div></section>`;
const gruposLista = c => { const g = []; for (const x of lineas(c.lista.grupos)) if (x.startsWith('## ')) g.push([x.slice(3), []]); else { if (!g.length) g.push(['', []]); g[g.length - 1][1].push(x.replace(/^- /, '')); } return g; };
const paginaLista = c => cab(esc(c.lista.titulo), esc(c.lista.texto)) + `<section class="band" id="v-hoja"><div class="in"><div class="grupos">${gruposLista(c).map(([t, l]) => `<div><h2>${esc(t)}</h2><ul class="caja">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div><p class="ojo">${T('No envíes estos documentos por correo ni por WhatsApp. En la consulta te indicamos cómo entregarlos de forma segura.')}</p><button class="btn" data-a="pdf">${T('Descargar en PDF')}</button></div></section>` + agenda(c);
// PDF hecho en el navegador a partir del contenido del panel, sin librerías.
function pdfLista(c) {
  const lat = s => String(s).replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[–—]/g, '-').replace(/…/g, '...').replace(/[^\x20-\xff]/g, '').replace(/[\\()]/g, '\\$&');
  const parte = (s, n) => { const r = ['']; for (const w of String(s).split(' ')) { if ((r[r.length - 1] + ' ' + w).trim().length > n) r.push(''); r[r.length - 1] = (r[r.length - 1] + ' ' + w).trim(); } return r; };
  const hojas = ['']; let y = 738; const hueco = n => { if (y - n < 70) { hojas.push(''); y = 738; } };
  const pon = (s, x, t, f, col) => { hojas[hojas.length - 1] += `BT /${f} ${t} Tf ${col} rg ${x} ${y} Td (${lat(s)}) Tj ET\n`; };
  for (const l of parte(c.lista.titulo, 42)) { pon(l, 56, 21, 'B', '.09 .26 .31'); y -= 27; } y -= 2;
  for (const l of parte(c.lista.texto, 88)) { pon(l, 56, 11, 'R', '.3 .38 .41'); y -= 16; }
  for (const [t, l] of gruposLista(c)) {
    hueco(60); y -= 13; pon(t, 56, 13, 'B', '.59 .35 .29'); y -= 19;
    for (const x of l) { const p = parte(x, 80); hueco(16 * p.length); hojas[hojas.length - 1] += `.3 .38 .41 RG 1 w 56.5 ${y - 1.5} 10 10 re S\n`; for (const z of p) { pon(z, 76, 11, 'R', '.08 .16 .18'); y -= 16; } y -= 1.5; }
  }
  const k = c.contacto, o = ['<< /Type /Catalog /Pages 2 0 R >>', '', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'], ids = [];
  for (const h of hojas) { y = 40; const s = h + `BT /R 9 Tf .3 .38 .41 rg 56 40 Td (${lat(`${[c.general.empresa, k.florida && `${c.general.tel1} ${k.florida}`, k.texas && `${c.general.tel2} ${k.texas}`, k.correo].filter(Boolean).join('    ')}`)}) Tj ET`; o.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /R 3 0 R /B 4 0 R >> >> /Contents ${o.length + 2} 0 R >>`); ids.push(o.length + ' 0 R'); o.push(`<< /Length ${s.length} >>\nstream\n${s}\nendstream`); }
  o[1] = `<< /Type /Pages /Kids [${ids.join(' ')}] /Count ${ids.length} >>`;
  let d = '%PDF-1.4\n'; const pos = o.map((x, i) => { const p = d.length; d += `${i + 1} 0 obj\n${x}\nendobj\n`; return p; }), xr = d.length;
  d += `xref\n0 ${o.length + 1}\n0000000000 65535 f \n${pos.map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${o.length + 1} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`;
  return new Blob([Uint8Array.from(d, x => x.charCodeAt(0))], { type: 'application/pdf' });
}
function descargar(blob, nombre) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }

const acordeon = l => l.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
// Tarjeta que acompaña a las preguntas. En los servicios va sin foto, porque arriba ya hay una.
const pregunta = (c, conFoto) => `<aside class="ask">${conFoto ? foto(c.inicio.pregFoto, c.inicio.pregAlt, '', c.inicio, 'pregFoto') : ''}<div><h3>${T('¿No ves tu pregunta?')}</h3><p>${T('Escríbele a Cristina y cuéntale tu caso. La primera consulta es gratis.')}</p><a class="btn" href="${wa(c) || '#cita'}">${T('Preguntar por WhatsApp')}</a></div></aside>`;
const preguntas = c => visibles(c.preguntas).length ? `<section class="band faq" id="v-preguntas" style="padding-top:0"><div class="in two"><h2>${T('Consultas comunes')}</h2><div>${acordeon(visibles(c.preguntas).map(q => [q.pregunta, q.respuesta]))}</div>${pregunta(c, true)}</div></section>` : '';
function servicio(c, id) {
  const s = buscar(c.servicios, id); if (!s) return cab(T('Servicio no disponible'), `<a href="#servicios">${T('Ver todos los servicios')}</a>`);
  const dudas = String(s.dudas ?? '').split(/\n\s*\n/).map(b => lineas(b)).filter(b => b.length > 1).map(([q, ...a]) => [q, a.join(' ')]), docs = lineas(s.documentos), img = foto(s.foto, '', 'plana', s);
  return `<section class="hero svh"><div class="in"${img ? '' : ' style="grid-template-columns:1fr"'}><div class="t"><a class="volver" href="#servicios">${T('Todos los servicios')}</a><h1>${esc(s.nombre)}</h1><p>${esc(s.resumen)}</p><div class="acts"><a class="btn" href="#cita">${T('Consultar gratis')}</a>${botonWa(c)}</div></div>${img}</div></section>
<section class="band"><div class="in dos"><div><h2>${T('Qué incluye')}</h2>${puntos(s.puntos)}</div>${docs.length ? `<div class="docs sube"><h2>${T('Qué documentos necesitas')}</h2><ul class="caja">${docs.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="note">${T('Si te falta alguno, reserva igual. Lo resolvemos en la consulta.')}</p></div>` : ''}</div></section>
${pasos(s) ? `<section class="band path"><div class="in"><h2>${T('Cómo lo hacemos')}</h2>${pasos(s)}</div></section>` : ''}
${dudas.length ? `<section class="band faq"><div class="in two"><h2>${T('Preguntas sobre este servicio')}</h2><div>${acordeon(dudas)}</div>${pregunta(c)}</div></section>` : ''}` + agenda(c);
}

// Agenda. Los días y las horas salen de «Días de atención»; los 11 festivos federales de EE. UU. se cierran solos, salvo que Cristina abra alguno en el panel.
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function festivos(a) {
  const r = {}, fijo = (m, d, t) => { const x = new Date(a, m, d), w = x.getDay(); if (w === 6) x.setDate(d - 1); if (w === 0) x.setDate(d + 1); r[iso(x)] = t; r[iso(new Date(a, m, d))] = t; }; // si cae en fin de semana, se cierran ese día y el viernes o el lunes
  const enesimo = (m, w, n, t) => { const x = new Date(a, m, 1); x.setDate(1 + (w - x.getDay() + 7) % 7 + (n - 1) * 7); r[iso(x)] = t; };
  fijo(0, 1, 'Año Nuevo'); enesimo(0, 1, 3, 'Día de Martin Luther King'); enesimo(1, 1, 3, 'Día de los Presidentes'); const m = new Date(a, 5, 0); m.setDate(m.getDate() - (m.getDay() + 6) % 7); r[iso(m)] = 'Memorial Day';
  fijo(5, 19, 'Juneteenth'); fijo(6, 4, 'Día de la Independencia'); enesimo(8, 1, 1, 'Día del Trabajo'); enesimo(9, 1, 2, 'Día de Colón'); fijo(10, 11, 'Día de los Veteranos'); enesimo(10, 4, 4, 'Acción de Gracias'); fijo(11, 25, 'Navidad');
  return r;
}
// La cita se guarda siempre en español, que es como la lee Cristina en el panel.
const claveCita = (d, h) => d.toLocaleDateString('es', { day: 'numeric', month: 'long' }) + ', ' + hora(h);
// Las citas guardadas antes de tener «dia» y «hora» se reconocen por su texto.
const ocupada = (d, h) => S.solicitudes.some(x => x.cita && (x.dia ? x.dia === iso(d) && +x.hora === h : x.cita === claveCita(d, h)));
const manana = () => { const d = fecha(new Date().toLocaleDateString('sv', { timeZone: 'America/New_York' })); d.setDate(d.getDate() + 1); return d; }; // con la fecha de Florida
const festivo = d => festivos(d.getFullYear())[iso(d)] || festivos(d.getFullYear() + 1)[iso(d)] || '';
// Horario de un día sin contar los cambios hechos en el calendario.
function normal(k, d) {
  const w = d.getDay(), [abre, cierra, si] = w === 6 ? [k.sabAbre, k.sabCierra, k.sabado] : w === 0 ? [k.domAbre, k.domCierra, k.domingo] : [k.abre, k.cierra, true], f = festivo(d), atiende = si && +cierra > +abre;
  return { abre, cierra, atiende, fiesta: f, abierto: atiende && !f, motivo: f || (atiende ? '' : 'Sin citas este día') };
}
// Horario definitivo: lo que diga el calendario manda sobre los días de la semana y los festivos.
function horario(k, d) {
  const n = normal(k, d), x = k.fechas[iso(d)]; if (!x) return n;
  return x.abierto ? { ...n, abre: x.abre, cierra: x.cierra, abierto: +x.cierra > +x.abre, motivo: +x.cierra > +x.abre ? '' : 'Cerrado', cambio: true } : { ...n, abierto: false, motivo: x.nota.trim() || 'Cerrado', cambio: true };
}
function dias(c) { // cuatro semanas completas, de lunes a domingo
  const m = manana(), d = new Date(m), r = []; d.setDate(d.getDate() - (d.getDay() + 6) % 7);
  const resto = Array.from({ length: 7 }, (_, i) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + i)).filter(x => x >= m); if (!resto.some(x => horario(c.dias, x).abierto)) d.setDate(d.getDate() + 7); // esta semana ya no quedan días
  for (let i = 0; i < 28; i++, d.setDate(d.getDate() + 1)) {
    const k = horario(c.dias, d), x = { f: iso(d), d: new Date(d), h: [], no: d < m ? 'Ya no disponible' : k.motivo };
    if (!x.no) { for (let h = +k.abre; h < +k.cierra; h++) if (!ocupada(x.d, h)) x.h.push(h); if (!x.h.length) x.no = 'Completo'; }
    if (d >= m && k.atiende && !k.abierto) x.cerrado = k.motivo; r.push(x);
  }
  return r;
}
function agenda(c) {
  const l = dias(c), dia = l.find(x => x.f === ui.dia && !x.no) || l.find(x => !x.no); if (ui.hora != null && (dia?.f !== ui.dia || !dia.h.includes(ui.hora))) ui.hora = null; // la hora elegida nunca pasa a otro día
  const m = x => fmt(x.d, { month: 'long' }), corto = d => fmt(d, { day: 'numeric', month: 'long' }), largo = d => fmt(d, { weekday: 'long', day: 'numeric', month: 'long' });
  const nombre = x => idioma === 'es' ? x : tiene(UI_EN, x) ? UI_EN[x] : T('Cerrado'), k = c.dias; // los días que añade Cristina solo tienen nombre en español
  const cierres = []; for (const x of l) if (x.cerrado) { const t = nombre(x.cerrado), u = cierres.at(-1); if (u && u.t === t && (x.d - u.b) / 864e5 < 1.5) u.b = x.d; else cierres.push({ t, a: x.d, b: x.d }); }
  const cerrados = cierres.map(x => (x.a === x.b ? corto(x.a) : T('{a} a {b}', { a: corto(x.a), b: corto(x.b) })) + (x.t === T('Cerrado') ? '' : ` (${esc(x.t)})`)).join(', ');
  const semana = +k.cierra > +k.abre ? T(k.sabado && k.domingo ? 'Citas de lunes a domingo.' : k.sabado ? 'Citas de lunes a sábado.' : k.domingo ? 'Citas de lunes a viernes y domingos.' : 'Citas de lunes a viernes.') : '';
  return `<section class="band book" id="cita"><div class="in two"><div><h2>${T('Reserva tu consulta gratuita')}</h2><p class="lead">${T('30 minutos con Cristina por Google Meet. Cuéntanos tu caso y sal con los siguientes pasos claros.')}</p>${foto(c.reserva.foto, c.reserva.fotoAlt, 'retrato', c.reserva)}</div>
<div class="card">${ui.hecho ? `<div class="done"><h3>${T('Cita de prueba registrada')}</h3><p>${T('{f}, hora de Florida. Esta es una versión de muestra: la reserva no se ha enviado.', { f: `${corto(fecha(ui.hecho[0]))}, ${hora(+ui.hecho[1])}` })}</p></div><button class="btn line" data-a="otra">${T('Hacer otra reserva')}</button>` : !dia ? `<p>${T('No hay horas disponibles. Escríbenos por WhatsApp.')}</p>` : `<div><p class="mes">${m(l[0]) === m(l[27]) ? m(l[0]) : T('{a} y {b}', { a: m(l[0]), b: m(l[27]) })}</p><div class="sem" aria-hidden="true">${l.slice(0, 7).map(x => `<span>${fmt(x.d, { weekday: 'short' })}</span>`).join('')}</div><div class="pick days" role="group" aria-label="${T('Día')}">${l.map(x => `<button data-a="dia" data-v="${x.f}" aria-pressed="${x === dia}" aria-label="${largo(x.d)}${x.no ? `, ${esc(nombre(x.no))}` : ''}"${x.no ? ` disabled title="${esc(nombre(x.no))}"` : ''}>${x.d.getDate()}</button>`).join('')}</div></div>
<p class="note semana">${semana}${cerrados ? ' ' + T('Días cerrados: {l}.', { l: cerrados }) : ''}</p>
<div class="pick hours" role="group" aria-label="${T('Hora')}, ${corto(dia.d)}"><p>${largo(dia.d)}</p>${dia.h.map(h => `<button data-a="hora" data-n="${h}" aria-pressed="${h === ui.hora}">${hora(h)}</button>`).join('')}</div><p class="note">${T('Hora de Florida (ET). Versión de muestra: las reservas todavía no se envían.')}</p>
<form class="fields" data-f="cita" data-dia="${dia.f}" data-c="${ui.hora == null ? '' : esc(claveCita(dia.d, ui.hora))}"><label>${T('Nombre')}<input id="c-nombre" name="nombre" required autocomplete="name"></label><label>${T('Teléfono')}<input id="c-tel" name="tel" type="tel" required autocomplete="tel"></label><label class="wide">${T('Correo')}<input id="c-correo" name="correo" type="email" required autocomplete="email"></label><button class="btn wide">${T('Reservar')}</button></form>`}</div></div></section>`;
}
const pie = c => { const k = c.contacto, h = c.dias, de = (a, b) => T('{a} a {b}', { a: hora(+a), b: hora(+b) }); return `<footer class="band foot" id="v-contacto"><div class="in"><div><p class="serif">${X('general', 'empresa')}</p><p>${esc(k.direccion)}</p></div><div>${[['tel1', k.florida], ['tel2', k.texas]].filter(x => digitos(x[1])).map(([n, t]) => `<b>${X('general', n)}</b>${tel(t)}`).join('<br><br>')}</div><div><b>${T('Horario')}</b>${T('Lunes a viernes')}<br>${+h.cierra > +h.abre ? de(h.abre, h.cierra) : T('Cerrado')}<br>${h.sabado && +h.sabCierra > +h.sabAbre ? `${T('Sábados')}<br>${de(h.sabAbre, h.sabCierra)}` : T('Sábados cerrado')}<br>${h.domingo && +h.domCierra > +h.domAbre ? `${T('Domingos')}<br>${de(h.domAbre, h.domCierra)}` : T('Domingos cerrado')}</div><div><b>${T('Escríbenos')}</b>${[k.correo.trim() && `<a href="mailto:${esc(k.correo.trim())}">${esc(k.correo)}</a>`, ...[['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['facebook', 'Facebook'], ['youtube', 'YouTube']].map(([r, n]) => enlace(k[r]) && `<a href="${enlace(k[r])}">${n}</a>`)].filter(Boolean).join('<br>')}</div><p class="legal">© ${new Date().getFullYear()} ${X('general', 'legal')}. ${T('Versión de muestra en revisión.')}</p></div></footer>`; };

const cab = (t, l) => `<section class="band path cab"><div class="in"><h1>${t}</h1><p class="lead">${l}</p></div></section>`;
const valores = (t, h = 'h3') => `<div class="values">${partes(t).map(([a, b]) => `<div><${h}>${esc(a)}</${h}><p>${esc(b)}</p></div>`).join('')}</div>`;
const CUERPO = {
  inicio: c => heroe(c) + situaciones(c) + servicios(c) + camino(c) + fechas(c) + cristina(c) + blogInicio(c) + preguntas(c) + recibe(c) + agenda(c),
  servicios: c => cab(X('paginas', 'servTitulo'), T('Servicios contables integrales para empresarios, emprendedores y particulares en Estados Unidos.')) + `<section class="band"><ul class="in list">${visibles(c.servicios).map(s => `<li>${foto(s.foto, '', 'sube', s) || '<div></div>'}<div><h2><a href="#servicio-${esc(s.id)}">${esc(s.nombre)}</a></h2><p class="lead">${esc(s.resumen)}</p>${puntos(s.puntos, 4)}<a class="btn line" href="#servicio-${esc(s.id)}">${T('Ver pasos y documentos')}</a></div></li>`).join('')}</ul></section>` + recibe(c) + agenda(c),
  nosotros: c => `<section class="nos"><div class="in"><div class="t"><h1>${T('Simplificamos tus procesos contables')}</h1><p class="lead">${T('Te ayudamos a alcanzar tus metas con eficiencia, precisión y tranquilidad.')}</p><a class="btn" href="#cita">${T('Hablar con Cristina')}</a></div>${url(c.nosotros.foto) ? `<img src="${url(c.nosotros.foto)}" alt="${esc(c.nosotros.fotoAlt)}">` : ''}</div></section>
<section class="band" id="v-mision"><div class="in mision">${foto(c.nosotros.misionFoto, '', 'sube', c.nosotros, 'misionFoto')}${valores(c.nosotros.mision, 'h2')}</div></section><section class="band" id="v-valores" style="padding-top:0"><div class="in"><h2>${T('Cómo trabajamos contigo')}</h2><div style="height:36px"></div>${valores(c.nosotros.valores)}</div></section>` + cristina(c) + agenda(c),
  blog: c => cab(X('paginas', 'blogTitulo'), T('Guías para declarar, abrir y mantener tu empresa.')) + listaBlog(c) + recibe(c),
  lista: paginaLista,
  contacto: c => cab(T('Contáctanos'), T('Nos encanta saber de ti. Escríbenos o reserva una hora.')) + `<section class="band"><div class="in two"><div><h2>${T('Déjanos tu mensaje')}</h2><p class="lead">${T('No incluyas tu número de Seguro Social ni documentos fiscales en este formulario.')}</p><p class="note" style="margin-top:14px">${T('Versión de muestra: los mensajes todavía no se envían.')}</p></div><form class="fields" data-f="mensaje"><label>${T('Nombre')}<input id="m-nombre" name="nombre" required autocomplete="name"></label><label>${T('Teléfono')}<input id="m-tel" name="tel" type="tel" required autocomplete="tel"></label><label class="wide">${T('Correo')}<input id="m-correo" name="correo" type="email" required autocomplete="email"></label><label class="wide">${T('Mensaje')}<textarea id="m-texto" name="texto" rows="5" required></textarea></label><button class="btn wide">${T('Enviar mensaje')}</button></form></div></section>` + agenda(c)
};
const marca = c => `--deep:${/^#[0-9a-f]{6}$/i.test(c.colores.principal) ? c.colores.principal : '#17424f'};--rust:${/^#[0-9a-f]{6}$/i.test(c.colores.acento) ? c.colores.acento : '#97594a'}`;
const DETALLE = { post: ['blog', articulo], servicio: ['servicios', servicio] };
const esPagina = p => tiene(CUERPO, p) || p.includes('-') && tiene(DETALLE, p.split('-')[0]);
function sitio(c, p) { c = trad(c); const i = p.indexOf('-'), d = !tiene(CUERPO, p) && DETALLE[p.slice(0, i)]; return `<div class="site" lang="${idioma}" style="${marca(c)}">${cabecera(c, d ? d[0] : p)}<main>${d ? d[1](c, p.slice(i + 1)) : CUERPO[p](c)}</main>${pie(c)}</div>`; }
