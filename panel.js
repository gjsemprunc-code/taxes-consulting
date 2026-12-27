// Panel administrativo, rutas y eventos.
const horas = Array.from({ length: 15 }, (_, i) => [String(i + 6), hora(i + 6)]);
const SEC = {
  resumen: { t: 'Resumen' }, solicitudes: { t: 'Solicitudes' }, suscritos: { t: 'Boletín' },
  portada: { t: 'Portada', pag: 'inicio', campos: [['titulo', 'Título principal', 'area'], ['texto', 'Texto', 'area'], ['boton', 'Texto del botón'], ['foto', 'Foto principal', 'foto'], ['cita', 'Frase de Cristina', 'area'], [['casos', 'Casos'], ['clientes', 'Clientes'], ['consultas', 'Consultas']]] },
  situaciones: { t: 'Situaciones', pag: 'inicio', ver: 'situaciones', uno: 'situación', nombre: 'texto', campos: [['texto', 'Situación', '', 'Como lo diría un cliente'], ['detalle', 'Explicación corta', 'area'], ['servicio', 'Servicio al que lleva', 'servicio']] },
  servicios: { t: 'Servicios', ruta: 'servicio-', uno: 'servicio', nombre: 'nombre', campos: [['nombre', 'Nombre'], ['foto', 'Foto', 'foto'], ['resumen', 'Resumen', 'area'], ['puntos', 'Qué incluye', 'area', 'Una línea por punto'], ['pasos', 'Pasos', 'area', 'Una línea por paso, así: Registro: qué se hace'], ['documentos', 'Documentos necesarios', 'area', 'Una línea por documento'], ['dudas', 'Preguntas del servicio', 'area', 'Pregunta en una línea y respuesta en la siguiente. Deja una línea vacía entre preguntas']] },
  blog: { t: 'Blog', ruta: 'post-', uno: 'artículo', nombre: 'titulo', nota: 'El primero de la lista es el artículo destacado. Muévelo con las flechas.', campos: [['titulo', 'Título', 'area'], ['foto', 'Foto', 'foto'], ['categoria', 'Tema', 'tema', 'Elige uno o escribe uno nuevo'], [['fecha', 'Publicado', 'date'], ['actualizado', 'Actualizado', 'date']], ['texto', 'Resumen', 'area'], ['cuerpo', 'Artículo', 'area', 'Empieza la línea con ## para un subtítulo, con - para una lista y con > para una nota destacada']] },
  lista: { t: 'Lista de documentos', pag: 'lista', campos: [['titulo', 'Título', 'area'], ['texto', 'Introducción', 'area'], ['grupos', 'Documentos', 'area', 'Empieza la línea con ## para un grupo y con - para un documento. El PDF se crea con este texto']] },
  preguntas: { t: 'Preguntas', pag: 'inicio', ver: 'preguntas', uno: 'pregunta', nombre: 'pregunta', campos: [['pregunta', 'Pregunta', 'area'], ['respuesta', 'Respuesta', 'area']] },
  fechas: { t: 'Fechas fiscales', pag: 'inicio', ver: 'fechas', uno: 'fecha', nombre: 'nombre', campos: [['nombre', 'Qué vence'], ['quien', 'A quién afecta'], ['fecha', 'Fecha límite', 'date']] },
  contacto: { t: 'Contacto y horario', pag: 'inicio', ver: 'contacto', campos: [[['florida', 'Teléfono Florida'], ['texas', 'Teléfono Texas']], ['correo', 'Correo'], ['direccion', 'Dirección', 'area'], [['abre', 'Lunes a viernes, abre', 'hora'], ['cierra', 'Cierra', 'hora']], [['sabAbre', 'Sábados, abre', 'hora', 'Solo informa del horario. No se dan citas en sábado.'], ['sabCierra', 'Cierra', 'hora']], ['cerrados', 'Otros días sin citas', 'area', 'Uno por línea, con día/mes/año. Ejemplo: 24/12/2027 Nochebuena. Los fines de semana y los festivos federales ya están cerrados.'], ['instagram', 'Instagram'], ['tiktok', 'TikTok']] },
  colores: { t: 'Colores', pag: 'inicio', campos: [['principal', 'Color principal', 'color', 'Fondos oscuros y títulos'], ['acento', 'Color de botones', 'color', 'Usa tonos oscuros: el texto del botón es blanco']] },
  versiones: { t: 'Versiones' }
};
const EN = { portada: ['titulo', 'texto', 'boton', 'cita'], situaciones: ['texto', 'detalle'], servicios: ['nombre', 'resumen', 'puntos', 'pasos', 'documentos', 'dudas'], blog: ['titulo', 'categoria', 'texto', 'cuerpo'], lista: ['titulo', 'texto', 'grupos'], preguntas: ['pregunta', 'respuesta'], fechas: ['nombre', 'quien'] }; // campos con versión en inglés
const faltan = (s, x) => EN[s].filter(k => String(x[k] ?? '').trim() && !String(x.en?.[k] ?? '').trim()).length;
const pan = { en: false, sec: 'resumen', sel: {}, movil: false, deshacer: [], ver: false };
const pendiente = () => JSON.stringify(S.borrador) !== JSON.stringify(S.publicado);
const nuevas = () => S.solicitudes.filter(x => x.estado === 'Nueva').length;
const recordar = () => { pan.deshacer.push(JSON.stringify(S.borrador)); if (pan.deshacer.length > 40) pan.deshacer.shift(); };

function campo(base, obj, [k, t, tipo, ayuda]) {
  const id = `e-${base}-${k}`.replace(/\./g, '-'), a = `id="${id}" data-p="${base}.${k}"`, v = obj[k] ?? '', op = (l) => `<select ${a}>${l.map(([x, y]) => `<option value="${esc(x)}"${x === v ? ' selected' : ''}>${esc(y)}</option>`).join('')}</select>`;
  const c = tipo === 'area' ? `<textarea ${a} rows="${Math.min(k === 'cuerpo' || k === 'grupos' ? 20 : 9, Math.max(2, Math.ceil(v.length / 60) + v.split('\n').length - 1))}">${esc(v)}</textarea>`
    : tipo === 'hora' ? op(horas)
      : tipo === 'servicio' ? op(S.borrador.servicios.map(s => [s.id, s.nombre]))
        : tipo === 'tema' ? `<input ${a} list="temas" value="${esc(v)}"><datalist id="temas">${[...new Set(S.borrador.blog.map(p => base.endsWith('.en') ? p.en?.categoria : p.categoria).filter(Boolean))].map(x => `<option value="${esc(x)}">`).join('')}</datalist>`
      : tipo === 'foto' ? ''
        : `<input ${a} type="${tipo || 'text'}" value="${esc(v)}">`;
  if (tipo === 'foto') { const p = `${base}.${k}`, propias = v.startsWith('foto:') ? [v] : []; return `<fieldset class="fot"><legend>${t}</legend>${url(v) ? `<img src="${url(v)}" alt="Foto actual">` : '<p>Sin foto</p>'}<label for="${id}">Subir una foto<input id="${id}" type="file" accept="image/jpeg,image/png,image/webp" data-foto="${p}"></label><details${pan.fotos ? ' open' : ''}><summary>Elegir una foto de la web</summary><div>${[...propias, ...FOTOS].map(f => `<button type="button" data-a="usarfoto" data-p2="${p}" data-v="${f}" aria-pressed="${f === v}" aria-label="${esc(f.replace(/^img\/|\.jpg$/g, '').replace('-', ' '))}"><img src="${url(f)}" alt="" loading="lazy"></button>`).join('')}</div></details></fieldset>`; }
  return `<label for="${id}">${t}${c}${ayuda ? `<small>${ayuda}</small>` : ''}</label>`;
}
const campos = (base, obj, l) => l.map(f => Array.isArray(f[0]) ? `<div class="r">${f.map(x => campo(base, obj, x)).join('')}</div>` : campo(base, obj, f)).join('');
const camposEn = (base, x, s) => SEC[s].campos.filter(f => EN[s].includes(f[0])).map(f => campo(`${base}.en`, x.en ??= {}, f) + (String(x[f[0]] ?? '').trim() ? `<details class="orig"><summary>Ver en español</summary><p>${esc(x[f[0]])}</p></details>` : '')).join('');
const pestanas = s => EN[s] ? `<div class="lang"><div role="group" aria-label="Idioma que editas"><button data-a="editar" data-n="0" aria-pressed="${!pan.en}">Español</button><button data-a="editar" data-n="1" aria-pressed="${pan.en}">Inglés</button></div><p>${pan.en ? 'Lo que dejes vacío se verá en español. Fotos, fechas y orden son los mismos en los dos idiomas.' : 'Si cambias un texto, revisa también su versión en inglés.'}</p></div>` : '';
function editor(s) {
  const d = SEC[s], v = S.borrador[s]; const en = pan.en && EN[s]; if (!d.uno) return `${pestanas(s)}<div class="form">${en ? camposEn(s, v, s) : campos(s, v, d.campos)}</div>`;
  let i = v.findIndex(x => x.id === pan.sel[s]); if (i < 0) i = 0; const x = v[i]; pan.sel[s] = x?.id;
  return `${pestanas(s)}${d.nota ? `<p class="lead2" style="margin-top:0">${d.nota}</p>` : ''}<ul class="rows">${v.map((y, n) => `<li class="${n === i ? 'on' : ''}"><button class="n" data-a="elegir" data-n="${n}"><span data-t="${s}.${n}">${esc(en && y.en?.[d.nombre] || y[d.nombre]) || 'Sin nombre'}</span>${y.visible ? '' : `<small>${s === 'blog' ? 'Borrador' : 'Oculto'}</small>`}${faltan(s, y) ? '<small>Falta traducir al inglés</small>' : ''}</button><button class="mv" data-a="subir" data-n="${n}" aria-label="Subir"${n ? '' : ' disabled'}>↑</button><button class="mv" data-a="bajar" data-n="${n}" aria-label="Bajar"${n < v.length - 1 ? '' : ' disabled'}>↓</button></li>`).join('')}<li style="border:0;background:none"><button class="b" data-a="nuevo">Añadir ${d.uno}</button></li></ul>
${x ? `<div class="form edit">${en ? camposEn(`${s}.${i}`, x, s) : campos(`${s}.${i}`, x, d.campos)}<label class="chk"><input type="checkbox" id="e-vis" data-p="${s}.${i}.visible"${x.visible ? ' checked' : ''}>${s === 'blog' ? 'Listo para publicar' : 'Mostrar en la web'}</label><div><button class="b bad" data-a="borrar" data-n="${i}">Eliminar</button></div></div>` : ''}`;
}
const buzon = () => `<p class="lead2">Llegan aquí los mensajes y las citas de la web. Las tres primeras personas son ejemplos.</p><ul class="inbox">${S.solicitudes.map(l => `<li><div class="h"><b>${esc(l.nombre)}</b>${l.cita ? `<span class="tag">Cita: ${esc(l.cita)}</span>` : ''}${l.idioma === 'en' ? '<span class="tag">Escribió en inglés</span>' : ''}<span>${esc(l.hace)}</span></div><p>${esc(l.texto)}</p><p>${tel(l.tel)} &nbsp; <a href="mailto:${esc(l.correo)}">${esc(l.correo)}</a></p><div class="f"><select id="l-${esc(l.id)}" data-lead="${esc(l.id)}" aria-label="Estado de ${esc(l.nombre)}">${['Nueva', 'Contactada', 'Cerrada'].map(e => `<option${e === l.estado ? ' selected' : ''}>${e}</option>`).join('')}</select><a class="b" href="https://wa.me/${digitos(l.tel)}">WhatsApp</a></div></li>`).join('')}</ul>`;
const suscritos = () => `<p class="lead2">Personas que se apuntaron en la web. En la versión final se conectan con el servicio que envía los correos.</p>${S.suscritos.length ? `<ul class="rows">${S.suscritos.map((x, i) => `<li><span class="n">${esc(x.correo)}<small>${esc(x.t)}${x.idioma === 'en' ? ', en inglés' : ''}</small></span><button class="mv" style="width:auto;padding:0 16px;font-size:15px" data-a="baja" data-n="${i}">Dar de baja</button></li>`).join('')}</ul><button class="b" data-a="csv">Descargar para Excel (CSV)</button>` : '<p>Todavía no hay suscripciones. Prueba el formulario del blog y aparecerá aquí.</p>'}`;
const resumen = () => `<div class="stat"><a href="#panel-solicitudes"><b>${nuevas()}</b>solicitudes nuevas</a><a href="#panel-blog"><b>${S.borrador.blog.filter(x => !x.visible).length}</b>artículos en borrador</a><a href="#panel-suscritos"><b>${S.suscritos.length}</b>suscriptores del boletín</a></div>
<h2>Accesos rápidos</h2><ul class="rows">${[['portada', 'Cambiar la portada', 'Título, textos, foto y cifras.'], ['blog', 'Terminar un artículo', 'Hay borradores que todavía no se ven en la web.'], ['servicios', 'Editar un servicio', 'Foto, pasos, documentos y preguntas.'], ['fechas', 'Actualizar las fechas fiscales', 'Las próximas cinco aparecen en la portada.'], ['contacto', 'Revisar teléfonos y horario', 'Un solo cambio actualiza toda la web.']].map(([h, a, b]) => `<li><a class="n" style="text-decoration:none" href="#panel-${h}">${a}<small>${b}</small></a></li>`).join('')}</ul>`;
const versiones = () => S.versiones.length ? `<p class="lead2">Restaurar carga la versión como borrador. La web cambia cuando pulses Publicar.</p><ul class="rows">${S.versiones.map((v, i) => `<li><span class="n">${esc(v.t)}<small>${i ? '' : 'Es la que se ve ahora en la web'}</small></span><button class="mv" style="width:auto;padding:0 16px;font-size:15px" data-a="restaurar" data-n="${i}">Restaurar</button></li>`).join('')}</ul><button class="b" data-a="original">Volver al contenido inicial</button>` : '<p class="lead2">Todavía no has publicado cambios. Edita algo, pulsa Publicar y aparecerá aquí.</p>';

function estado() { const p = pendiente(), e = $('#est'); if (!e) return; e.textContent = p ? 'Hay cambios sin publicar' : 'Todo publicado'; e.classList.toggle('on', p); $('#pub').disabled = !p; $('#des').disabled = !pan.deshacer.length; }
function previa(ir) {
  const m = $('#marco'); if (!m) return; const y = m.scrollTop, d = SEC[pan.sec], w = pan.movil ? 390 : 1180;
  ui.todo = true; idioma = pan.en && EN[pan.sec] ? 'en' : 'es'; m.innerHTML = sitio(S.borrador, d.ruta ? d.ruta + pan.sel[pan.sec] : d.pag); ui.todo = false; idioma = 'es'; const s = m.firstChild; s.inert = true; s.style.width = w + 'px';
  s.style.zoom = Math.min(1, (m.clientWidth - 32) / w);
  if (ir) { const o = d.ver && $('#v-' + d.ver, s); m.scrollTop = o ? o.getBoundingClientRect().top - m.getBoundingClientRect().top + m.scrollTop - 10 : 0; } else m.scrollTop = y;
}
function panel(ir) {
  const s = pan.sec, d = SEC[s], y = ir ? 0 : ($('.body')?.scrollTop || 0), sx = $('.side')?.scrollLeft || 0;
  const cuerpo = { resumen, solicitudes: buzon, suscritos, versiones }[s];
  $('#app').innerHTML = `<div class="pan${pan.ver ? ' ver' : ''}"><nav class="side" aria-label="Panel"><img src="img/logo.png" alt="CPirela Taxes & Consulting">${Object.entries(SEC).map(([k, x]) => `<a href="#panel-${k}"${k === s ? ' aria-current="page"' : ''}>${x.t}${k === 'solicitudes' && nuevas() ? `<i>${nuevas()}</i>` : ''}</a>`).join('')}</nav>
<div class="work"><div class="bar"><h1>${d.t}</h1><span class="st" id="est" role="status"></span>${d.campos ? `<button class="b solo" data-a="ver">${pan.ver ? 'Editar' : 'Vista previa'}</button>` : ''}<a class="b" href="index.html" target="_blank">Ver la web</a><button class="b" id="des" data-a="deshacer">Deshacer</button><button class="b go" id="pub" data-a="publicar">Publicar</button></div>
${cuerpo ? `<div class="body">${cuerpo()}</div>` : `<div class="split"><div class="body">${editor(s)}</div><div class="pv"><div class="pvb"><span>Vista previa del borrador</span><button data-a="disp" data-n="0" aria-pressed="${!pan.movil}">Ordenador</button><button data-a="disp" data-n="1" aria-pressed="${pan.movil}">Móvil</button></div><div id="marco"></div></div></div>`}</div></div>`;
  $('.body').scrollTop = y; const nav = $('.side'), act = $('[aria-current]', nav); nav.scrollLeft = sx; if (ir && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = act.offsetLeft - 60;
  estado(); previa(ir);
}

function ruta() {
  let h = decodeURIComponent(location.hash.slice(1)) || 'inicio';
  if ('panel' in document.body.dataset) { const s = h.slice(6); pan.sec = SEC[s] ? s : 'resumen'; pan.ver = false; scrollTo(0, 0); return panel(true); }
  if (h === 'cita') { if (!$('#app>.site #cita')) web('inicio'); $('#cita').scrollIntoView(); return; }
  web(esPagina(h) ? h : 'inicio'); scrollTo({ top: 0, behavior: 'instant' });
}
function web(p) { web.p = p; document.documentElement.lang = idioma; const c = pub(), id = p.slice(p.indexOf('-') + 1); document.title = (p.startsWith('post-') ? buscar(c.blog, id)?.titulo ?? T('Artículo no disponible') : p.startsWith('servicio-') ? buscar(c.servicios, id)?.nombre ?? T('Servicio no disponible') : p === 'lista' ? c.lista.titulo : T(PAGS.find(x => x[0] === p)?.[1] ?? '')) + ' | CPirela Taxes'; $('#app').innerHTML = sitio(S.publicado, p) + `<a class="btn wa" href="${wa(S.publicado)}">WhatsApp</a>`; }
const cambiar = (sel, html) => { const e = $(sel); if (e) e.outerHTML = html; };
function rehacerAgenda() { const v = [...document.querySelectorAll('#cita input')].map(e => [e.id, e.value]); cambiar('#app #cita', agenda(pub())); for (const [i, x] of v) { const e = document.getElementById(i); if (e) e.value = x; } }

const poner = (p, v) => { const k = p.split('.'), u = k.pop(); k.reduce((x, y) => x[y], S.borrador)[u] = v; };
const lista = () => S.borrador[pan.sec];
const ACC = {
  ir(b, n) { const e = $('#p-' + n); e.scrollIntoView(); e.focus({ preventScroll: true }); },
  cat(b) { ui.cat = b.dataset.v; cambiar('#app #v-lista', listaBlog(pub())); $('.cats [aria-pressed=true]').focus({ preventScroll: true }); },
  pdf() { descargar(pdfLista(pub()), T('lista-de-documentos.pdf')); aviso(T('Descargando la lista en PDF.')); },
  csv() { descargar(new Blob(['\ufeffCorreo;Fecha;Idioma\n' + S.suscritos.map(x => `${x.correo.replace(/^[=+\-@]/, "'$&")};${x.t};${x.idioma === 'en' ? 'Inglés' : 'Español'}`).join('\n')], { type: 'text/csv' }), 'suscriptores.csv'); },
  baja(b, n) { S.suscritos.splice(n, 1); guardar(); panel(); aviso('Suscripción eliminada.'); },
  usarfoto(b) { recordar(); poner(b.dataset.p2, b.dataset.v); pan.fotos = true; guardar(); panel(); },
  idioma(b) { // cambia el idioma sin recargar: conserva la página, la posición y lo escrito
    idioma = b.dataset.v; ui.cat = ''; try { localStorage.setItem('cpirela-idioma', idioma); } catch { } const f = formularios(), y = scrollY, u = new URL(location.href); u.searchParams.set('lang', idioma); history.replaceState(null, '', u);
    web(web.p); for (const [i, v] of f) { const e = document.getElementById(i); if (e) e.value = v; } scrollTo({ top: y, behavior: 'instant' }); $(`.idi [data-v="${idioma}"]`).focus({ preventScroll: true });
  },
  menu(b) { const o = b.closest('.top').classList.toggle('open'); b.setAttribute('aria-expanded', o); },
  servicio(b, n) { ui.servicio = n; cambiar('#app #v-servicios', servicios(pub())); $(`.tabs [data-n="${n}"]`).focus({ preventScroll: true }); },
  dia(b) { ui.dia = b.dataset.v; ui.hora = null; rehacerAgenda(); $(`.days [data-v="${ui.dia}"]`)?.focus({ preventScroll: true }); },
  hora(b, n) { ui.hora = n; rehacerAgenda(); $(`.hours [data-n="${n}"]`)?.focus({ preventScroll: true }); },
  otra() { ui.hecho = null; ui.hora = null; rehacerAgenda(); },
  elegir(b, n) { pan.sel[pan.sec] = lista()[n].id; panel(); $('.edit')?.scrollIntoView({ block: 'nearest' }); previa(true); },
  mover(n, k) { recordar(); const l = lista(), [x] = l.splice(n, 1); l.splice(n + k, 0, x); pan.sel[pan.sec] = x.id; guardar(); panel(); },
  subir(b, n) { ACC.mover(n, -1); }, bajar(b, n) { ACC.mover(n, 1); },
  nuevo() { recordar(); pan.en = false; const d = SEC[pan.sec], x = { id: 'n' + Date.now().toString(36), visible: pan.sec !== 'blog', en: {} }; for (const [k, , t] of d.campos.flatMap(f => Array.isArray(f[0]) ? f : [f])) x[k] = t === 'date' ? (pan.sec === 'blog' ? new Date().toLocaleDateString('sv') : '2027-06-15') : t === 'servicio' ? S.borrador.servicios[0]?.id || '' : ''; x[d.nombre] = `Nuevo: ${d.uno}`; lista().push(x); pan.sel[pan.sec] = x.id; guardar(); panel(); previa(true); const e = $('.edit textarea,.edit input'); e.scrollIntoView({ block: 'center' }); e.focus(); e.select(); },
  borrar(b, n) { recordar(); lista().splice(n, 1); guardar(); panel(); aviso('Eliminado del borrador. Puedes deshacerlo.'); },
  deshacer() { const x = pan.deshacer.pop(); if (!x) return; S.borrador = JSON.parse(x); guardar(); panel(); },
  publicar() { S.publicado = copia(S.borrador); S.versiones.unshift({ t: new Date().toLocaleString('es', { dateStyle: 'long', timeStyle: 'short' }), c: copia(S.borrador) }); S.versiones.length = Math.min(8, S.versiones.length); guardar(); panel(); aviso('Publicado. Pulsa Ver la web para comprobarlo.'); },
  restaurar(b, n) { recordar(); S.borrador = copia(S.versiones[n].c); guardar(); panel(); aviso('Versión cargada como borrador.'); },
  original() { recordar(); S.borrador = copia(INICIAL); guardar(); panel(); aviso('Contenido inicial cargado como borrador.'); },
  disp(b, n) { pan.movil = !!n; for (const x of document.querySelectorAll('.pvb button')) x.setAttribute('aria-pressed', x === b); previa(true); },
  editar(b, n) { pan.en = !!n; panel(); $(`.lang [data-n="${n}"]`).focus({ preventScroll: true }); },
  ver() { pan.ver = !pan.ver; panel(); previa(true); }
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (a) { $('.top.open')?.classList.remove('open'); if (a.hash === location.hash) { e.preventDefault(); ruta(); } }
  const b = e.target.closest('[data-a]'); if (b) ACC[b.dataset.a](b, +b.dataset.n);
});
let antes = null, espera;
document.addEventListener('focusin', e => { antes = e.target.dataset?.p ? JSON.stringify(S.borrador) : null; });
document.addEventListener('input', e => {
  const t = e.target, p = t.dataset.p; if (!p) return; const k = p.split('.'), u = k.pop(), o = k.reduce((x, y) => x[y], S.borrador);
  if (antes) { pan.deshacer.push(antes); antes = null; }
  o[u] = t.type === 'checkbox' ? t.checked : t.value; const d = SEC[k[0]], n = k.filter(x => x !== 'en').join('.'); if (d.uno && u === d.nombre) $(`[data-t="${n}"]`).textContent = t.value || n.split('.').reduce((x, y) => x[y], S.borrador)[u] || 'Sin nombre';
  estado(); clearTimeout(espera); espera = setTimeout(() => { guardar(); previa(); }, 120);
});
document.addEventListener('change', e => {
  const t = e.target; if (t.dataset.p) { antes = JSON.stringify(S.borrador); if (t.type === 'checkbox') { guardar(); panel(); } }
  if (t.dataset.lead) { S.solicitudes.find(x => x.id === t.dataset.lead).estado = t.value; guardar(); panel(); }
  if (t.dataset.foto && t.files[0]) {
    const im = new Image(), u = URL.createObjectURL(t.files[0]);
    im.onload = () => { const r = Math.min(1, 1100 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * r; c.height = im.height * r; const g = c.getContext('2d'); g.fillStyle = '#a9c9d2'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); const n = Date.now().toString(36); S.fotos[n] = c.toDataURL('image/jpeg', .82); recordar(); poner(t.dataset.foto, 'foto:' + n); if (!guardar()) { ACC.deshacer(); delete S.fotos[n]; guardar(); return; } panel(); aviso('Foto cambiada en el borrador.'); };
    im.onerror = () => { URL.revokeObjectURL(u); aviso('No se pudo leer esa imagen. Prueba con JPG o PNG.'); }; im.src = u;
  }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, v = Object.fromEntries(new FormData(f)), cita = f.dataset.f === 'cita';
  if (f.dataset.f === 'boletin') { if (!S.suscritos.some(x => x.correo.toLowerCase() === v.correo.toLowerCase())) S.suscritos.unshift({ correo: v.correo, idioma, t: new Date().toLocaleDateString('es', { dateStyle: 'long' }) }); guardar(); f.reset(); return aviso(T('Correo apuntado. Es una versión de muestra: no se enviará nada.')); }
  const mal = (n, t) => { const e = f.elements[n]; e.setCustomValidity(t); e.reportValidity(); e.addEventListener('input', () => e.setCustomValidity(''), { once: true }); };
  for (const k in v) v[k] = v[k].trim();
  if (v.nombre.length < 2) return mal('nombre', T('Escribe tu nombre.'));
  if (!/^\d{10,15}$/.test(digitos(v.tel))) return mal('tel', T('Escribe un teléfono con código de área, por ejemplo 954 555 0100.'));
  v.tel = v.tel.replace(/^\D*(\d{3})\D*(\d{3})\D*(\d{4})\D*$/, '+1 ($1) $2-$3'); // sin prefijo se entiende Estados Unidos
  if (!cita && v.texto.length < 5) return mal('texto', T('Escribe tu mensaje.'));
  if (cita && !f.dataset.c) return aviso(T('Elige una hora para tu cita.'));
  if (cita && ocupadas().includes(f.dataset.c)) { ui.hora = null; rehacerAgenda(); return aviso(T('Esa hora se acaba de ocupar. Elige otra.')); }
  S.solicitudes.unshift({ id: 'l' + Date.now().toString(36), nombre: v.nombre, correo: v.correo, tel: v.tel, texto: cita ? 'Reservó una consulta gratuita de 30 minutos.' : v.texto, cita: cita ? f.dataset.c : null, estado: 'Nueva', hace: 'Ahora', idioma }); guardar();
  if (cita) { ui.hecho = [f.dataset.dia, ui.hora]; ui.hora = null; rehacerAgenda(); } else { f.reset(); aviso(T('Versión de muestra: el mensaje no se ha enviado.')); }
});
// La web y el panel son páginas distintas: si están abiertas a la vez, se mantienen al día.
addEventListener('storage', e => {
  if (e.key !== LLAVE || !e.newValue) return; const web0 = JSON.stringify(S.publicado); S = JSON.parse(e.newValue); conIngles(S.borrador); conIngles(S.publicado);
  if ('panel' in document.body.dataset) panel(); else if (JSON.stringify(S.publicado) !== web0) { const y = scrollY; web(web.p); scrollTo(0, y); }
});
addEventListener('hashchange', ruta); let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(previa, 150); });
const formularios = () => [...document.querySelectorAll('.site form input,.site form textarea')].filter(e => e.id && e.value).map(e => [e.id, e.value]);
window.claude?.hot?.snapshot?.(() => ({ S, ui, sel: pan.sel, f: formularios() }));
function arrancar(d) {
  try { const g = JSON.parse(localStorage.getItem(LLAVE)); if (g?.borrador?.lista) { S = g; for (const c of [S.borrador, S.publicado, ...S.versiones.map(v => v.c)]) conIngles(c); const usa = JSON.stringify([S.borrador, S.publicado, S.versiones]); for (const k in S.fotos) if (!usa.includes('foto:' + k)) delete S.fotos[k]; } localStorage.removeItem('cpirela-prototipo-1'); } catch { }
  if (d?.S) { S = d.S; for (const c of [S.borrador, S.publicado, ...S.versiones.map(v => v.c)]) conIngles(c); Object.assign(ui, d.ui); pan.sel = d.sel || {}; }
  if (!('panel' in document.body.dataset)) { let l = new URLSearchParams(location.search).get('lang'); try { l ||= localStorage.getItem('cpirela-idioma'); } catch { } if (l === 'en') idioma = 'en'; } // sin elección previa, español
  ruta(); for (const [i, v] of d?.f || []) { const e = document.getElementById(i); if (e) e.value = v; }
}
window.claude?.hot?.ready ? window.claude.hot.ready(arrancar) : arrancar(window.claude?.hot?.data);
