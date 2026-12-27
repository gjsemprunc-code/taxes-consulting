// Estado compartido y plantillas de la web pública.
const $ = (s, r = document) => r.querySelector(s), copia = o => JSON.parse(JSON.stringify(o));
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const LLAVE = 'cpirela-prototipo-1';
let S = { borrador: copia(INICIAL), publicado: copia(INICIAL), versiones: [], solicitudes: copia(SOLICITUDES) };
const ui = { servicio: 0, dia: 0, hora: null, hecho: null };
const guardar = () => { try { localStorage.setItem(LLAVE, JSON.stringify(S)); } catch { } };
const digitos = t => String(t).replace(/\D/g, ''), tel = t => `<a href="tel:+${digitos(t)}">${esc(t)}</a>`;
const wa = c => 'https://wa.me/' + digitos(c.contacto.florida);
const url = u => /^(https?:\/\/|img\/|data:image\/)/i.test(u) ? esc(u) : '';
const visibles = l => l.filter(x => x.visible);
const fecha = s => { const [a, m, d] = String(s).split('-').map(Number); return new Date(a, m - 1, d); };
const hoy = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const fmt = (d, o) => isNaN(d) ? '' : d.toLocaleDateString('es', o).replace('.', '');
const hora = h => `${(h % 12) || 12}:00 ${h < 12 ? 'AM' : 'PM'}`;
function aviso(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => e.classList.remove('on'), 3200); }

const PAGS = [['inicio', 'Inicio'], ['servicios', 'Servicios'], ['nosotros', 'Nosotros'], ['blog', 'Blog'], ['contacto', 'Contacto']];
const PASOS = [['Registro', 'Inscribimos tu compañía en Estados Unidos.'], ['Acuerdo operativo', 'Las reglas entre socios, por escrito.'], ['EIN', 'Tu número de identificación de empleador.'], ['Estado', 'Inscripción estatal y en la cámara de comercio.'], ['Cuenta bancaria', 'La resolución necesaria para abrirla.']];

const cabecera = (c, p) => `<header class="top"><div class="in"><a href="#inicio"><img src="img/logo.png" alt="CPirela Taxes & Consulting, inicio"></a>
<button class="menu" data-a="menu" aria-expanded="false">Menú</button><nav aria-label="Principal">${PAGS.map(([h, t]) => `<a href="#${h}"${h === p ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><a class="btn" href="#cita">Consulta gratis</a></div></header>`;
const heroe = c => { const h = c.portada; return `<section class="hero" id="v-portada"><div class="in"><div class="t"><h1>${esc(h.titulo)}</h1><p>${esc(h.texto)}</p><div class="acts"><a class="btn" href="#cita">${esc(h.boton)}</a><a class="btn line" href="${wa(c)}">Escribir por WhatsApp</a></div></div><div class="arch"><img src="${url(h.foto)}" alt="Cristina Pirela"></div></div></section>`; };
function servicios(c) {
  const l = visibles(c.servicios); if (!l.length) return ''; const i = Math.min(ui.servicio, l.length - 1), s = l[i];
  return `<section class="band" id="v-servicios"><div class="in"><h2>¿Con qué te ayudamos?</h2><div class="svc"><div class="tabs" role="tablist" aria-label="Servicios">${l.map((x, n) => `<button role="tab" aria-selected="${n === i}" data-a="servicio" data-n="${n}">${esc(x.nombre)}</button>`).join('')}</div>
<div class="sheet" role="tabpanel"><h3>${esc(s.resumen)}</h3>${puntos(s)}<a class="btn" href="#cita">Consultar sobre este servicio</a></div></div></div></section>`;
}
const puntos = s => `<ul class="tick">${s.puntos.split('\n').filter(x => x.trim()).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const camino = () => `<section class="band path"><div class="in"><h2>Tu LLC, del registro a la cuenta bancaria</h2><p class="lead">Esto es lo que incluye el servicio de apertura.</p><ol class="steps">${PASOS.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol></div></section>`;
const cristina = c => { const h = c.portada; return `<section class="band about" id="v-cita"><div class="in"><img src="img/cristina-rosa.jpg" alt="Cristina Pirela con traje beige"><div class="t"><blockquote>“${esc(h.cita)}”</blockquote><p class="who">Cristina Pirela</p><div class="nums">${[[h.casos, 'casos'], [h.clientes, 'clientes'], [h.consultas, 'consultas']].filter(x => x[0]).map(([n, t]) => `<div><b>${esc(n)}</b>${t}</div>`).join('')}</div></div></div></section>`; };
function fechas(c) {
  const l = visibles(c.fechas).map(f => ({ ...f, d: fecha(f.fecha) })).filter(f => f.d >= hoy()).sort((a, b) => a.d - b.d).slice(0, 5); if (!l.length) return '';
  return `<section class="band" id="v-fechas"><div class="in"><h2>Próximas fechas fiscales</h2><p class="lead">Escríbenos con tiempo y llegamos juntos.</p><ul class="dates">${l.map((f, i) => { const n = Math.round((f.d - hoy()) / 864e5); return `<li${i ? '' : ' class="next"'}><time datetime="${esc(f.fecha)}">${fmt(f.d, { day: 'numeric', month: 'short' })}</time><div><b>${esc(f.nombre)}</b><span>${esc(f.quien)}</span></div><span class="left">${n === 0 ? 'Hoy' : n === 1 ? 'Mañana' : `Faltan ${n} días`}</span></li>`; }).join('')}</ul></div></section>`;
}
const tarjetas = l => `<ul class="posts">${l.map(p => `<li><a href="#post-${esc(p.id)}"><div class="cover" aria-hidden="true">${esc(p.portada)}</div><h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p></a></li>`).join('')}</ul>`;
const blogInicio = c => visibles(c.blog).length ? `<section class="band" id="v-blog" style="padding-top:0"><div class="in"><h2>Aprende antes de declarar</h2>${tarjetas(visibles(c.blog).slice(0, 3))}</div></section>` : '';
const preguntas = c => visibles(c.preguntas).length ? `<section class="band faq" id="v-preguntas" style="padding-top:0"><div class="in two"><h2>Consultas comunes</h2><div>${visibles(c.preguntas).map((q, i) => `<details${i ? '' : ' open'}><summary>${esc(q.pregunta)}</summary><p>${esc(q.respuesta)}</p></details>`).join('')}</div></div></section>` : '';

function dias(c) { // próximos días abiertos según el horario del panel
  const k = c.contacto, r = [], d = hoy();
  for (let i = 0; i < 21 && r.length < 6; i++) { d.setDate(d.getDate() + 1); const w = d.getDay(); if (!w || /^(0-1|11-25)$/.test(d.getMonth() + '-' + d.getDate())) continue; const [a, b] = w === 6 ? [+k.sabAbre, +k.sabCierra] : [+k.abre, +k.cierra]; if (b > a) r.push({ d: new Date(d), h: Array.from({ length: b - a }, (_, n) => a + n) }); }
  return r;
}
function agenda(c) {
  const l = dias(c), dia = l[Math.min(ui.dia, l.length - 1)], ocup = S.solicitudes.filter(x => x.cita).map(x => x.cita), clave = h => fmt(dia.d, { day: 'numeric', month: 'long' }) + ', ' + hora(h);
  return `<section class="band book" id="cita"><div class="in two"><div><h2>Reserva tu consulta gratuita</h2><p class="lead">30 minutos con Cristina por Google Meet. Cuéntanos tu caso y sal con los siguientes pasos claros.</p></div>
<div class="card">${ui.hecho ? `<div class="done"><h3>Cita de prueba registrada</h3><p>${esc(ui.hecho)}, hora de Florida. Esta es una versión de muestra: la reserva no se ha enviado.</p></div><button class="btn line" data-a="otra">Hacer otra reserva</button>` : !dia ? '<p>No hay horas disponibles. Escríbenos por WhatsApp.</p>' : `<div class="pick days" role="group" aria-label="Día">${l.map((x, n) => `<button data-a="dia" data-n="${n}" aria-pressed="${x === dia}">${fmt(x.d, { weekday: 'short' })}<b>${x.d.getDate()}</b>${fmt(x.d, { month: 'short' })}</button>`).join('')}</div>
<div class="pick hours" role="group" aria-label="Hora">${dia.h.filter(h => !ocup.includes(clave(h))).map(h => `<button data-a="hora" data-n="${h}" aria-pressed="${h === ui.hora}">${hora(h)}</button>`).join('') || 'Este día está completo.'}</div><p class="note">Hora de Florida (ET). Versión de muestra: las reservas todavía no se envían.</p>
<form class="fields" data-f="cita" data-c="${ui.hora == null ? '' : esc(clave(ui.hora))}"><label>Nombre<input id="c-nombre" name="nombre" required autocomplete="name"></label><label>Teléfono<input id="c-tel" name="tel" type="tel" required autocomplete="tel"></label><label class="wide">Correo<input id="c-correo" name="correo" type="email" required autocomplete="email"></label><button class="btn wide">Reservar</button></form>`}</div></div></section>`;
}
const pie = c => { const k = c.contacto; return `<footer class="band foot" id="v-contacto"><div class="in"><div><p class="serif">CPirela Taxes & Consulting</p><p>${esc(k.direccion)}</p></div><div><b>Florida</b>${tel(k.florida)}<br><br><b>Texas</b>${tel(k.texas)}</div><div><b>Horario</b>Lunes a viernes<br>${hora(+k.abre)} a ${hora(+k.cierra)}<br>${+k.sabCierra > +k.sabAbre ? `Sábados<br>${hora(+k.sabAbre)} a ${hora(+k.sabCierra)}` : 'Sábados cerrado'}</div><div><b>Escríbenos</b><a href="mailto:${esc(k.correo)}">${esc(k.correo)}</a><br><a href="${url(k.instagram)}">Instagram</a><br><a href="${url(k.tiktok)}">TikTok</a></div><p class="legal">© ${new Date().getFullYear()} CPirela Taxes & Consulting, LLC. Versión de muestra en revisión.</p></div></footer>`; };

const cab = (t, l) => `<section class="band path"><div class="in"><h1 class="serif" style="font-size:clamp(34px,5cqi,54px)">${t}</h1><p class="lead">${l}</p></div></section>`;
const CUERPO = {
  inicio: c => heroe(c) + servicios(c) + camino() + fechas(c) + cristina(c) + '<div style="height:clamp(56px,8cqi,104px)"></div>' + blogInicio(c) + preguntas(c) + agenda(c),
  servicios: c => cab('Servicios', 'Servicios contables integrales para empresarios, emprendedores y particulares en Estados Unidos.') + `<section class="band"><ul class="in list">${visibles(c.servicios).map(s => `<li><div><h2>${esc(s.nombre)}</h2><p class="lead">${esc(s.resumen)}</p></div>${puntos(s)}</li>`).join('')}</ul></section>` + agenda(c),
  nosotros: c => cab('Simplificamos tus procesos contables', 'Te ayudamos a alcanzar tus metas con eficiencia, precisión y tranquilidad.') + `<section class="band"><div class="in values">${[['Misión', 'Facilitar el crecimiento y cumplimiento contable de empresas y particulares, con atención personalizada y resultados eficientes.'], ['Visión', 'Convertirnos en el aliado preferido de empresarios y emprendedores en EE. UU., por nuestra excelencia y compromiso con su éxito.'], ['Soluciones completas', 'Desde la apertura de tu empresa hasta la contabilidad y la gestión de tu nómina.'], ['Atención personalizada', 'Cada cliente recibe un servicio hecho a medida según sus necesidades.'], ['Experiencia y compromiso', 'Trabajamos con empresarios, emprendedores y familias en EE. UU.'], ['Confidencialidad y ética', 'Manejo seguro y profesional de toda tu información.']].map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>` + cristina(c) + agenda(c),
  blog: c => cab('Blog', 'Guías para declarar, abrir y mantener tu empresa.') + `<section class="band" style="padding-top:20px"><div class="in">${tarjetas(visibles(c.blog))}</div></section>`,
  contacto: c => cab('Contáctanos', 'Nos encanta saber de ti. Escríbenos o reserva una hora.') + `<section class="band"><div class="in two"><div><h2>Déjanos tu mensaje</h2><p class="lead">No incluyas tu número de Seguro Social ni documentos fiscales en este formulario.</p><p class="note" style="margin-top:14px">Versión de muestra: los mensajes todavía no se envían.</p></div><form class="fields" data-f="mensaje"><label>Nombre<input id="m-nombre" name="nombre" required autocomplete="name"></label><label>Teléfono<input id="m-tel" name="tel" type="tel" required autocomplete="tel"></label><label class="wide">Correo<input id="m-correo" name="correo" type="email" required autocomplete="email"></label><label class="wide">Mensaje<textarea id="m-texto" name="texto" rows="5" required></textarea></label><button class="btn wide">Enviar mensaje</button></form></div></section>` + agenda(c)
};
function articulo(c, id) {
  const p = visibles(c.blog).find(x => x.id === id); if (!p) return cab('Artículo no disponible', '<a href="#blog">Volver al blog</a>');
  return `<section class="band"><article class="in art"><a href="#blog">Volver al blog</a><h1 style="font-size:clamp(30px,4.6cqi,48px);margin-top:20px">${esc(p.titulo)}</h1><div class="cover" aria-hidden="true">${esc(p.portada)}</div><p style="font-size:19px">${esc(p.texto)}</p><p class="note" style="margin-top:24px">Prototipo: el artículo completo se trae desde la web actual durante la migración.</p></article></section>` + agenda(c);
}
const marca = c => `--deep:${/^#[0-9a-f]{6}$/i.test(c.colores.principal) ? c.colores.principal : '#17424f'};--rust:${/^#[0-9a-f]{6}$/i.test(c.colores.acento) ? c.colores.acento : '#97594a'}`;
const sitio = (c, p) => `<div class="site" style="${marca(c)}">${cabecera(c, p.startsWith('post-') ? 'blog' : p)}<main>${p.startsWith('post-') ? articulo(c, p.slice(5)) : CUERPO[p](c)}</main>${pie(c)}</div>`;
