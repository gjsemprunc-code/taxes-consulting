// Panel administrativo, rutas y eventos.
const horas = Array.from({ length: 15 }, (_, i) => [String(i + 6), hora(i + 6)]);
// Los apartados de TEXTOS se dibujan por grupos; al entrar en un campo, la vista previa va a su sitio.
const seccion = s => ({ [s]: { t: TEXTOS[s].t, nota: 'Si dejas vacío un título o un texto, desaparece de la web. Los botones, el menú y los nombres de los campos vuelven a su texto inicial.', campos: TEXTOS[s].grupos.map(({ campos, ...g }) => ({ ...g, campos: campos.map(([k, t, tipo, , ayuda]) => [k, t, tipo, ayuda]) })) } });
const SEC = {
  resumen: { t: 'Resumen' }, fotos: { t: 'Todas las fotos', nota: 'Aquí están todas las fotos de la web, en un solo sitio.', get campos() { return lugares(); } }, solicitudes: { t: 'Solicitudes' }, suscritos: { t: 'Boletín' },
  portada: { t: 'Portada', pag: 'inicio', campos: [['titulo', 'Título principal', 'area'], ['texto', 'Texto', 'area'], ['boton', 'Texto del botón'], ['foto', 'Foto principal', 'foto'], ['fotoAlt', 'Descripción de la foto', '', 'No se ve en la página. La usan Google y las personas ciegas'], ['cita', 'Frase de Cristina', 'area'], [['casos', 'Casos'], ['clientes', 'Clientes'], ['consultas', 'Consultas']]] },
  ...seccion('inicio'),
  situaciones: { t: 'Situaciones', pag: 'inicio', ver: 'situaciones', uno: 'situación', nombre: 'texto', campos: [['texto', 'Situación', '', 'Como lo diría un cliente'], ['detalle', 'Explicación corta', 'area'], ['servicio', 'Servicio al que lleva', 'servicio']] },
  servicios: { t: 'Servicios', nota: 'La foto, el nombre y el resumen de cada servicio salen en la portada, en la página Servicios y en su propia página.', ruta: 'servicio-', uno: 'servicio', nombre: 'nombre', campos: [['nombre', 'Nombre'], ['foto', 'Foto', 'foto'], ['resumen', 'Resumen', 'area'], ['puntos', 'Qué incluye', 'area', 'Una línea por punto'], ['pasos', 'Pasos', 'area', 'Una línea por paso, así: Registro: qué se hace'], ['documentos', 'Documentos necesarios', 'area', 'Una línea por documento'], ['dudas', 'Preguntas del servicio', 'area', 'Pregunta en una línea y respuesta en la siguiente. Deja una línea vacía entre preguntas']] },
  blog: { t: 'Blog', ruta: 'post-', uno: 'artículo', nombre: 'titulo', nota: 'El primero de la lista es el artículo destacado, y los tres primeros salen en Inicio. Los nuevos entran arriba. Muévelos con las flechas.', campos: [['titulo', 'Título', 'area'], ['foto', 'Foto', 'foto'], ['categoria', 'Tema', 'tema', 'Elige uno o escribe uno nuevo'], [['fecha', 'Publicado', 'date'], ['actualizado', 'Actualizado', 'date']], ['autor', 'Autor', '', 'Si lo dejas vacío, no sale'], ['texto', 'Resumen', 'area'], ['cuerpo', 'Artículo', 'area', 'Empieza la línea con ## para un subtítulo, con - para una lista y con > para una nota destacada. Para una tabla, escribe cada fila así: | 15 de abril | Declarar |. Pon **dos asteriscos** alrededor de lo que va en negrita. Un enlace se escribe [texto](https://...). [whatsapp] crea el botón y [nota], el aviso final']] },
  lista: { t: 'Lista de documentos', pag: 'lista', campos: [['titulo', 'Título', 'area'], ['texto', 'Introducción', 'area'], ['grupos', 'Documentos', 'area', 'Empieza la línea con ## para un grupo y con - para un documento. El PDF se crea con este texto']] },
  preguntas: { t: 'Preguntas', pag: 'inicio', ver: 'preguntas', uno: 'pregunta', nombre: 'pregunta', campos: [['pregunta', 'Pregunta', 'area'], ['respuesta', 'Respuesta', 'area']] },
  ...seccion('nosotros'), ...seccion('paginas'),
  fechas: { t: 'Fechas fiscales', nota: 'Se ordenan solas por fecha. En la portada salen las cinco próximas.', solas: true, pag: 'inicio', ver: 'fechas', uno: 'fecha', nombre: 'nombre', campos: [['nombre', 'Qué vence'], ['quien', 'A quién afecta'], ['fecha', 'Fecha límite', 'date']] },
  ...seccion('reserva'),
  dias: { t: 'Días de atención', pag: 'inicio', ver: 'agenda', campos: [[['abre', 'Lunes a viernes, abre', 'hora'], ['cierra', 'Cierra', 'hora']], [['sabAbre', 'Sábados, abre', 'hora'], ['sabCierra', 'Cierra', 'hora']], [['domAbre', 'Domingos, abre', 'hora'], ['domCierra', 'Cierra', 'hora']]] },
  contacto: { t: 'Contacto y redes', nota: 'El horario se cambia en <a href="#panel-dias">Días de atención</a>.', pag: 'inicio', ver: 'contacto', campos: [[['florida', 'Teléfono Florida', '', 'Si lo dejas vacío, no sale en la web'], ['texas', 'Teléfono Texas']], ['whatsapp', 'WhatsApp', '', 'Número que abren los botones de WhatsApp. Con código de país, por ejemplo +1 (954) 555-0100'], ['correo', 'Correo'], ['direccion', 'Dirección', 'area'], ['instagram', 'Instagram', '', 'Pega el enlace completo. Las redes vacías no salen en la web'], ['tiktok', 'TikTok'], ['facebook', 'Facebook'], ['youtube', 'YouTube']] },
  ...seccion('general'),
  colores: { t: 'Colores', pag: 'inicio', campos: [['principal', 'Color principal', 'color', 'Fondos oscuros y títulos'], ['acento', 'Color de botones', 'color', 'Usa tonos oscuros: el texto del botón es blanco']] },
  versiones: { t: 'Versiones' }
};
// Menú del panel, por grupos.
const NAV = [['', ['resumen']], ['Citas y mensajes', ['solicitudes', 'dias', 'suscritos']], ['Contenido', ['fotos', 'portada', 'inicio', 'situaciones', 'servicios', 'blog', 'lista', 'preguntas', 'fechas']], ['Páginas', ['nosotros', 'paginas', 'reserva']], ['Ajustes', ['contacto', 'general', 'colores', 'versiones']]];
// Todas las fotos de la web, con la página donde se ven.
const lugares = () => { const b = S.borrador, f = (g, base, k, pag, ver, tipo = 'foto') => ({ g: esc(g), base, pag, ver, campos: [[k, tipo === 'logo' ? 'Logo' : 'Foto', tipo]] }); return [f('Portada', 'portada', 'foto', 'inicio'), f('Inicio: situaciones', 'inicio', 'sitFoto', 'inicio', 'situaciones'), f('Inicio: tarjeta de preguntas', 'inicio', 'pregFoto', 'inicio', 'preguntas'), ...b.servicios.map((x, i) => f(`Servicio: ${x.nombre}`, `servicios.${i}`, 'foto', 'servicio-' + x.id)), f('Inicio: frase de Cristina', 'inicio', 'fraseFoto', 'inicio', 'cita'), f('Nosotros: cabecera', 'nosotros', 'foto', 'nosotros'), f('Nosotros: misión y visión', 'nosotros', 'misionFoto', 'nosotros', 'mision'), f('Reserva de citas', 'reserva', 'foto', 'inicio', 'agenda'), ...b.blog.map((x, i) => f(`Artículo: ${x.titulo}`, `blog.${i}`, 'foto', 'post-' + x.id)), f('Logo', 'general', 'logo', 'inicio', '', 'logo')]; };
const leer = p => p.split('.').reduce((x, y) => x[y], S.borrador);
const EN = { ...Object.fromEntries(Object.keys(TEXTOS).map(s => [s, camposDe(s).filter(x => !esFoto(x[2])).map(x => x[0])])), portada: ['titulo', 'texto', 'boton', 'fotoAlt', 'cita'], situaciones: ['texto', 'detalle'], servicios: ['nombre', 'resumen', 'puntos', 'pasos', 'documentos', 'dudas'], blog: ['titulo', 'categoria', 'texto', 'cuerpo'], lista: ['titulo', 'texto', 'grupos'], preguntas: ['pregunta', 'respuesta'], fechas: ['nombre', 'quien'] }; // campos con versión en inglés
const faltan = (s, x) => EN[s].filter(k => String(x[k] ?? '').trim() && !String(x.en?.[k] ?? '').trim()).length;
const pan = { en: false, sec: 'resumen', sel: {}, movil: false, deshacer: [], ver: false, g: 0 };
const pendiente = () => JSON.stringify(S.borrador) !== JSON.stringify(S.publicado);
const nuevas = () => S.solicitudes.filter(x => x.estado === 'Nueva').length;
const recordar = () => { pan.deshacer.push(JSON.stringify(S.borrador)); if (pan.deshacer.length > 40) pan.deshacer.shift(); };

function campo(base, obj, [k, t, tipo, ayuda]) {
  const id = `e-${base}-${k}`.replace(/\./g, '-'), a = `id="${id}" data-p="${base}.${k}"`, v = obj[k] ?? '', op = (l) => `<select ${a}>${l.map(([x, y]) => `<option value="${esc(x)}"${x === v ? ' selected' : ''}>${esc(y)}</option>`).join('')}</select>`;
  const c = tipo === 'area' ? `<textarea ${a} rows="${Math.min(k === 'cuerpo' || k === 'grupos' ? 20 : 9, Math.max(2, Math.ceil(v.length / 60) + v.split('\n').length - 1))}">${esc(v)}</textarea>`
    : tipo === 'hora' ? op(horas)
      : tipo === 'servicio' ? op([['', 'Página de todos los servicios'], ...S.borrador.servicios.map(s => [s.id, s.nombre])])
        : tipo === 'tema' ? `<input ${a} list="temas" value="${esc(v)}"><datalist id="temas">${[...new Set(S.borrador.blog.map(p => base.endsWith('.en') ? p.en?.categoria : p.categoria).filter(Boolean))].map(x => `<option value="${esc(x)}">`).join('')}</datalist>`
      : esFoto(tipo) ? ''
        : `<input ${a} type="${!tipo || tipo === 'fijo' ? 'text' : tipo}" value="${esc(v)}">`;
  if (esFoto(tipo)) {
    const p = `${base}.${k}`, logo = tipo === 'logo', rec = RECORTE[p.replace(/\.\d+/, '')], propias = v.startsWith('foto:') ? [v] : [], quitar = /^(servicios|blog)\./.test(p) && v;
    const barra = (e, n) => `<label for="${id}${e}">${n}<input type="range" min="0" max="100" id="${id}${e}" data-p="${p}${e}" value="${esc(obj[k + e])}"></label>`;
    return `<fieldset class="fot" data-suelta="${p}"${logo ? ' data-logo' : ''}><legend>${t}</legend>${url(v) ? `<img class="${logo ? 'lg' : rec ? 'rec' : ''}" src="${url(v)}" alt="${logo ? 'Logo' : 'Foto'} actual"${rec ? ` style="aspect-ratio:${rec};object-position:${+obj[k + 'X']}% ${+obj[k + 'Y']}%"` : ''}>` : '<p>Sin foto</p>'}
<div class="bot"><label class="b go" for="${id}">${logo ? 'Subir otro logo' : v ? 'Cambiar foto' : 'Subir una foto'}<input id="${id}" type="file" accept="image/jpeg,image/png,image/webp" data-foto="${p}"${logo ? ' data-logo' : ''}></label>${logo && v !== 'img/logo.png' ? `<button type="button" class="b" data-a="usarfoto" data-p2="${p}" data-v="img/logo.png">Volver al logo inicial</button>` : ''}${quitar ? `<button type="button" class="b" data-a="usarfoto" data-p2="${p}" data-v="">Quitar foto</button>` : ''}</div>
<small>${logo ? 'Mejor un PNG con fondo transparente.' : 'JPG, PNG o WebP. También puedes arrastrarla hasta aquí.'}</small>${logo ? '' : `${rec && url(v) ? `<details${pan.enc === p ? ' open' : ''} data-enc="${p}"><summary>Ajustar qué parte se ve</summary><div class="enc">${barra('X', 'Izquierda o derecha')}${barra('Y', 'Arriba o abajo')}</div></details>` : ''}<details${pan.fotos === p ? ' open' : ''}><summary>Elegir una foto de la web</summary><div class="gal">${[...propias, ...FOTOS].map(f => `<button type="button" data-a="usarfoto" data-p2="${p}" data-v="${f}" aria-pressed="${f === v}" aria-label="${esc(f.startsWith('foto:') ? 'Foto subida' : f.replace(/^img\/|\.jpg$/g, '').replace('-', ' '))}"><img src="${url(f)}" alt="" loading="lazy"></button>`).join('')}</div></details>`}</fieldset>`;
  }
  return `<label for="${id}">${t}${c}${ayuda ? `<small>${ayuda}</small>` : ''}</label>`;
}
const grupo = (f, n, html) => html && `<section class="gr" data-g="${n}"><h2>${f.g}</h2>${html}${f.ir ? `<a class="b" href="#panel-${f.ir[0]}">${f.ir[1]}</a>` : ''}</section>`;
const campos = (base, obj, l) => l.map((f, n) => f.g ? grupo(f, n, campos(f.base || base, f.base ? leer(f.base) : obj, f.campos)) : Array.isArray(f[0]) ? `<div class="r">${f.map(x => campo(base, obj, x)).join('')}</div>` : campo(base, obj, f)).join('');
const camposEn = (base, x, s, l = SEC[s].campos) => l.map((f, n) => f.g ? grupo(f, n, camposEn(base, x, s, f.campos)) : !EN[s].includes(f[0]) ? '' : campo(`${base}.en`, x.en ??= {}, f) + (String(x[f[0]] ?? '').trim() ? `<details class="orig"><summary>Ver en español</summary><p>${esc(x[f[0]])}</p></details>` : '')).join('');
const pestanas = s => EN[s] ? `<div class="lang"><div role="group" aria-label="Idioma que editas"><button data-a="editar" data-n="0" aria-pressed="${!pan.en}">Español</button><button data-a="editar" data-n="1" aria-pressed="${pan.en}">Inglés</button></div><p>${pan.en ? 'Lo que dejes vacío se verá en español. Fotos, fechas y orden son los mismos en los dos idiomas.' : 'Si cambias un texto, revisa también su versión en inglés.'}</p></div>` : '';
function editor(s) {
  if (s === 'dias') return editorDias();
  const d = SEC[s], v = S.borrador[s]; const en = pan.en && EN[s]; if (!d.uno) return `${pestanas(s)}${d.nota ? `<p class="lead2" style="margin-top:0">${d.nota}</p>` : ''}<div class="form">${en ? camposEn(s, v, s) : campos(s, v, d.campos)}</div>`;
  let i = v.findIndex(x => x.id === pan.sel[s]); if (i < 0) i = 0; const x = v[i]; pan.sel[s] = x?.id;
  const sube = s === 'blog' && !en ? `<div class="sube1 fot" data-blog><h2>Subir un blog</h2><p>Elige el archivo HTML de tu blog o arrástralo hasta aquí. Toma solo los colores y las letras de esta web.</p><div class="bot"><label class="b go" for="e-blog">Elegir archivo<input id="e-blog" type="file" accept=".html,.htm,text/html"></label></div></div>` : '';
  const cambia = s === 'blog' && !en && x ? `<div class="fot"><div class="bot"><label class="b" for="e-reemplazo">Reemplazar con otro archivo<input id="e-reemplazo" type="file" accept=".html,.htm,text/html" data-id="${esc(x.id)}"></label></div><small>El nuevo ocupa el lugar de este, aunque tenga otro título. Para quitarlo de la web sin borrarlo, desmarca «Listo para publicar», al final.</small></div>` : '';
  const rev = s === 'blog' && x && pan.subido?.id === x.id ? `<div class="rev" role="status"><b>Blog cargado. Antes de publicar:</b><ul>${pan.subido.l.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : '';
  return `${pestanas(s)}${sube}${d.nota ? `<p class="lead2" style="margin-top:0">${d.nota}</p>` : ''}<ul class="rows">${v.map((y, n) => `<li class="${n === i ? 'on' : ''}">${url(y.foto) ? `<img src="${url(y.foto)}" alt="">` : ''}<button class="n" data-a="elegir" data-n="${n}"><span data-t="${s}.${n}">${esc(en && y.en?.[d.nombre] || y[d.nombre]) || 'Sin nombre'}</span>${y.visible ? '' : `<small>${s === 'blog' ? 'Borrador' : 'Oculto'}</small>`}${s === 'fechas' && !(fecha(y.fecha) >= hoy()) ? '<small>Ya pasó: no sale en la web</small>' : ''}${faltan(s, y) ? '<small>Falta traducir al inglés</small>' : ''}</button>${d.solas ? '' : `<button class="mv" data-a="subir" data-n="${n}" aria-label="Subir"${n ? '' : ' disabled'}>↑</button><button class="mv" data-a="bajar" data-n="${n}" aria-label="Bajar"${n < v.length - 1 ? '' : ' disabled'}>↓</button>`}</li>`).join('')}<li style="border:0;background:none"><button class="b" data-a="nuevo">Añadir ${d.uno}</button></li></ul>
${x ? `<div class="form edit">${rev}${cambia}${en ? camposEn(`${s}.${i}`, x, s) : campos(`${s}.${i}`, x, d.campos)}<label class="chk"><input type="checkbox" id="e-vis" data-p="${s}.${i}.visible"${x.visible ? ' checked' : ''}>${s === 'blog' ? 'Listo para publicar' : 'Mostrar en la web'}</label><div><button class="b bad" data-a="borrar" data-n="${i}">Eliminar</button></div></div>` : ''}`;
}
// Días de atención: el horario de cada semana y un calendario para cambiar días sueltos.
const horaDe = x => x.dia ? +x.hora : (([, h, t]) => +h % 12 + (t === 'PM' ? 12 : 0))(x.cita.match(/(\d+):00 (AM|PM)$/) || [0, 0, 'AM']);
const citasDe = d => { const m = manana(), fin = new Date(m); fin.setDate(fin.getDate() + 35); return S.solicitudes.filter(x => x.cita && (x.dia ? x.dia === iso(d) : d >= m && d <= fin && x.cita.startsWith(d.toLocaleDateString('es', { day: 'numeric', month: 'long' }) + ', '))).sort((p, q) => horaDe(p) - horaDe(q)); }; // las antiguas no guardaban el año: solo cuentan para las próximas semanas
const conCitas = l => { const n = l.flatMap(citasDe).length; return n ? ` Ojo: ya hay ${n === 1 ? 'una cita' : n + ' citas'}. Revisa Solicitudes y avisa a la persona.` : ''; };
const proximos = w => { const m = manana(); return Array.from({ length: 35 }, (_, i) => new Date(m.getFullYear(), m.getMonth(), m.getDate() + i)).filter(d => d.getDay() === w && !S.borrador.dias.fechas[iso(d)]); };
const mesDe = t => { const [a, m] = t.split('-').map(Number); return new Date(a, m - 1, 1); };
function editorDias() {
  const k = S.borrador.dias, m0 = manana(), base = 'dias', [sem, sab, dom] = SEC.dias.campos, par = l => `<div class="r">${l.map(x => campo(base, k, x)).join('')}</div>`;
  const fin = (p, t, l) => `<label class="chk"><input type="checkbox" id="e-dias-${p}" data-p="dias.${p}"${k[p] ? ' checked' : ''}>${t}</label>${k[p] ? par(l) : ''}`;
  if (!pan.mes || pan.mes < iso(m0).slice(0, 7)) pan.mes = iso(m0).slice(0, 7); if (pan.dia && fecha(pan.dia) < m0) pan.dia = '';
  const m = mesDe(pan.mes), n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), hueco = (m.getDay() + 6) % 7, largo = d => d.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const celda = d => { const f = iso(d), h = horario(k, d), c = citasDe(d).length; return `<button data-a="eldia" data-v="${f}" class="${h.abierto ? 'si' : 'no'}${h.cambio ? ' mio' : ''}" aria-pressed="${f === pan.dia}" aria-label="${largo(d)}, ${h.abierto ? 'abierto' : 'cerrado'}${h.cambio ? ', cambiado por ti' : ''}${c ? `, ${c} ${c === 1 ? 'cita' : 'citas'}` : ''}"${d < m0 ? ' disabled' : ''}>${d.getDate()}<small>${d < m0 ? '' : c ? `${c} ${c === 1 ? 'cita' : 'citas'}` : h.abierto ? 'Abierto' : 'Cerrado'}</small></button>`; };
  return `<div class="form"><section class="gr"><h2>Horario de cada semana</h2>${par(sem)}${fin('sabado', 'Atiendo los sábados', sab)}${fin('domingo', 'Atiendo los domingos', dom)}</section>
<section class="gr" id="calen"><h2>Calendario</h2><p>Pulsa un día para agregar una cita, abrirlo, cerrarlo o cambiar sus horas. Lo que cambies aquí vale solo para ese día. Los festivos federales salen cerrados.</p>
<div class="mesb"><button class="b" data-a="mes" data-n="-1" aria-label="Mes anterior"${pan.mes <= iso(m0).slice(0, 7) ? ' disabled' : ''}>←</button><b role="status">${m.toLocaleDateString('es', { month: 'long', year: 'numeric' })}</b><button class="b" data-a="mes" data-n="1" aria-label="Mes siguiente">→</button></div>
<div class="cale"><div class="cs" aria-hidden="true">${['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map(x => `<span>${x}</span>`).join('')}</div><div class="cd" role="group" aria-label="Días del mes">${'<span></span>'.repeat(hueco)}${Array.from({ length: n }, (_, i) => celda(new Date(m.getFullYear(), m.getMonth(), i + 1))).join('')}</div></div>
<p class="ley"><span class="si">Abierto</span><span class="no">Cerrado</span><span class="mio">Cambiado por ti</span></p>${pan.dia ? fichaDia(k, fecha(pan.dia), largo) : ''}</section>
<section class="gr"><h2>Cerrar varios días seguidos</h2><p>Para vacaciones o viajes.</p><div class="r"><label for="r-desde">Desde<input id="r-desde" type="date" min="${iso(m0)}"></label><label for="r-hasta">Hasta<input id="r-hasta" type="date" min="${iso(m0)}"></label></div><label for="r-nota">Motivo<input id="r-nota" type="text"><small>Opcional. Se ve en la web, por ejemplo: Vacaciones</small></label><div class="bs"><button class="b go" data-a="rango" data-n="1">Cerrar estos días</button><button class="b" data-a="rango" data-n="0">Volver al horario normal</button></div></section></div>`;
}
function fichaDia(k, d, largo) {
  const f = iso(d), x = k.fechas[f], n = normal(k, d), h = horario(k, d), c = citasDe(d), t = largo(d), b = (a, v, go) => `<button class="b${go ? ' go' : ''}" data-a="${a}">${v}</button>`;
  const porque = h.abierto ? `Abierto, de ${hora(+h.abre)} a ${hora(+h.cierra)}` : x ? 'Cerrado por ti' : n.fiesta ? `Cerrado por festivo: ${n.fiesta}` : 'Cerrado: no atiendes este día de la semana';
  return `<div class="ficha" id="ficha"><h3>${t[0].toUpperCase() + t.slice(1)}</h3><p>${porque}.</p>${c.length ? `<div><b>Citas de este día</b><ul class="cits">${c.map(y => `<li><span><b>${hora(horaDe(y))}</b> ${esc(y.nombre)}<small>${tel(y.tel)}${y.origen === 'whatsapp' ? ', por WhatsApp' : ', por la web'}</small></span><button class="b bad" data-a="borrarsol" data-v="${esc(y.id)}" aria-label="Eliminar la cita de ${esc(y.nombre)}">Eliminar</button></li>`).join('')}</ul></div>` : ''}${pan.agregar ? formCita(d, h) : `<div class="bs">${b('agregar', 'Agregar cita', true)}</div>`}
${x?.abierto ? `<div class="r">${campo(`dias.fechas.${f}`, x, ['abre', 'Abre este día', 'hora'])}${campo(`dias.fechas.${f}`, x, ['cierra', 'Cierra', 'hora'])}</div>` : x ? campo(`dias.fechas.${f}`, x, ['nota', 'Motivo', '', 'Opcional. Se ve en la web']) : ''}
<div class="bs">${h.abierto || x?.abierto ? b('cerrardia', 'Cerrar este día') : b('abrirdia', 'Abrir este día')}${!x && h.abierto ? b('horasdia', 'Cambiar las horas de este día') : ''}${x && x.abierto === n.abierto ? b('normaldia', 'Volver al horario normal') : ''}</div></div>`;
}
// Cita acordada fuera de la web. Se guarda al momento, sin pulsar Publicar, y esa hora deja de ofrecerse.
function formCita(d, h) {
  const libres = horas.map(([n]) => +n).filter(n => !ocupada(d, n)), en = n => h.abierto && n >= +h.abre && n < +h.cierra, op = l => l.map(n => `<option value="${n}">${hora(n)}</option>`).join(''), si = libres.filter(en), no = libres.filter(n => !en(n));
  return `<form class="form cita" data-f="agregar"><h4>Nueva cita</h4>${DEMO}<label for="n-hora">Hora<select id="n-hora" name="hora" required><option value="">Elige una hora libre</option>${si.length ? `<optgroup label="Horas libres">${op(si)}</optgroup>` : ''}${no.length ? `<optgroup label="Fuera de tu horario">${op(no)}</optgroup>` : ''}</select></label><div class="r"><label for="n-nombre">Nombre<input id="n-nombre" name="nombre" required autocomplete="off"></label><label for="n-tel">Teléfono<input id="n-tel" name="tel" type="tel" required autocomplete="off"></label></div><small>Al guardar, esa hora deja de ofrecerse en la web. No hace falta pulsar Publicar.</small><div class="bs"><button class="b go">Guardar cita</button><button type="button" class="b" data-a="noagregar">Cancelar</button></div></form>`;
}
function agregarCita(v) {
  const d = fecha(pan.dia), h = +v.hora, antes = S.solicitudes; if (ocupada(d, h)) { panel(); return aviso('Esa hora se acaba de ocupar. Elige otra.'); }
  S.solicitudes = [{ id: 'l' + Date.now().toString(36), nombre: v.nombre, correo: '', tel: v.tel, texto: 'Cita acordada por WhatsApp.', cita: claveCita(d, h), dia: pan.dia, hora: h, origen: 'whatsapp', estado: 'Contactada', hace: 'Agregada el ' + new Date().toLocaleDateString('es', { day: 'numeric', month: 'long' }) }, ...antes];
  if (!guardar()) { S.solicitudes = antes; return; }
  pan.agregar = false; panel(); $('#ficha [data-a=agregar]')?.focus({ preventScroll: true }); aviso(`Cita guardada: ${claveCita(d, h)}. Esa hora ya no se ofrece en la web.`);
}
const ponerDia = (f, x) => { recordar(); const l = S.borrador.dias.fechas; if (x) l[f] = x; else delete l[f]; guardar(); panel(); previa(true); $('#ficha .b')?.focus({ preventScroll: true }); };
const abierto = n => ({ abierto: true, ...(+n.cierra > +n.abre ? { abre: n.abre, cierra: n.cierra } : { abre: '8', cierra: '12' }) });
function verDia(f) { if (pan.dia !== f) pan.agregar = false; pan.dia = f; pan.mes = f.slice(0, 7); panel(); $('#ficha')?.scrollIntoView({ block: 'nearest' }); $(`.cd [data-v="${f}"]`)?.focus({ preventScroll: true }); }
const DEMO = '<p class="demo" role="note"><b>Versión de muestra, sin contraseña.</b> No escribas datos reales de clientes: usa nombres y teléfonos inventados.</p>';
const buzon = () => `${DEMO}<p class="lead2">Llegan aquí los mensajes y las citas de la web. Las tres primeras personas son ejemplos. Si se cancela una cita, elimínala para liberar esa hora. Las que acuerdes por WhatsApp se agregan en <a href="#panel-dias">Días de atención</a>.</p><ul class="inbox">${S.solicitudes.map(l => `<li><div class="h"><b>${esc(l.nombre)}</b>${l.cita ? `<span class="tag">Cita: ${esc(l.cita)}</span>` : ''}${l.idioma === 'en' ? '<span class="tag">Escribió en inglés</span>' : ''}${l.origen === 'whatsapp' ? '<span class="tag">Por WhatsApp</span>' : ''}<span>${esc(l.hace)}</span></div><p>${esc(l.texto)}</p><p>${tel(l.tel)}${l.correo ? ` &nbsp; <a href="mailto:${esc(l.correo)}">${esc(l.correo)}</a>` : ''}</p><div class="f"><select id="l-${esc(l.id)}" data-lead="${esc(l.id)}" aria-label="Estado de ${esc(l.nombre)}">${['Nueva', 'Contactada', 'Cerrada'].map(e => `<option${e === l.estado ? ' selected' : ''}>${e}</option>`).join('')}</select><a class="b" href="https://wa.me/${marcar(l.tel)}">WhatsApp</a><button class="b bad" data-a="borrarsol" data-v="${esc(l.id)}">Eliminar</button></div></li>`).join('')}</ul>`;
const suscritos = () => `${DEMO}<p class="lead2">Personas que se apuntaron en la web. En la versión final se conectan con el servicio que envía los correos.</p>${S.suscritos.length ? `<ul class="rows">${S.suscritos.map((x, i) => `<li><span class="n">${esc(x.correo)}<small>${esc(x.t)}${x.idioma === 'en' ? ', en inglés' : ''}</small></span><button class="mv" style="width:auto;padding:0 16px;font-size:15px" data-a="baja" data-n="${i}">Dar de baja</button></li>`).join('')}</ul><button class="b" data-a="csv">Descargar para Excel (CSV)</button>` : '<p>Todavía no hay suscripciones. Prueba el formulario del blog y aparecerá aquí.</p>'}`;
const resumen = () => `<div class="stat"><a href="#panel-solicitudes"><b>${nuevas()}</b>solicitudes nuevas</a><a href="#panel-blog"><b>${S.borrador.blog.filter(x => !x.visible).length}</b>artículos en borrador</a><a href="#panel-suscritos"><b>${S.suscritos.length}</b>suscriptores del boletín</a></div>
<h2>Accesos rápidos</h2><ul class="rows">${[['fotos', 'Cambiar una foto', 'Todas las fotos de la web, en un solo sitio.'], ['portada', 'Cambiar la portada', 'Título, textos, foto y cifras.'], ['blog', 'Terminar un artículo', 'Hay borradores que todavía no se ven en la web.'], ['servicios', 'Editar un servicio', 'Foto, pasos, documentos y preguntas.'], ['fechas', 'Actualizar las fechas fiscales', 'Las próximas cinco aparecen en la portada.'], ['dias', 'Abrir o cerrar días de atención', 'Horario, fines de semana y vacaciones.'], ['contacto', 'Revisar teléfonos y correo', 'Un solo cambio actualiza toda la web.']].map(([h, a, b]) => `<li><a class="n" style="text-decoration:none" href="#panel-${h}">${a}<small>${b}</small></a></li>`).join('')}</ul>`;
const versiones = () => S.versiones.length ? `<p class="lead2">Restaurar carga la versión como borrador. La web cambia cuando pulses Publicar.</p><ul class="rows">${S.versiones.map((v, i) => `<li><span class="n">${esc(v.t)}<small>${i ? '' : 'Es la que se ve ahora en la web'}</small></span><button class="mv" style="width:auto;padding:0 16px;font-size:15px" data-a="restaurar" data-n="${i}">Restaurar</button></li>`).join('')}</ul><button class="b" data-a="original">Volver al contenido inicial</button>` : '<p class="lead2">Todavía no has publicado cambios. Edita algo, pulsa Publicar y aparecerá aquí.</p>';

function estado() { const p = pendiente(), e = $('#est'); if (!e) return; e.textContent = p ? 'Hay cambios sin publicar' : 'Todo publicado'; e.classList.toggle('on', p); $('#pub').disabled = !p; $('#des').disabled = !pan.deshacer.length; }
function previa(ir) {
  const m = $('#marco'); if (!m) return; const y = m.scrollTop, d0 = SEC[pan.sec], d = d0.campos[0].g ? d0.campos[pan.g] || d0.campos[0] : d0, w = pan.movil ? 390 : 1180;
  const uno = { 'servicio-*': S.borrador.servicios[0], 'post-*': S.borrador.blog[0] }[d.pag], pag = d.ruta ? d.ruta + pan.sel[pan.sec] : d.pag.endsWith('*') ? uno ? d.pag.replace('*', uno.id) : 'inicio' : d.pag;
  const v = $('#verweb'); if (v) v.href = `index.html?lang=${pan.en && EN[pan.sec] ? 'en' : 'es'}#${pag}`;
  ui.todo = true; idioma = pan.en && EN[pan.sec] ? 'en' : 'es'; previa.pag = pag; m.innerHTML = sitio(S.borrador, pag); ui.todo = false; idioma = 'es'; const s = m.firstChild; s.setAttribute('aria-hidden', 'true'); for (const e of s.querySelectorAll('a,button,input,textarea,summary')) e.tabIndex = -1; for (const e of s.querySelectorAll('.days :disabled')) { e.disabled = false; e.classList.add('nd'); } s.style.width = w + 'px';
  s.style.zoom = Math.min(1, (m.clientWidth - 32) / w);
  if (ir) { const o = d.ver && $(d.ver === 'agenda' ? '#cita' : '#v-' + d.ver, s); m.scrollTop = o ? o.getBoundingClientRect().top - m.getBoundingClientRect().top + m.scrollTop - 10 : 0; } else m.scrollTop = y;
}
function panel(ir) {
  const s = pan.sec, d = SEC[s], y = ir ? 0 : ($('.body')?.scrollTop || 0), sx = $('.side')?.scrollLeft || 0, escrito = [...document.querySelectorAll('.cita [name]')].map(e => [e.id, e.value]);
  const cuerpo = { resumen, solicitudes: buzon, suscritos, versiones }[s];
  $('#app').innerHTML = `<div class="pan${pan.ver ? ' ver' : ''}"><nav class="side" aria-label="Panel"><img src="img/logo.png" alt="CPirela Taxes & Consulting">${NAV.map(([g, l]) => (g ? `<b>${g}</b>` : '') + l.map(k => [k, SEC[k]]).map(([k, x]) => `<a href="#panel-${k}"${k === s ? ' aria-current="page"' : ''}>${x.t}${k === 'solicitudes' && nuevas() ? `<i>${nuevas()}</i>` : ''}</a>`).join('')).join('')}</nav>
<div class="work"><div class="bar"><h1>${d.t}</h1><span class="st" id="est" role="status"></span>${d.campos ? `<button class="b solo" data-a="ver">${pan.ver ? 'Editar' : 'Vista previa'}</button>` : ''}<a class="b" id="verweb" data-a="verweb" href="index.html" target="_blank">Ver la web</a><button class="b" id="des" data-a="deshacer">Deshacer</button><button class="b go" id="pub" data-a="publicar">Publicar</button></div>
${cuerpo ? `<div class="body">${cuerpo()}</div>` : `<div class="split"><div class="body">${editor(s)}</div><div class="pv"><div class="pvb"><span>Vista previa. <b>Pulsa lo que quieras cambiar</b></span><button data-a="disp" data-n="0" aria-pressed="${!pan.movil}">Ordenador</button><button data-a="disp" data-n="1" aria-pressed="${pan.movil}">Móvil</button></div><div id="marco"></div></div></div>`}</div></div>`;
  for (const [i, v] of escrito) { const e = document.getElementById(i); if (e) e.value = v; if (e?.selectedIndex === -1) e.value = ''; } $('.body').scrollTop = y; const nav = $('.side'), act = $('[aria-current]', nav); nav.scrollLeft = sx; if (ir && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = act.offsetLeft - 60;
  estado(); previa(ir || s === 'dias');
}

function ruta() {
  let h = location.hash.slice(1) || 'inicio'; try { h = decodeURIComponent(h); } catch { } // un enlace mal escrito lleva a Inicio
  if ('panel' in document.body.dataset) { const s = h.slice(6); pan.sec = tiene(SEC, s) ? s : 'resumen'; pan.g = 0; pan.ver = false; scrollTo(0, 0); return panel(true); }
  if (h === 'cita') { if (!$('#app>.site #cita')) web('inicio'); $('#cita').scrollIntoView(); return; }
  web(esPagina(h) ? h : 'inicio'); scrollTo({ top: 0, behavior: 'instant' });
}
function web(p) { web.p = p; document.documentElement.lang = idioma; const c = pub(), id = p.slice(p.indexOf('-') + 1); document.title = (p.startsWith('post-') ? buscar(c.blog, id)?.titulo ?? T('Artículo no disponible') : p.startsWith('servicio-') ? buscar(c.servicios, id)?.nombre ?? T('Servicio no disponible') : p === 'lista' ? c.lista.titulo : crudo('general', 'm' + (PAGS.find(x => x[0] === p)?.[1] ?? 'Inicio'), 'fijo')) + ' | ' + crudo('general', 'pestana', 'fijo'); $('#app').innerHTML = sitio(S.publicado, p) + (wa(S.publicado) ? `<a class="btn wa" href="${wa(S.publicado)}">${X('general', 'waFlota')}</a>` : ''); }
const reponer = l => { for (const [i, v] of l) { const e = document.getElementById(i); if (e) e.value = v; } }; // devuelve lo escrito tras redibujar
const cambiar = (sel, html) => { const e = $(sel); if (e) e.outerHTML = html; };
function rehacerAgenda() { const v = [...document.querySelectorAll('#cita input')].map(e => [e.id, e.value]); cambiar('#app #cita', agenda(pub())); reponer(v); }

const ponerFoto = (p, v) => { poner(p, v); if (RECORTE[p.replace(/\.\d+/, '')]) { const [x, y] = posDe(v); poner(p + 'X', String(x)); poner(p + 'Y', String(y)); } };
const poner = (p, v) => { const k = p.split('.'), u = k.pop(); k.reduce((x, y) => x[y], S.borrador)[u] = v; };
const lista = () => S.borrador[pan.sec];
function publicarYa() {
  const p = S.publicado, v = [...S.versiones]; S.publicado = copia(S.borrador); S.versiones.unshift({ t: new Date().toLocaleString('es', { dateStyle: 'long', timeStyle: 'short' }), c: copia(S.borrador) }); S.versiones.length = Math.min(8, S.versiones.length);
  if (guardar()) return true; S.publicado = p; S.versiones = v; guardar(); return false;
}
// Pulsar en la vista previa abre el campo de ese texto o esa foto. Se busca por contenido; si se repite, decide el bloque donde está.
const BLOQUES = [['.top', ['general']], ['#v-portada', ['portada', 'general']], ['#v-situaciones', ['situaciones', 'inicio']], ['#v-servicios', ['servicios', 'inicio']], ['#v-camino', ['servicios', 'inicio']], ['#v-fechas', ['fechas', 'inicio']], ['#v-cita', ['portada', 'inicio']], ['#v-blog,#v-lista', ['blog', 'inicio', 'paginas']], ['#v-preguntas', ['preguntas', 'inicio']], ['#v-recibe', ['lista', 'inicio']], ['#cita', ['reserva', 'dias']], ['#v-contacto', ['contacto', 'general']], ['#v-hoja', ['lista', 'paginas']], ['#v-diagrama', ['paginas']]];
const DEPAGINA = { servicio: ['servicios', 'paginas'], servicios: ['servicios', 'paginas'], post: ['blog', 'paginas'], blog: ['blog', 'paginas'], nosotros: ['nosotros'], lista: ['lista', 'paginas'], contacto: ['paginas', 'reserva'], inicio: ['portada', 'inicio'] };
const limpio = t => String(t ?? '').replace(/\*\*/g, '').replace(/\[([^\]]+)\]\(https?:[^\s()]+\)/g, '$1').replace(/\s+/g, ' ').trim(), trozos = v => lineas(v).flatMap(l => { if (/^\|.+\|$/.test(l)) return celdas(l).map(limpio); l = l.replace(/^(## |- |> |\[whatsapp\] |\[nota\] )/, ''); const i = l.indexOf(':'); return i < 0 ? [l] : [l, l.slice(0, i), l.slice(i + 1)]; }).map(limpio);
function indice(en) {
  const r = [], uno = (s, o, i, g, l) => { for (const f of l) { if (f.g) { uno(s, o, i, l.indexOf(f), f.campos); continue; } for (const [k, , tipo] of Array.isArray(f[0]) ? f : [f]) { const ing = en && EN[s]?.includes(k); r.push({ s, i, g, k, tipo, id: o.id, ing, v: ing && limpio(o.en?.[k]) ? o.en[k] : o[k] ?? '' }); } } };
  for (const s in SEC) if (SEC[s].campos && s !== 'fotos') { const v = S.borrador[s]; if (SEC[s].uno) v.forEach((o, i) => uno(s, o, i, 0, SEC[s].campos)); else uno(s, v, null, 0, SEC[s].campos); }
  return r;
}
function buscarCampo(el, en) {
  if (el.closest('.idi')) return null; // el botón de idioma no se edita
  const b = BLOQUES.find(([q]) => el.closest(q)), [pag, pid] = previa.pag.split('-'), pref = b?.[1] || DEPAGINA[pag], L = 'a[href^="#post-"],a[href^="#servicio-"]', caja = el.closest('li,.sheet,.top1'), a = el.closest(L) || caja?.querySelector(L), id = a ? a.hash.split('-')[1] : b ? b[0] === '#v-camino' ? 's1' : '' : pid;
  const mejor = l => l.map(x => [x, (id && x.id === id ? 6 : 0) + (pref.includes(x.s) ? 4 - pref.indexOf(x.s) : 0)]).sort((p, q) => q[1] - p[1])[0]?.[0], todo = indice(en), site = el.closest('.site');
  if (el.tagName === 'IMG') { const x = mejor(todo.filter(x => esFoto(x.tipo) && url(x.v) === esc(el.getAttribute('src')))); if (x) return x; }
  if (a && !el.closest('.meta')) { const vacia = el.closest('.cover') && todo.find(x => x.id === id && x.tipo === 'foto'); if (vacia) return vacia; }
  const cuando = el.closest('time,li')?.querySelector?.('time') || el.closest('time'); if (cuando && el.closest('time')) { const x = mejor(todo.filter(x => x.tipo === 'date' && x.v === cuando.dateTime)); if (x) return x; }
  for (let e = el, n = 0; e && e !== site && n < 5; e = e.parentElement, n++) { const t = limpio(e.textContent).replace(/^“|”$/g, ''); if (!t) continue; const l = todo.filter(x => !esFoto(x.tipo) && x.tipo !== 'servicio'), x = mejor(l.filter(x => limpio(x.v) === t)) || mejor(l.filter(x => trozos(x.v).includes(t))); if (x) return x; }
  const t0 = limpio(el.textContent), red = el.closest('.foot') && todo.find(x => x.k === t0.toLowerCase()); if (red) return red;
  const dentro = todo.filter(x => !esFoto(x.tipo) && pref.includes(x.s) && limpio(x.v).length > 8 && t0.includes(limpio(x.v))).sort((p, q) => limpio(q.v).length - limpio(p.v).length)[0]; if (dentro && t0.length < 400 && !el.closest('.foot div:has(>br)')) return dentro;
  if (el.closest('.foot') && /\d (AM|PM)/.test(t0)) return todo.find(x => x.k === 'abre');
  if (el.closest('.days,.hours,.mes,.sem,.semana')) return todo.find(x => x.k === 'abre'); if (el.closest('.nums')) return todo.find(x => x.k === 'casos');
  return mejor(todo.filter(x => pref.includes(x.s)));
}
function irCampo(x) {
  pan.sec = x.s; pan.g = x.g; pan.ver = false; if (x.id) pan.sel[x.s] = x.id; if (EN[x.s] && !x.ing && !esFoto(x.tipo) && EN[x.s].includes(x.k)) pan.en = false;
  if (pan.en && EN[x.s] && !x.ing) pan.en = false; // las fotos, fechas y números se cambian en Español y valen para los dos idiomas
  history.pushState(null, '', '#panel-' + x.s); panel(true);
  const e = document.getElementById(`e-${x.s}${x.i == null ? '' : '-' + x.i}${x.ing ? '-en' : ''}-${x.k}`); if (!e) return; const m = e.closest('.fot,label') || e;
  m.scrollIntoView({ block: 'center' }); e.focus({ preventScroll: true }); m.classList.add('aqui'); setTimeout(() => m.classList.remove('aqui'), 1800);
}
const ACC = {
  ir(b, n) { const e = $('#p-' + n); e.scrollIntoView(); e.focus({ preventScroll: true }); },
  cat(b) { ui.cat = b.dataset.v; cambiar('#app #v-lista', listaBlog(pub())); $('.cats [aria-pressed=true]').focus({ preventScroll: true }); },
  pdf() { descargar(pdfLista(pub()), T('lista-de-documentos.pdf')); aviso(T('Descargando la lista en PDF.')); },
  csv() { descargar(new Blob(['\ufeffCorreo;Fecha;Idioma\n' + S.suscritos.map(x => `${x.correo.replace(/^[=+\-@]/, "'$&")};${x.t};${x.idioma === 'en' ? 'Inglés' : 'Español'}`).join('\n')], { type: 'text/csv' }), 'suscriptores.csv'); },
  baja(b, n) { S.suscritos.splice(n, 1); guardar(); panel(); aviso('Suscripción eliminada.'); },
  verweb() { if (pendiente() && confirm('Tienes cambios sin publicar, así que la web todavía no los muestra.\n\n¿Publicarlos ahora?') && publicarYa()) estado(); },
  usarfoto(b) { recordar(); ponerFoto(b.dataset.p2, b.dataset.v); pan.fotos = b.dataset.v ? b.dataset.p2 : ''; guardar(); panel(); },
  idioma(b) { // cambia el idioma sin recargar: conserva la página, la posición y lo escrito
    idioma = b.dataset.v; ui.cat = ''; try { localStorage.setItem('cpirela-idioma', idioma); } catch { } const f = formularios(), y = scrollY, u = new URL(location.href); u.searchParams.set('lang', idioma); history.replaceState(null, '', u);
    web(web.p); reponer(f); scrollTo({ top: y, behavior: 'instant' }); $(`.idi [data-v="${idioma}"]`).focus({ preventScroll: true });
  },
  menu(b) { const o = b.closest('.top').classList.toggle('open'); b.setAttribute('aria-expanded', o); },
  servicio(b, n) { ui.servicio = n; cambiar('#app #v-servicios', servicios(pub())); $(`.tabs [data-n="${n}"]`).focus({ preventScroll: true }); },
  dia(b) { ui.dia = b.dataset.v; ui.hora = null; rehacerAgenda(); $(`.days [data-v="${ui.dia}"]`)?.focus({ preventScroll: true }); },
  hora(b, n) { ui.hora = n; ui.dia = $('#cita form').dataset.dia; rehacerAgenda(); $(`.hours [data-n="${n}"]`)?.focus({ preventScroll: true }); },
  otra() { ui.hecho = null; ui.hora = null; rehacerAgenda(); },
  agregar() { pan.agregar = true; panel(); $('.cita').scrollIntoView({ block: 'nearest' }); $('#n-hora').focus({ preventScroll: true }); },
  noagregar() { for (const e of document.querySelectorAll('.cita [name]')) e.value = ''; pan.agregar = false; panel(); $('#ficha [data-a=agregar]').focus({ preventScroll: true }); },
  mes(b, n) { const m = mesDe(pan.mes); m.setMonth(m.getMonth() + n); pan.mes = iso(m).slice(0, 7); panel(); ($(`[data-a=mes][data-n="${n}"]:enabled`) || $('[data-a=mes]:enabled')).focus({ preventScroll: true }); },
  eldia(b) { verDia(b.dataset.v); },
  abrirdia() { const n = normal(S.borrador.dias, fecha(pan.dia)); ponerDia(pan.dia, n.abierto ? null : abierto(n)); aviso('Día abierto. Pulsa Publicar para que salga en la web.'); },
  cerrardia() { const d = fecha(pan.dia); ponerDia(pan.dia, normal(S.borrador.dias, d).abierto ? { abierto: false, nota: '' } : null); aviso('Día cerrado. Pulsa Publicar para que salga en la web.' + conCitas([d])); },
  horasdia() { ponerDia(pan.dia, abierto(normal(S.borrador.dias, fecha(pan.dia)))); $('#ficha select')?.focus({ preventScroll: true }); },
  normaldia() { ponerDia(pan.dia); },
  rango(b, n) {
    const a = $('#r-desde').value, z = $('#r-hasta').value || a, nota = $('#r-nota').value.trim(), l = []; if (!a) return aviso('Elige desde qué día.'); if (z < a) return aviso('La fecha final es anterior a la primera.');
    if (fecha(a) < manana()) return aviso('Elige fechas a partir de mañana.');
    for (const d = fecha(a); iso(d) <= z && l.length <= 366; d.setDate(d.getDate() + 1)) l.push(new Date(d)); if (l.length > 366) return aviso('Elige como mucho un año.');
    recordar(); const o = S.borrador.dias.fechas; for (const d of l) if (n) o[iso(d)] = { abierto: false, nota }; else delete o[iso(d)];
    pan.dia = ''; pan.mes = a.slice(0, 7); guardar(); panel(); previa(true); $('#calen').scrollIntoView({ block: 'nearest' });
    aviso(`${n ? (l.length === 1 ? 'Un día cerrado' : l.length + ' días cerrados') : 'Esos días vuelven al horario normal'}. Pulsa Publicar para que salga en la web.` + (n ? conCitas(l) : ''));
  },
  elegir(b, n) { pan.sel[pan.sec] = lista()[n].id; panel(); $('.edit')?.scrollIntoView({ block: 'nearest' }); previa(true); },
  mover(n, k) { recordar(); const l = lista(), [x] = l.splice(n, 1); l.splice(n + k, 0, x); pan.sel[pan.sec] = x.id; guardar(); panel(); },
  subir(b, n) { ACC.mover(n, -1); }, bajar(b, n) { ACC.mover(n, 1); },
  nuevo() { recordar(); pan.en = false; const d = SEC[pan.sec], x = { id: 'n' + Date.now().toString(36), visible: pan.sec !== 'blog', en: {} }; for (const [k, , t] of d.campos.flatMap(f => Array.isArray(f[0]) ? f : [f])) x[k] = t === 'date' ? (pan.sec === 'blog' ? new Date().toLocaleDateString('sv') : '2027-06-15') : t === 'servicio' ? S.borrador.servicios[0]?.id || '' : ''; if ('foto' in x) encuadrar(x, 'foto'); x[d.nombre] = `Nuevo: ${d.uno}`; lista()[pan.sec === 'blog' ? 'unshift' : 'push'](x); pan.sel[pan.sec] = x.id; guardar(); panel(); previa(true); const e = $('.edit textarea,.edit input'); e.scrollIntoView({ block: 'center' }); e.focus(); e.select(); },
  borrar(b, n) { recordar(); lista().splice(n, 1); guardar(); panel(); aviso('Eliminado del borrador. Puedes deshacerlo.'); },
  borrarsol(b) { const n = S.solicitudes.findIndex(x => x.id === b.dataset.v), l = S.solicitudes[n]; if (!l || !confirm(l.cita ? `¿Eliminar la cita de ${l.nombre}, ${l.cita}? Esa hora volverá a estar libre. No se puede deshacer.` : `¿Eliminar la solicitud de ${l.nombre}? No se puede deshacer.`)) return; S.solicitudes.splice(n, 1); guardar(); panel(); aviso(l.cita ? 'Cita eliminada. Esa hora vuelve a estar libre.' : 'Solicitud eliminada.'); },
  deshacer() { const x = pan.deshacer.pop(); if (!x) return; S.borrador = JSON.parse(x); guardar(); panel(); },
  publicar() { if (publicarYa()) aviso('Publicado. Pulsa Ver la web para comprobarlo.'); panel(); },
  restaurar(b, n) { recordar(); S.borrador = copia(S.versiones[n].c); guardar(); panel(); aviso('Versión cargada como borrador.'); },
  original() { recordar(); S.borrador = copia(INICIAL); guardar(); panel(); aviso('Contenido inicial cargado como borrador.'); },
  disp(b, n) { pan.movil = !!n; for (const x of document.querySelectorAll('.pvb button')) x.setAttribute('aria-pressed', x === b); previa(true); },
  editar(b, n) { pan.en = !!n; panel(); $(`.lang [data-n="${n}"]`).focus({ preventScroll: true }); },
  ver() { pan.ver = !pan.ver; panel(); previa(true); }
};
// La vista previa no navega: cada pulsación lleva al campo.
document.addEventListener('mousedown', e => { if (e.target.closest?.('#marco .site')) e.preventDefault(); });
document.addEventListener('click', e => { const s = e.target.closest?.('#marco .site'); if (!s) return; e.preventDefault(); e.stopPropagation();
  const dia = e.target.closest('.days button')?.dataset.v; if (dia && fecha(dia) >= manana()) { pan.sec = 'dias'; pan.ver = false; history.pushState(null, '', '#panel-dias'); return verDia(dia); }
  const x = buscarCampo(e.target, !!(pan.en && EN[pan.sec])); if (x) irCampo(x); }, true);
document.addEventListener('dragover', e => { if ('panel' in document.body.dataset) e.preventDefault(); });
document.addEventListener('drop', e => { if (!('panel' in document.body.dataset)) return; e.preventDefault(); if (e.target.closest?.('[data-blog]') && e.dataTransfer?.files[0]) return subirBlog(e.dataTransfer.files[0]); const z = e.target.closest?.('[data-suelta]'), a = e.dataTransfer?.files[0]; if (z && a) subirFoto(a, z.dataset.suelta, 'logo' in z.dataset); });
document.addEventListener('toggle', e => { const d = e.target; if (d.dataset?.enc) { if (d.open) pan.enc = d.dataset.enc; else if (pan.enc === d.dataset.enc) pan.enc = ''; } }, true);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (a) { $('.top.open')?.classList.remove('open'); if (a.hash === location.hash) { e.preventDefault(); ruta(); } }
  const b = e.target.closest('[data-a]'); if (b) ACC[b.dataset.a](b, +b.dataset.n);
});
let antes = null, espera;
document.addEventListener('focusin', e => { const g = e.target.closest?.('[data-g]'); if (g && +g.dataset.g !== pan.g) { pan.g = +g.dataset.g; previa(true); } antes = e.target.dataset?.p ? JSON.stringify(S.borrador) : null; });
document.addEventListener('input', e => {
  const t = e.target, p = t.dataset.p; if (!p) return; const k = p.split('.'), u = k.pop(), o = k.reduce((x, y) => x[y], S.borrador);
  if (antes) { pan.deshacer.push(antes); antes = null; }
  o[u] = t.type === 'checkbox' ? t.checked : t.value; const d = SEC[k[0]], n = k.filter(x => x !== 'en').join('.'); if (d.uno && u === d.nombre) $(`[data-t="${n}"]`).textContent = t.value || n.split('.').reduce((x, y) => x[y], S.borrador)[u] || 'Sin nombre';
  if (t.type === 'range') { const f = t.closest('.fot'), y = leer(k.join('.')), n = u.slice(0, -1); $('img', f).style.objectPosition = `${y[n + 'X']}% ${y[n + 'Y']}%`; }
  estado(); clearTimeout(espera); espera = setTimeout(() => { guardar(); previa(); }, 120);
});
// Avisa de lo que la web no podrá mostrar bien, sin impedir el cambio.
function revisar(t) {
  const k = t.dataset.p.split('.').pop(), v = t.value.trim(), p = t.dataset.p;
  if (t.type === 'color') { const [r, g, b] = [1, 3, 5].map(i => { const x = parseInt(v.slice(i, i + 2), 16) / 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); if (1.05 / (.2126 * r + .7152 * g + .0722 * b + .05) < 4.5) aviso('Ese color es claro: el texto blanco encima se leerá mal.'); }
  if (/^dias\..*(abre|cierra)$/i.test(p)) { const o = leer(p.split('.').slice(0, -1).join('.')), q = k.replace(/abre$|cierra$/i, ''), g = x => +o[q ? q + x : x.toLowerCase()]; if (g('Cierra') <= g('Abre')) aviso('La hora de cierre no es posterior a la de apertura: la web dirá «Cerrado» y no dará citas.'); }
  if ((k === 'sabado' || k === 'domingo') && !t.checked) { const x = conCitas(proximos(k === 'domingo' ? 0 : 6)); if (x) aviso(x.trim()); }
  if (['instagram', 'tiktok', 'facebook', 'youtube'].includes(k) && v && !enlace(v)) aviso('Ese enlace no es válido y no saldrá en la web.');
  if (['florida', 'texas', 'whatsapp'].includes(k) && v && digitos(v).length < 10) aviso('A ese teléfono le faltan números.');
}
document.addEventListener('change', e => {
  const t = e.target; if (t.dataset.p) { revisar(t); antes = JSON.stringify(S.borrador); if (t.type === 'checkbox' || t.tagName === 'SELECT' && t.dataset.p.startsWith('dias.')) { const id = t.id; guardar(); panel(); document.getElementById(id)?.focus({ preventScroll: true }); } }
  if (t.dataset.lead) { S.solicitudes.find(x => x.id === t.dataset.lead).estado = t.value; guardar(); panel(); }
  if ((t.id === 'e-blog' || t.id === 'e-reemplazo') && t.files[0]) { const a = t.files[0]; t.value = ''; subirBlog(a, t.dataset.id); }
  if (t.dataset.foto && t.files[0]) subirFoto(t.files[0], t.dataset.foto, 'logo' in t.dataset);
});
// Reduce la foto en el navegador antes de guardarla. WebP ocupa menos; si el navegador no sabe crearlo, usa JPG.
const encoger = (src, logo) => new Promise((bien, mal) => {
  const im = new Image(); im.crossOrigin = 'anonymous'; im.onerror = mal; im.onload = () => { try {
    const r = Math.min(1, (logo ? 600 : 1100) / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.max(1, im.width * r); c.height = Math.max(1, im.height * r);
    const g = c.getContext('2d'); if (!logo) { g.fillStyle = '#a9c9d2'; g.fillRect(0, 0, c.width, c.height); } g.drawImage(im, 0, 0, c.width, c.height);
    let d = logo ? c.toDataURL('image/png') : c.toDataURL('image/webp', .82); if (!logo && !d.startsWith('data:image/webp')) d = c.toDataURL('image/jpeg', .82);
    bien(d); } catch (e) { mal(e); } }; im.src = src;
});
function subirFoto(archivo, p, logo) {
  const u = URL.createObjectURL(archivo);
  encoger(u, logo).then(d => {
    const n = Date.now().toString(36); S.fotos[n] = d; recordar(); ponerFoto(p, 'foto:' + n); if (!guardar()) { ACC.deshacer(); delete S.fotos[n]; guardar(); return; }
    panel(); aviso(`${logo ? 'Logo cambiado' : 'Foto cambiada'}. Pulsa Publicar para que salga en la web.`);
  }, () => aviso(/hei[cf]/i.test(archivo.type + archivo.name) ? 'Las fotos HEIC del iPhone no se pueden leer aquí. Guárdala como JPG y súbela de nuevo.' : 'No se pudo leer esa imagen. Prueba con JPG o PNG.')).finally(() => URL.revokeObjectURL(u));
}
// Carga el blog como primer artículo del borrador o, con id, en el lugar de ese artículo. La web no cambia hasta pulsar Publicar.
async function subirBlog(archivo, id) {
  if (!/\.html?$/i.test(archivo.name)) return aviso('Ese archivo no es una página web. Elige el que termina en .html.');
  if (archivo.size > 2e7) return aviso('El archivo pesa más de 20 MB. Reduce sus imágenes y vuelve a intentarlo.');
  let b; try { b = leerBlog(await textoDe(archivo), archivo.name); } catch { return aviso('No se pudo leer ese archivo.'); }
  if (!b.cuerpo) return aviso('Ese archivo no tiene texto que se pueda publicar.');
  const v = S.borrador.blog, igual = v.find(x => x.id !== id && limpio(x.titulo).toLowerCase() === limpio(b.titulo).toLowerCase()), viejo = id ? v.find(x => x.id === id) : igual, hoy0 = new Date().toLocaleDateString('sv');
  if (id && !viejo) return aviso('Ese artículo ya no existe. Súbelo como blog nuevo.');
  if (!id && viejo && !confirm(`Ya hay un artículo que se llama «${b.titulo}».\n\n¿Reemplazarlo por este archivo?`)) return aviso('No se subió nada: ya hay un artículo con ese título.');
  let foto = b.portada; if (foto) try { const d = await encoger(foto), n = Date.now().toString(36); S.fotos[n] = d; foto = 'foto:' + n; } catch { if (foto.startsWith('data:')) { foto = ''; b.avisos.unshift('No se pudo leer la portada. Súbela en «Foto».'); } }
  recordar(); const x = viejo || { id: 'n' + Date.now().toString(36), visible: true, categoria: '' };
  Object.assign(x, { titulo: b.titulo, autor: b.autor || x.autor || '', texto: b.texto, cuerpo: b.cuerpo, fecha: hoy0, actualizado: hoy0, en: {} }); if (foto || !viejo) { x.foto = foto; delete x.fotoX; delete x.fotoY; encuadrar(x, 'foto'); }
  if (!viejo) v.unshift(x);
  if (viejo && !foto && url(x.foto)) b.avisos = ['El archivo no trae una portada que se pueda usar, así que se queda la anterior. Cámbiala en «Foto» si hace falta.'];
  const mio = marcar(S.borrador.contacto.whatsapp) || marcar(S.borrador.contacto.florida), otro = b.numeros.find(n => n !== mio);
  pan.sec = 'blog'; pan.en = false; pan.sel.blog = x.id;
  pan.subido = { id: x.id, l: [...(viejo ? ['Reemplaza al artículo anterior y lleva la fecha de hoy. «Deshacer» lo recupera.'] : []), ...(x.visible ? [] : ['Está oculto. Para que salga en la web, marca «Listo para publicar».']), ...(id && igual ? ['Hay otro artículo con este mismo título.'] : []), x.categoria ? 'Comprueba que el tema sigue siendo el correcto.' : 'Elige el tema.', 'Revisa el resumen: es el texto que sale en la tarjeta.', ...b.avisos, ...(otro ? [`El botón de WhatsApp usará el número de la web, no el del archivo (+${otro}).`] : []), 'La versión en inglés está vacía. Hasta que la escribas, allí se verá en español.', 'Cuando esté listo, pulsa Publicar.'] };
  if (!guardar()) { ACC.deshacer(); pan.subido = null; return; }
  panel(); previa(true); $('.edit')?.scrollIntoView({ block: 'start' }); aviso('Blog cargado. La web no cambia hasta que pulses Publicar.');
}
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, v = Object.fromEntries(new FormData(f)), cita = f.dataset.f === 'cita';
  const antes = { solicitudes: [...S.solicitudes], suscritos: [...S.suscritos] }, falla = () => { if (guardar()) return false; Object.assign(S, antes); aviso(T('No se pudo guardar en este navegador. Escríbenos por WhatsApp.')); return true; };
  if (f.dataset.f === 'boletin') { if (!S.suscritos.some(x => x.correo.toLowerCase() === v.correo.toLowerCase())) S.suscritos.unshift({ correo: v.correo, idioma, t: new Date().toLocaleDateString('es', { dateStyle: 'long' }) }); if (falla()) return; f.reset(); return aviso(T('Correo apuntado. Es una versión de muestra: no se enviará nada.')); }
  const mal = (n, t) => { const e = f.elements[n]; e.setCustomValidity(t); e.reportValidity(); e.addEventListener('input', () => e.setCustomValidity(''), { once: true }); };
  for (const k in v) v[k] = v[k].trim();
  if (v.nombre.length < 2) return mal('nombre', T('Escribe tu nombre.'));
  if (!/^\d{10,15}$/.test(digitos(v.tel))) return mal('tel', T('Escribe un teléfono con código de área, por ejemplo 954 555 0100.'));
  v.tel = v.tel.replace(/^\D*(\d{3})\D*(\d{3})\D*(\d{4})\D*$/, '+1 ($1) $2-$3'); // sin prefijo se entiende Estados Unidos
  if (f.dataset.f === 'agregar') return agregarCita(v);
  if (!cita && v.texto.length < 5) return mal('texto', T('Escribe tu mensaje.'));
  if (cita && !f.dataset.c) return aviso(T('Elige una hora para tu cita.'));
  if (cita && !dias(pub()).find(x => x.f === f.dataset.dia)?.h.includes(ui.hora)) { ui.hora = null; rehacerAgenda(); return aviso(T('Esa hora ya no está disponible. Elige otra.')); } // ocupada, cerrada o de un día que ya pasó
  S.solicitudes.unshift({ id: 'l' + Date.now().toString(36), nombre: v.nombre, correo: v.correo, tel: v.tel, texto: cita ? 'Reservó una consulta gratuita de 30 minutos.' : v.texto, cita: cita ? f.dataset.c : null, ...(cita ? { dia: f.dataset.dia, hora: ui.hora } : {}), estado: 'Nueva', hace: 'Ahora', idioma }); if (falla()) return;
  if (cita) { ui.hecho = [f.dataset.dia, ui.hora]; ui.hora = null; rehacerAgenda(); } else { f.reset(); aviso(T('Versión de muestra: el mensaje no se ha enviado.')); }
});
// La web y el panel son páginas distintas: si están abiertas a la vez, se mantienen al día.
addEventListener('storage', e => {
  const g = e.key === LLAVE && cargar(e.newValue); if (!g) return; const web0 = JSON.stringify(S.publicado), sol0 = JSON.stringify(S.solicitudes), hora0 = ui.hora; S = g;
  if ('panel' in document.body.dataset) { if (document.activeElement?.dataset.p) estado(); else panel(); } else if (JSON.stringify(S.publicado) !== web0) { const y = scrollY, f = formularios(); web(web.p); reponer(f); scrollTo(0, y); if (hora0 != null && ui.hora == null) aviso(T('Esa hora ya no está disponible. Elige otra.')); } else if (JSON.stringify(S.solicitudes) !== sol0 && !ui.hecho && $('#app #cita')) { // otra cita ocupó una hora
    rehacerAgenda(); if (hora0 != null && ui.hora == null) aviso(T('Esa hora se acaba de ocupar. Elige otra.')); }
});
addEventListener('hashchange', ruta); let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(previa, 150); });
const formularios = () => [...document.querySelectorAll('.site form input,.site form textarea')].filter(e => e.id && e.value).map(e => [e.id, e.value]);
window.claude?.hot?.snapshot?.(() => ({ S, ui, sel: pan.sel, f: formularios() }));
// Lee lo guardado en el navegador. Si está dañado o incompleto devuelve null y se sigue con el contenido inicial.
function cargar(t) {
  try {
    const g = JSON.parse(t), es = o => o && typeof o === 'object' && !Array.isArray(o), bien = c => es(c) && es(c.lista) && es(c.contacto) && Object.keys(INICIAL).every(k => Array.isArray(INICIAL[k]) === Array.isArray(c[k]));
    if (!es(g) || !bien(g.borrador) || !bien(g.publicado)) return null; const l = k => Array.isArray(g[k]) ? g[k] : [];
    const r = { ...g, versiones: l('versiones').filter(v => bien(v?.c)), solicitudes: l('solicitudes'), suscritos: l('suscritos'), fotos: es(g.fotos) ? g.fotos : {} };
    for (const c of [r.borrador, r.publicado, ...r.versiones.map(v => v.c)]) conIngles(c); return r;
  } catch { return null; }
}
function arrancar(d) {
  try { const g = cargar(localStorage.getItem(LLAVE)); if (g) { S = g; const usa = JSON.stringify([S.borrador, S.publicado, S.versiones]); for (const k in S.fotos) if (!usa.includes('foto:' + k)) delete S.fotos[k]; } localStorage.removeItem('cpirela-prototipo-1'); } catch { }
  if (d?.S) { S = d.S; for (const c of [S.borrador, S.publicado, ...S.versiones.map(v => v.c)]) conIngles(c); Object.assign(ui, d.ui); pan.sel = d.sel || {}; }
  if (!('panel' in document.body.dataset)) { let l = new URLSearchParams(location.search).get('lang'); try { l ||= localStorage.getItem('cpirela-idioma'); } catch { } if (l === 'en') idioma = 'en'; } // sin elección previa, español
  ruta(); reponer(d?.f || []);
}
window.claude?.hot?.ready ? window.claude.hot.ready(arrancar) : arrancar(window.claude?.hot?.data);
