// Títulos, botones, etiquetas y fotos de las páginas. Cada sección es un apartado del panel, dividido en grupos.
// Campo: [clave, etiqueta en el panel, tipo, texto inicial, ayuda]. Tipo «fijo»: si se deja vacío vuelve el texto inicial.
// El inglés inicial sale de UI_EN (o de EN_TEXTOS cuando el texto no pasa por T()).
const TEXTOS = {
  inicio: {
    t: 'Títulos y fotos de Inicio', grupos: [
<<<<<<< HEAD
      { g: 'Situaciones', ir: ['situaciones', 'Cambiar las opciones de la lista'], pag: 'inicio', ver: 'situaciones', campos: [
        ['sitTitulo', 'Título', '', '¿Cuál es tu situación?'], ['sitTexto', 'Texto', 'area', 'Elige la que más se parece a la tuya y te llevamos al servicio que la resuelve.'],
        ['sitFoto', 'Foto', 'foto', 'img/carta-irs.jpg'], ['sitAlt', 'Descripción de la foto', '', 'Una mujer habla por teléfono mientras lee una carta', 'No se ve en la página. La usan Google y las personas ciegas']] },
      { g: 'Servicios', ir: ['servicios', 'Cambiar la foto y el texto de cada servicio'], pag: 'inicio', ver: 'servicios', campos: [['svcTitulo', 'Título', '', '¿Con qué te ayudamos?'], ['svcBoton', 'Texto del botón', 'fijo', 'Ver pasos y documentos']] },
      { g: 'Pasos para abrir la LLC', ir: ['servicios', 'Cambiar los pasos en el servicio Empresas'], pag: 'inicio', ver: 'camino', campos: [['llcTitulo', 'Título', '', 'Tu LLC, del registro a la cuenta bancaria'], ['llcTexto', 'Texto', 'area', 'Esto es lo que incluye el servicio de apertura.', 'Los pasos se cambian en Servicios, dentro de Empresas']] },
      { g: 'Fechas fiscales', ir: ['fechas', 'Cambiar las fechas'], pag: 'inicio', ver: 'fechas', campos: [['fecTitulo', 'Título', '', 'Próximas fechas fiscales'], ['fecTexto', 'Texto', 'area', 'Escríbenos con tiempo y llegamos juntos.']] },
      { g: 'Frase de Cristina y cifras', ir: ['portada', 'Cambiar la frase y los números'], pag: 'inicio', ver: 'cita', campos: [
        ['firma', 'Nombre bajo la frase', '', 'Cristina Pirela'], ['fraseFoto', 'Foto', 'foto', 'img/cristina-rosa.jpg'], ['fraseAlt', 'Descripción de la foto', '', 'Cristina Pirela con traje beige'],
        ['casosT', 'Nombre de la primera cifra', '', 'casos', 'Los números se cambian en Portada'], ['clientesT', 'Nombre de la segunda cifra', '', 'clientes'], ['consultasT', 'Nombre de la tercera cifra', '', 'consultas']] },
      { g: 'Artículos', ir: ['blog', 'Cambiar las fotos y los textos de los artículos'], pag: 'inicio', ver: 'blog', campos: [['blogTitulo', 'Título', '', 'Aprende antes de declarar'], ['blogEnlace', 'Texto del enlace', '', 'Ver todos los artículos']] },
      { g: 'Preguntas', ir: ['preguntas', 'Cambiar las preguntas'], pag: 'inicio', ver: 'preguntas', campos: [['pregTitulo', 'Título', '', 'Consultas comunes']] },
      { g: 'Boletín y lista de documentos', ir: ['lista', 'Cambiar la lista de documentos'], pag: 'inicio', ver: 'recibe', campos: [
=======
      { g: 'Situaciones', pag: 'inicio', ver: 'situaciones', campos: [
        ['sitTitulo', 'Título', '', '¿Cuál es tu situación?'], ['sitTexto', 'Texto', 'area', 'Elige la que más se parece a la tuya y te llevamos al servicio que la resuelve.'],
        ['sitFoto', 'Foto', 'foto', 'img/carta-irs.jpg'], ['sitAlt', 'Descripción de la foto', '', 'Una mujer habla por teléfono mientras lee una carta', 'No se ve en la página. La usan Google y las personas ciegas']] },
      { g: 'Servicios', pag: 'inicio', ver: 'servicios', campos: [['svcTitulo', 'Título', '', '¿Con qué te ayudamos?'], ['svcBoton', 'Texto del botón', 'fijo', 'Ver pasos y documentos']] },
      { g: 'Pasos para abrir la LLC', pag: 'inicio', ver: 'camino', campos: [['llcTitulo', 'Título', '', 'Tu LLC, del registro a la cuenta bancaria'], ['llcTexto', 'Texto', 'area', 'Esto es lo que incluye el servicio de apertura.', 'Los pasos se cambian en Servicios, dentro de Empresas']] },
      { g: 'Fechas fiscales', pag: 'inicio', ver: 'fechas', campos: [['fecTitulo', 'Título', '', 'Próximas fechas fiscales'], ['fecTexto', 'Texto', 'area', 'Escríbenos con tiempo y llegamos juntos.']] },
      { g: 'Frase de Cristina y cifras', pag: 'inicio', ver: 'cita', campos: [
        ['firma', 'Nombre bajo la frase', '', 'Cristina Pirela'], ['fraseFoto', 'Foto', 'foto', 'img/cristina-rosa.jpg'], ['fraseAlt', 'Descripción de la foto', '', 'Cristina Pirela con traje beige'],
        ['casosT', 'Nombre de la primera cifra', '', 'casos', 'Los números se cambian en Portada'], ['clientesT', 'Nombre de la segunda cifra', '', 'clientes'], ['consultasT', 'Nombre de la tercera cifra', '', 'consultas']] },
      { g: 'Artículos', pag: 'inicio', ver: 'blog', campos: [['blogTitulo', 'Título', '', 'Aprende antes de declarar'], ['blogEnlace', 'Texto del enlace', '', 'Ver todos los artículos']] },
      { g: 'Preguntas', pag: 'inicio', ver: 'preguntas', campos: [['pregTitulo', 'Título', '', 'Consultas comunes']] },
      { g: 'Boletín y lista de documentos', pag: 'inicio', ver: 'recibe', campos: [
>>>>>>> 88f5eec7cb53b235a80ef5bc0c601c1d42cfc32b
        ['bolTitulo', 'Título', '', 'Un correo antes de cada fecha fiscal'], ['bolTexto', 'Texto', 'area', 'Recordatorios y guías cortas en español. Puedes darte de baja cuando quieras.'],
        ['bolCampo', 'Nombre del campo', 'fijo', 'Tu correo'], ['bolBoton', 'Botón para suscribirse', 'fijo', 'Suscribirme'], ['pdfBoton', 'Botón de descarga', 'fijo', 'Descargar en PDF'], ['listaBoton', 'Botón de la lista', 'fijo', 'Ver la lista completa']] }]
  },
  nosotros: {
    t: 'Página Nosotros', grupos: [
      { g: 'Cabecera', pag: 'nosotros', campos: [
        ['titulo', 'Título', 'area', 'Simplificamos tus procesos contables'], ['texto', 'Texto', 'area', 'Te ayudamos a alcanzar tus metas con eficiencia, precisión y tranquilidad.'], ['boton', 'Texto del botón', 'fijo', 'Hablar con Cristina'],
        ['foto', 'Foto', 'foto', 'img/cristina-negro.jpg'], ['fotoAlt', 'Descripción de la foto', '', 'Cristina Pirela con traje negro']] },
      { g: 'Misión y visión', pag: 'nosotros', ver: 'mision', campos: [
        ['mision', 'Textos', 'area', 'Misión: Facilitar el crecimiento y cumplimiento contable de empresas y particulares, con atención personalizada y resultados eficientes.\nVisión: Convertirnos en el aliado preferido de empresarios y emprendedores en EE. UU., por nuestra excelencia y compromiso con su éxito.', 'Una línea por apartado, así: Título: texto'],
        ['misionFoto', 'Foto', 'foto', 'img/documentos.jpg']] },
      { g: 'Cómo trabajamos', pag: 'nosotros', ver: 'valores', campos: [
        ['valTitulo', 'Título', '', 'Cómo trabajamos contigo'],
        ['valores', 'Apartados', 'area', 'Soluciones completas: Desde la apertura de tu empresa hasta la contabilidad y la gestión de tu nómina.\nAtención personalizada: Cada cliente recibe un servicio hecho a medida según sus necesidades.\nExperiencia y compromiso: Trabajamos con empresarios, emprendedores y familias en EE. UU.\nConfidencialidad y ética: Manejo seguro y profesional de toda tu información.', 'Una línea por apartado, así: Título: texto. Puedes añadir o quitar líneas']] }]
  },
  paginas: {
    t: 'Textos de otras páginas', grupos: [
      { g: 'Página Servicios', pag: 'servicios', campos: [['servTitulo', 'Título', '', 'Servicios'], ['servTexto', 'Texto', 'area', 'Servicios contables integrales para empresarios, emprendedores y particulares en Estados Unidos.']] },
      { g: 'Ficha de cada servicio', pag: 'servicio-*', campos: [
        ['fVolver', 'Enlace para volver', '', 'Todos los servicios'], ['fBoton', 'Texto del botón', 'fijo', 'Consultar gratis'], ['fIncluye', 'Título de lo que incluye', '', 'Qué incluye'], ['fDocs', 'Título de los documentos', '', 'Qué documentos necesitas'],
        ['fDocsNota', 'Nota de los documentos', 'area', 'Si te falta alguno, reserva igual. Lo resolvemos en la consulta.'], ['fPasos', 'Título de los pasos', '', 'Cómo lo hacemos'], ['fDudas', 'Título de las preguntas', '', 'Preguntas sobre este servicio']] },
      { g: 'Página Blog', pag: 'blog', campos: [
        ['blogTitulo', 'Título', '', 'Blog'], ['blogTexto', 'Texto', 'area', 'Guías para declarar, abrir y mantener tu empresa.'], ['blogTodos', 'Botón para ver todos los temas', 'fijo', 'Todos'], ['blogLeer', 'Botón del artículo destacado', 'fijo', 'Leer el artículo'], ['blogVacio', 'Mensaje si no hay artículos', '', 'Pronto publicaremos nuevas guías.']] },
      { g: 'Dentro de cada artículo', pag: 'post-*', campos: [
        ['aVolver', 'Enlace para volver', '', 'Volver al blog'], ['aIndice', 'Título del índice', '', 'En este artículo'], ['aAviso', 'Aviso al final', 'area', 'Esta guía es informativa. Tu caso puede tener detalles que cambien la respuesta.'], ['aBoton', 'Texto del botón', 'fijo', 'Consultar mi caso gratis'], ['aMas', 'Título de los artículos relacionados', '', 'Sigue leyendo']] },
      { g: 'Lista de documentos', pag: 'lista', ver: 'hoja', campos: [['lAviso', 'Aviso de seguridad', 'area', 'No envíes estos documentos por correo ni por WhatsApp. En la consulta te indicamos cómo entregarlos de forma segura.']] },
      { g: 'Diagrama de la LLC', pag: 'post-b7', ver: 'diagrama', campos: [
        ['dBien', 'Título del primer dibujo', '', 'LLC bien administrada'], ['dBien1', 'Punto 1', '', 'Cuenta bancaria solo para la empresa'], ['dBien2', 'Punto 2', '', 'Acuerdo operativo firmado'], ['dBien3', 'Punto 3', '', 'Informe anual y licencias al día'],
        ['dMal', 'Título del segundo dibujo', '', 'LLC mal administrada'], ['dMal1', 'Punto 1', '', 'Pagas gastos personales con la empresa'], ['dMal2', 'Punto 2', '', 'No hay contrato ni registros'], ['dMal3', 'Punto 3', '', 'Trámites del estado vencidos'],
        ['dNegocio', 'Cuadro del negocio', '', 'Tu negocio', 'En los dibujos caben unas 15 letras por línea'], ['dNegocio1', 'Cuadro del negocio, línea 2', '', 'Deudas y'], ['dNegocio2', 'Cuadro del negocio, línea 3', '', 'demandas'],
        ['dCasa', 'Casa', '', 'Tu patrimonio'], ['dCasa1', 'Casa, línea 2', '', 'Casa, ahorros,'], ['dCasa2', 'Casa, línea 3', '', 'vehículo'], ['dMuro', 'Muro', '', 'Tu LLC'], ['dPie', 'Texto al pie', 'area', 'Protección de activos: la misma empresa, dos resultados.']] },
      { g: 'Página Contacto', pag: 'contacto', campos: [
        ['cTitulo', 'Título', '', 'Contáctanos'], ['cTexto', 'Texto', 'area', 'Nos encanta saber de ti. Escríbenos o reserva una hora.'], ['cForm', 'Título del formulario', '', 'Déjanos tu mensaje'], ['cAviso', 'Aviso de seguridad', 'area', 'No incluyas tu número de Seguro Social ni documentos fiscales en este formulario.'], ['cBoton', 'Texto del botón', 'fijo', 'Enviar mensaje']] }]
  },
  reserva: {
    t: 'Reserva de citas', grupos: [
<<<<<<< HEAD
      { g: 'Reserva de citas', ir: ['contacto', 'Cambiar horas y días sin citas'], pag: 'inicio', ver: 'agenda', campos: [
=======
      { g: 'Reserva de citas', pag: 'inicio', ver: 'agenda', campos: [
>>>>>>> 88f5eec7cb53b235a80ef5bc0c601c1d42cfc32b
        ['titulo', 'Título', '', 'Reserva tu consulta gratuita'], ['texto', 'Texto', 'area', '30 minutos con Cristina por Google Meet. Cuéntanos tu caso y sal con los siguientes pasos claros.'], ['foto', 'Foto', 'foto', 'img/cristina-retrato.jpg'], ['fotoAlt', 'Descripción de la foto', '', 'Cristina Pirela'],
        ['nota', 'Nota de los días', '', 'Citas de lunes a viernes.', 'Es solo el texto. Los días se cierran en Contacto y horario'], ['vacio', 'Mensaje si no quedan horas', '', 'No hay horas disponibles. Escríbenos por WhatsApp.'], ['boton', 'Texto del botón', 'fijo', 'Reservar'], ['otra', 'Botón después de reservar', 'fijo', 'Hacer otra reserva']] },
      { g: 'Campos de los formularios', pag: 'contacto', campos: [['nombre', 'Nombre', 'fijo', 'Nombre'], ['tel', 'Teléfono', 'fijo', 'Teléfono'], ['correo', 'Correo', 'fijo', 'Correo'], ['mensaje', 'Mensaje', 'fijo', 'Mensaje']] }]
  },
  general: {
    t: 'Logo, menú y pie', grupos: [
      { g: 'Logo y nombre', pag: 'inicio', campos: [['logo', 'Logo', 'logo', 'img/logo.png'], ['pestana', 'Nombre en la pestaña del navegador', 'fijo', 'CPirela Taxes']] },
      { g: 'Menú', pag: 'inicio', campos: [['mInicio', 'Inicio', 'fijo', 'Inicio'], ['mServicios', 'Servicios', 'fijo', 'Servicios'], ['mNosotros', 'Nosotros', 'fijo', 'Nosotros'], ['mBlog', 'Blog', 'fijo', 'Blog'], ['mContacto', 'Contacto', 'fijo', 'Contacto'], ['mMenu', 'Botón del menú en el móvil', 'fijo', 'Menú'], ['mBoton', 'Botón de la derecha', 'fijo', 'Consulta gratis']] },
      { g: 'WhatsApp', pag: 'inicio', campos: [['waBoton', 'Botón de la portada y los servicios', 'fijo', 'Escribir por WhatsApp'], ['waFlota', 'Botón que acompaña al bajar', 'fijo', 'WhatsApp', 'No sale en la vista previa. Lo verás en la web']] },
<<<<<<< HEAD
      { g: 'Pie de página', ir: ['contacto', 'Cambiar teléfonos, dirección, horario y redes'], pag: 'inicio', ver: 'contacto', campos: [
=======
      { g: 'Pie de página', pag: 'inicio', ver: 'contacto', campos: [
>>>>>>> 88f5eec7cb53b235a80ef5bc0c601c1d42cfc32b
        ['empresa', 'Nombre de la empresa', '', 'CPirela Taxes & Consulting'], ['legal', 'Nombre legal', '', 'CPirela Taxes & Consulting, LLC'], ['tel1', 'Nombre del primer teléfono', '', 'Florida'], ['tel2', 'Nombre del segundo teléfono', '', 'Texas'],
        ['horario', 'Título del horario', '', 'Horario'], ['semana', 'Días de la semana', '', 'Lunes a viernes'], ['sabados', 'Sábados', '', 'Sábados'], ['sabCerrado', 'Aviso si cierra los sábados', '', 'Sábados cerrado'], ['escribe', 'Título del correo y las redes', '', 'Escríbenos']] }]
  }
};
const camposDe = s => TEXTOS[s].grupos.flatMap(g => g.campos);
const esFoto = t => t === 'foto' || t === 'logo';
<<<<<<< HEAD
// Parte de la foto que se ve cuando hay que recortarla: [horizontal, vertical] en %. Las fotos con caras altas suben el encuadre.
const POS = { 'img/firma.jpg': [50, 5], 'img/reunion.jpg': [50, 0], 'img/cristina-azul.jpg': [50, 0], 'img/cristina-retrato.jpg': [50, 20], 'img/carta-irs.jpg': [38, 50] };
const posDe = u => POS[u] || (String(u).startsWith('img/') ? [50, 50] : [50, 30]);
const RECORTE = { 'portada.foto': '591/700', 'inicio.sitFoto': '4/5', 'nosotros.misionFoto': '3/2', 'reserva.foto': '1', 'servicios.foto': '2/1', 'blog.foto': '3/2' }; // las demás fotos se ven enteras
const encuadrar = (o, k) => { const p = posDe(o[k]); o[k + 'X'] ??= String(p[0]); o[k + 'Y'] ??= String(p[1]); };
=======
>>>>>>> 88f5eec7cb53b235a80ef5bc0c601c1d42cfc32b
const TX = {}; // texto inicial en español → [sección, clave], para que T() encuentre lo que se cambió en el panel
for (const s in TEXTOS) { INICIAL[s] = {}; for (const [k, , t, v] of camposDe(s)) { INICIAL[s][k] = v; if (!esFoto(t) && !(v in TX)) TX[v] = [s, k, t]; } }
INICIAL.portada.fotoAlt = 'Cristina Pirela';
Object.assign(INICIAL.contacto, { whatsapp: INICIAL.contacto.florida, facebook: '', youtube: '' });
