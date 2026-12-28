// Lee el archivo HTML de un blog y se queda solo con el contenido: los colores, las letras y los scripts del archivo se descartan.
// Devuelve el artículo con el formato de texto del panel (ver rico() en web.js) y la lista de lo que conviene revisar.
const FUERA = 'script,style,noscript,template,nav,svg,button,form,iframe,object,embed,video,audio,canvas,link,meta,[hidden],[style*="display:none"],[style*="display: none"]';
const BLOQUE = 'address,article,aside,blockquote,div,dl,dt,dd,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,li,main,ol,p,section,table,ul';
async function textoDe(archivo) { // los archivos antiguos o hechos con Word pueden no venir en UTF-8
  const b = await archivo.arrayBuffer(); try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch { return new TextDecoder('windows-1252').decode(b); }
}
function leerBlog(html, nombre = '') {
  const doc = new DOMParser().parseFromString(html, 'text/html'), avisos = [], junta = t => t.replace(/[^\S\n]+/g, ' ').trim(), plano = e => junta(e.textContent.replace(/\n/g, ' '));
  const meta = junta(doc.querySelector('meta[name="description"]')?.content || ''), pestana = junta(doc.title); doc.querySelectorAll(FUERA).forEach(e => e.remove());
  const raiz = doc.body, imgs = [...raiz.querySelectorAll('img')], hoja = e => !e.querySelector(BLOQUE);
  // La franja de borrador no forma parte del artículo.
  for (const e of raiz.querySelectorAll('div,p,span,header,aside')) if (hoja(e) && plano(e).length < 90 && /^borrador\b|\bno publicado$/i.test(plano(e))) e.remove();
  const h1 = raiz.querySelector('h1') || raiz.querySelector('h2'), titulo = h1 && plano(h1) || pestana || junta(nombre.replace(/\.html?$/i, '').replace(/[-_]+/g, ' ')); h1?.remove();
  const firma = [...raiz.querySelectorAll('p,div,span,address')].find(e => hoja(e) && plano(e).length < 120 && /^[Pp]or:? +\p{Lu}/u.test(plano(e)) && (/\b(by|autor|author|byline|firma)\b/i.test(e.className) || /[·|]|contenido informativo/i.test(plano(e))));
  const autor = firma ? plano(firma).replace(/^por:? +/i, '').split(/ *[·|] */)[0] : ''; firma?.remove();
  const portada = imgs.map(i => i.getAttribute('src') || '').find(s => /^(data:image\/(png|jpe?g|webp|gif)|https:\/\/)/i.test(s)) || '';
  if (!portada) avisos.push(imgs.length ? 'La portada no viene dentro del archivo. Súbela en «Foto».' : 'El archivo no trae portada. Súbela en «Foto».');
  if (portada && imgs.length > 1) avisos.push(`El archivo trae ${imgs.length} imágenes. Solo se usa la primera, como portada.`);

  const esWa = a => /^https?:\/\/(wa\.me|(api\.|www\.)?whatsapp\.com)\//i.test(a.getAttribute('href') || ''), numeros = new Set();
  const enLinea = n => {
    if (n.nodeType === 3) return n.data.replace(/\s+/g, ' '); if (n.nodeType !== 1) return ''; if (n.tagName === 'BR') return '\n';
    const t = [...n.childNodes].map(enLinea).join(''), s = t.trim(); if (!s) return t;
    if (/^(B|STRONG)$/.test(n.tagName) && !s.includes('\n')) return t.replace(s, () => `**${s.replace(/\*\*/g, '')}**`);
    if (n.tagName === 'A' && !s.includes('\n')) { const u = (n.getAttribute('href') || '').trim(); if (/^https?:\/\/[^\s()]+$/i.test(u) && !esWa(n)) return t.replace(s, () => `[${s.replace(/\*\*/g, '').replace(/[[\]]/g, '')}](${u})`); }
    return t;
  };
  const limpia = t => junta(t).replace(/\*\*\*\*/g, '').replace(/ *\n */g, '\n'), una = e => limpia(enLinea(e)).replace(/\n/g, ' ');
  const sal = [], pon = (tipo, t) => { if (t) sal.push([tipo, t]); };
  const parrafo = (t, e) => {
    const s = limpia(t); if (!s) return; const l = s.replace(/\*\*/g, ''), cls = e?.className || '';
    if (/\b(note|nota|disclaimer|aviso)\b/i.test(cls) || l.length < 400 && /no (sustituye|reemplaza|constituye)/i.test(l) && /informa|asesor/i.test(l)) return pon('nota', '[nota] ' + s.replace(/\n/g, ' '));
    for (const x of s.split('\n')) pon('p', x.trim());
  };
  const recorre = caja => {
    let suelto = []; const suelta = () => { parrafo(suelto.map(enLinea).join(''), caja); suelto = []; };
    for (const n of caja.childNodes) {
      if (n.nodeType !== 1) { if (n.nodeType === 3) suelto.push(n); continue; }
      const g = n.tagName, wsp = g === 'A' ? n : /^(P|DIV)$/.test(g) && n.children.length === 1 && n.firstElementChild.tagName === 'A' && plano(n) === plano(n.firstElementChild) ? n.firstElementChild : null;
      if (wsp && esWa(wsp) && (g !== 'A' || !junta(suelto.map(x => x.textContent).join('')))) { suelta(); const d = digitos(wsp.getAttribute('href').split(/[?&](?!phone)/)[0]); if (d) numeros.add(d); pon('wa', '[whatsapp] ' + (plano(wsp) || 'Escribir por WhatsApp')); continue; }
      if (!n.matches(BLOQUE) && hoja(n)) { suelto.push(n); continue; }
      suelta();
      if (/^H[12]$/.test(g)) pon('h', '## ' + plano(n)); else if (/^H[3-6]$/.test(g)) pon('p', plano(n) && `**${plano(n)}**`);
      else if (g === 'UL' || g === 'OL') lista1(n);
      else if (g === 'TABLE') for (const f of n.rows) { const c = [...f.cells].map(x => una(x).replace(/\|/g, '/')).map((t, i) => t && f.cells[i].tagName === 'TH' && !t.includes('**') ? `**${t}**` : t); if (c.some(Boolean)) c.length > 1 ? pon('t', `| ${c.join(' | ')} |`) : pon('p', c[0]); }
      else if (g === 'BLOCKQUOTE') pon('ojo', una(n) && '> ' + una(n));
      else if (hoja(n)) parrafo(enLinea(n), n); else recorre(n);
    }
    suelta();
  };
  const lista1 = l => { let k = 0; for (const li of l.children) { if (li.matches('ul,ol')) { lista1(li); continue; } const sub = [...li.querySelectorAll('ul,ol')].filter(x => x.parentElement.closest('li') === li); sub.forEach(x => x.remove()); k++; const t = una(li); pon('li', t && '- ' + (l.tagName === 'OL' ? `**${k}.** ` : '') + t); sub.forEach(lista1); } };
  recorre(raiz);

  const cuerpo = sal.map(([tipo, t], i) => (i ? ['li', 't'].includes(tipo) && sal[i - 1][0] === tipo || sal[i - 1][0] === 'h' ? '\n' : '\n\n' : '') + t).join('');
  const primero = (sal.find(x => x[0] === 'p')?.[1] || '').replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'); let texto = meta;
  if (!texto) for (const f of primero.match(/[^.!?]+(?:[.!?]+(?!\s|$)[^.!?]*)*[.!?]*/g) || []) { if (texto && (texto + f).length > 170) break; texto += f; }
  texto = junta(texto); if (texto.length > 220) texto = texto.slice(0, 217).replace(/\s+\S*$/, '') + '…';
  return { titulo, autor, portada, texto, cuerpo, avisos, numeros: [...numeros] };
}
