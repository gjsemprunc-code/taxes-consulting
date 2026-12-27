// Contenido inicial, tomado de taxes-consulting.com (27 dic 2026).
const INICIAL = {
  portada: {
    titulo: 'Establece tu negocio e impulsa el crecimiento de tu empresa',
    texto: 'Soluciones contables y fiscales para emprendedores, empresas y profesionales que buscan estabilidad financiera y cumplimiento normativo en Estados Unidos.',
    boton: 'Reservar consulta gratis',
    foto: 'img/cristina-azul.jpg',
    casos: '827', clientes: '673', consultas: '2.439',
    cita: 'Mi propósito es brindarte soluciones legales y contables claras, efectivas y personalizadas, para que avances con confianza en cada paso.'
  },
  servicios: [
    { id: 's1', nombre: 'Empresas', visible: true, resumen: 'Abre, renueva y mantén en orden tu LLC o corporación.', puntos: 'Apertura de empresas en EE. UU.: LLC, S-Corp y C-Corp\nRenovación: licencias, permisos y documentación\nGestión de propiedad empresarial\nAcuerdos operativos\nLibro corporativo\nCertificados de acciones\nEnmiendas y modificaciones\nCambio de dueño de acciones' },
    { id: 's2', nombre: 'Negocios', visible: true, resumen: 'El día a día de tu operación, resuelto.', puntos: 'Mantenimiento y pagos de nómina\nLicencias y permisos\nImpuestos de venta\nServicios comerciales\nOficina virtual y servicio de correo\nServicio de gerente\nAsistencia para abrir cuentas bancarias\nCreación de planes de negocio' },
    { id: 's3', nombre: 'Impuestos', visible: true, resumen: 'Declaraciones para residentes, no residentes y empresas.', puntos: 'Declaración de personas jurídicas: LLC y corporaciones\nResidentes, no residentes y entidades extranjeras\nFIRPTA: extranjeros con propiedades en EE. UU.\nSolicitud de ITIN\nSolicitud de EIN' },
    { id: 's4', nombre: 'Contabilidad', visible: true, resumen: 'Tus números al día, cada mes y cada año.', puntos: 'Contabilidad mensual y anual: análisis, registro y estados financieros\nNómina: salarios, deducciones y cumplimiento fiscal\nAuditorías contables\nImpuestos de ventas: cálculo y presentación' },
    { id: 's5', nombre: 'Trámites migratorios', visible: true, resumen: 'Orientación y apoyo con tu documentación.', puntos: 'Orientación en trámites de visas y permisos de residencia\nGestión y revisión de documentación migratoria' }
  ],
  fechas: [
    { id: 'f1', fecha: '2027-01-15', nombre: 'Cuarto pago estimado de 2026', quien: 'Personas y autónomos', visible: true },
    { id: 'f2', fecha: '2027-02-01', nombre: 'Entrega de W-2 y 1099-NEC', quien: 'Empresas con empleados o contratistas', visible: true },
    { id: 'f3', fecha: '2027-03-15', nombre: 'Declaración de sociedades y S-Corp', quien: 'Formularios 1065 y 1120-S', visible: true },
    { id: 'f4', fecha: '2027-04-15', nombre: 'Declaración personal y de C-Corp', quien: 'Formularios 1040 y 1120, o prórroga', visible: true },
    { id: 'f5', fecha: '2027-05-01', nombre: 'Informe anual de Florida', quien: 'LLC y corporaciones de Florida', visible: true }
  ],
  blog: [
    { id: 'b1', titulo: '¿No declaraste tus impuestos a tiempo en 2025? Esto es lo que puedes hacer ahora mismo', portada: '1040', texto: '¿Se pasó la fecha límite para declarar impuestos en 2025? No es el fin del mundo.', visible: true },
    { id: 'b2', titulo: 'Ya declaraste tus impuestos… ¿y ahora qué?', portada: '15 abr', texto: '5 pasos clave que debes seguir después del 15 de abril.', visible: true },
    { id: 'b3', titulo: 'Checklist Fiscal 2025: todo lo que debes tener listo para presentar tus impuestos', portada: 'W-2', texto: 'Una preparación adecuada es esencial para presentar tus impuestos sin complicaciones.', visible: true },
    { id: 'b4', titulo: 'Deducciones y créditos fiscales que no puedes dejar pasar en 2025', portada: '− $', texto: 'Una correcta planificación fiscal es esencial para optimizar tu declaración y maximizar tus ahorros.', visible: true },
    { id: 'b5', titulo: 'BOIR 2025: todo lo que necesitas saber', portada: 'BOIR', texto: 'Borrador pendiente de actualizar.', visible: false },
    { id: 'b6', titulo: 'Fechas límite y consecuencias de no presentar tus taxes a tiempo en 2025', portada: 'IRS', texto: 'Cumplir con las fechas límite para la declaración de impuestos en Estados Unidos.', visible: true },
    { id: 'b7', titulo: 'Mitos y verdades sobre una LLC: todo lo que debes saber', portada: 'LLC', texto: 'Lo que probablemente te preguntas cuando piensas en iniciar tu propio negocio.', visible: true }
  ],
  preguntas: [
    { id: 'q1', visible: true, pregunta: '¿Es posible establecer una LLC en Estados Unidos?', respuesta: 'Sí. Es un proceso accesible para muchos emprendedores y puede ayudarte a construir un historial crediticio empresarial y a expandir tus proyectos. Antes conviene consultar las implicaciones de tu caso y la normativa aplicable.' },
    { id: 'q2', visible: true, pregunta: '¿Qué responsabilidades fiscales tiene una LLC?', respuesta: 'Presentar informes anuales y declaraciones federales, estatales y locales; pagar los impuestos sobre los ingresos según tenga uno o varios miembros; renovar cada año ante el estado y, si hay empleados, retener y reportar sus impuestos.' },
    { id: 'q3', visible: true, pregunta: '¿Qué hago después de abrir mi LLC?', respuesta: 'Obtener el EIN, abrir una cuenta bancaria comercial, registrarte en cada estado donde operes, cumplir los requisitos estatales, configurar tu contabilidad, tramitar licencias y contratar un seguro comercial.' },
    { id: 'q4', visible: true, pregunta: '¿Puedo obtener dirección comercial y cuenta bancaria?', respuesta: '¡Sí! Al establecer tu LLC podrás obtener una dirección comercial en Estados Unidos. También te guiamos en el proceso para abrir una cuenta bancaria de manera segura.' },
    { id: 'q5', visible: true, pregunta: '¿Qué tipo de empresas puedo constituir?', respuesta: 'LLC, con protección de activos personales y flexibilidad fiscal; corporaciones C-Corp y S-Corp, con separación de activos y mayor credibilidad; y otras entidades, como sociedades y empresas unipersonales.' }
  ],
  contacto: {
    florida: '+1 (954) 931-8720', texas: '+1 (713) 299-2926', correo: 'cpirela@taxes-consulting.com',
    direccion: '15450 New Barn Rd Ste 200, PMB # 229, Miami Lakes, FL 33014',
    abre: '8', cierra: '17', sabAbre: '8', sabCierra: '12',
    instagram: 'https://www.instagram.com/cpirelataxes/', tiktok: 'https://www.tiktok.com/@cpirelataxes'
  },
  colores: { principal: '#17424f', acento: '#97594a' }
};

const SOLICITUDES = [
  { id: 'l1', nombre: 'Andrés M.', correo: 'andres@example.com', tel: '+1 (305) 555-0142', via: 'Formulario', texto: 'Quiero abrir una LLC en Florida y vivo en Colombia. ¿Qué documentos necesito?', estado: 'Nueva', hace: 'Hoy, 9:12' },
  { id: 'l2', nombre: 'Laura G.', correo: 'laura@example.com', tel: '+1 (713) 555-0167', via: 'Formulario', texto: 'Necesito ayuda con la nómina de mi restaurante, somos 8 empleados.', estado: 'Nueva', hace: 'Ayer, 16:40' },
  { id: 'l3', nombre: 'Miguel R.', correo: 'miguel@example.com', tel: '+1 (954) 555-0119', via: 'Formulario', texto: 'Vendí una propiedad y me hablaron de FIRPTA.', estado: 'Contactada', hace: 'Hace 3 días' }
];
