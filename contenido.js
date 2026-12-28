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
  situaciones: [
    { id: 't1', visible: true, texto: 'Quiero abrir una LLC', detalle: 'Registro, EIN y cuenta bancaria, también si vives fuera de EE. UU.', servicio: 's1' },
    { id: 't2', visible: true, texto: 'Recibí una carta del IRS', detalle: 'La leemos contigo y te decimos qué responder y para cuándo.', servicio: 's3' },
    { id: 't3', visible: true, texto: 'No declaré a tiempo', detalle: 'Todavía puedes ponerte al día y frenar las multas.', servicio: 's3' },
    { id: 't4', visible: true, texto: 'Vendí una propiedad y soy extranjero', detalle: 'Revisamos la retención FIRPTA y lo que puedes recuperar.', servicio: 's3' },
    { id: 't5', visible: true, texto: 'Mi negocio tiene empleados', detalle: 'Nómina, licencias e impuestos de venta al día.', servicio: 's2' },
    { id: 't6', visible: true, texto: 'Mis cuentas están atrasadas', detalle: 'Ordenamos tus registros y retomamos la contabilidad cada mes.', servicio: 's4' }
  ],
  servicios: [
    { id: 's1', nombre: 'Empresas', visible: true, foto: 'img/firma.jpg', resumen: 'Abre, renueva y mantén en orden tu LLC o corporación.', puntos: 'Apertura de empresas en EE. UU.: LLC, S-Corp y C-Corp\nRenovación: licencias, permisos y documentación\nGestión de propiedad empresarial\nAcuerdos operativos\nLibro corporativo\nCertificados de acciones\nEnmiendas y modificaciones\nCambio de dueño de acciones',
      pasos: 'Registro: Inscribimos tu compañía en Estados Unidos.\nAcuerdo operativo: Las reglas entre socios, por escrito.\nEIN: Tu número de identificación de empleador.\nEstado: Inscripción estatal y en la cámara de comercio.\nCuenta bancaria: La resolución necesaria para abrirla.',
      documentos: 'Pasaporte o identificación vigente de cada socio\nDos o tres nombres posibles para la empresa\nDirección de cada socio\nPorcentaje de participación de cada uno\nDescripción breve de la actividad',
      dudas: '¿Puedo abrir una LLC si no vivo en Estados Unidos?\nSí. No necesitas ser residente ni ciudadano para ser dueño de una LLC. Cambian algunos trámites, como la solicitud del EIN.\n\n¿Qué declara una LLC de un solo dueño extranjero?\nEn general debe presentar cada año el formulario 5472 junto con un 1120 informativo, aunque no deba impuestos. La multa por no hacerlo empieza en 25.000 dólares.\n\n¿LLC o corporación?\nDepende de cuántos socios sean, de dónde vivan y de cómo quieran repartir las ganancias. Lo vemos en la consulta gratuita.' },
    { id: 's2', nombre: 'Negocios', visible: true, foto: 'img/reunion.jpg', resumen: 'El día a día de tu operación, resuelto.', puntos: 'Mantenimiento y pagos de nómina\nLicencias y permisos\nImpuestos de venta\nServicios comerciales\nOficina virtual y servicio de correo\nServicio de gerente\nAsistencia para abrir cuentas bancarias\nCreación de planes de negocio',
      pasos: 'Revisión: Vemos qué tienes, qué falta y qué está por vencer.\nPlan: Acordamos qué tareas llevamos nosotros.\nTrámites: Gestionamos licencias, registros y altas.\nSeguimiento: Mantenemos pagos y vencimientos al día.',
      documentos: 'Documentos de registro de la empresa\nCarta del EIN\nLicencias y permisos actuales\nLista de empleados y contratistas\nVentas por estado de los últimos meses',
      dudas: '¿Cuándo tengo que cobrar impuesto de venta?\nCuando tu negocio tiene presencia o ventas suficientes en un estado que grava lo que vendes. Cada estado pone sus reglas.\n\n¿Para qué sirve una oficina virtual?\nPara tener una dirección comercial y recibir correspondencia sin alquilar un local.\n\n¿Un contratista es lo mismo que un empleado?\nNo. La diferencia depende del control que tengas sobre el trabajo, y cambia qué impuestos retienes y qué formularios entregas.' },
    { id: 's3', nombre: 'Impuestos', visible: true, foto: 'img/casa.jpg', resumen: 'Declaraciones para residentes, no residentes y empresas.', puntos: 'Declaración de personas jurídicas: LLC y corporaciones\nResidentes, no residentes y entidades extranjeras\nFIRPTA: extranjeros con propiedades en EE. UU.\nSolicitud de ITIN\nSolicitud de EIN',
      pasos: 'Consulta: Nos cuentas tu caso y te decimos qué te corresponde declarar.\nDocumentos: Reunimos lo necesario con una lista clara.\nPreparación: Elaboramos la declaración y la revisamos contigo.\nPresentación: La enviamos y confirmamos que el IRS la aceptó.',
      documentos: 'Identificación y número de Seguro Social o ITIN\nFormularios W-2 y 1099 recibidos\nDeclaración del año anterior\nComprobantes de gastos y pagos estimados\nCartas del IRS, si recibiste alguna',
      dudas: '¿Qué hago si recibí una carta del IRS?\nNo la ignores. Mira el número de aviso, el año y la fecha límite para responder, y tráela a la consulta.\n\n¿Qué es FIRPTA?\nEs la retención que se aplica cuando una persona extranjera vende una propiedad en Estados Unidos. Puede ser mayor que el impuesto real, y la diferencia se reclama al declarar.\n\n¿Puedo declarar sin Seguro Social?\nSí, con un ITIN. Se solicita con el formulario W-7, normalmente junto con la declaración.' },
    { id: 's4', nombre: 'Contabilidad', visible: true, foto: 'img/portatil.jpg', resumen: 'Tus números al día, cada mes y cada año.', puntos: 'Contabilidad mensual y anual: análisis, registro y estados financieros\nNómina: salarios, deducciones y cumplimiento fiscal\nAuditorías contables\nImpuestos de ventas: cálculo y presentación',
      pasos: 'Diagnóstico: Revisamos el estado de tus registros.\nPuesta al día: Ordenamos los meses pendientes.\nCierre mensual: Registramos y conciliamos tus cuentas.\nInformes: Recibes tus estados financieros explicados.',
      documentos: 'Extractos bancarios y de tarjetas\nFacturas emitidas y recibidas\nRegistros de nómina\nAcceso de solo lectura a tu programa contable, si usas uno\nÚltima declaración de la empresa',
      dudas: '¿Pueden poner al día años atrasados?\nSí. Primero vemos cuántos meses faltan y qué documentos conservas.\n\n¿Necesito cambiar de programa contable?\nLo revisamos en el diagnóstico. Si el tuyo funciona, seguimos con él.\n\n¿Cada cuánto recibo informes?\nLa contabilidad puede ser mensual o anual. La mensual te permite corregir a tiempo.' },
    { id: 's5', nombre: 'Trámites migratorios', visible: true, foto: 'img/cristina-marron.jpg', resumen: 'Orientación y apoyo con tu documentación.', puntos: 'Orientación en trámites de visas y permisos de residencia\nGestión y revisión de documentación migratoria',
      pasos: 'Conversación: Nos cuentas qué trámite estás haciendo.\nRevisión: Comprobamos qué documentos tienes y cuáles faltan.\nOrganización: Ordenamos tu documentación financiera y personal.',
      documentos: 'Pasaporte\nVisa o permiso actual, si tienes\nDeclaraciones de impuestos de los últimos años\nCartas recibidas de inmigración',
      dudas: '¿Dan asesoría legal de inmigración?\nNo. Te ayudamos con la documentación. La asesoría legal corresponde a un abogado o a un representante acreditado.\n\n¿Mis impuestos influyen en un trámite migratorio?\nEn muchos trámites te piden declaraciones de años anteriores, así que conviene tenerlas en orden.' }
  ],
  fechas: [
    { id: 'f1', fecha: '2027-01-15', nombre: 'Cuarto pago estimado de 2026', quien: 'Personas y autónomos', visible: true },
    { id: 'f2', fecha: '2027-02-01', nombre: 'Entrega de W-2 y 1099-NEC', quien: 'Empresas con empleados o contratistas', visible: true },
    { id: 'f3', fecha: '2027-03-15', nombre: 'Declaración de sociedades y S-Corp', quien: 'Formularios 1065 y 1120-S', visible: true },
    { id: 'f4', fecha: '2027-04-15', nombre: 'Declaración personal y de C-Corp', quien: 'Formularios 1040 y 1120, o prórroga', visible: true },
    { id: 'f5', fecha: '2027-05-01', nombre: 'Informe anual de Florida', quien: 'LLC y corporaciones de Florida', visible: true }
  ],
  blog: [
    { id: 'b9', visible: true, categoria: 'Empresas y LLC', foto: 'img/blog-1099.jpg', autor: 'Cristina Pirela Ríos, MBA', fecha: '2026-12-28', actualizado: '2026-12-28', titulo: '¿Tienes 1099 que reportar? Tienes hasta el 1 de febrero de 2027', texto: 'Este año cambió el monto mínimo. Mira a quién debes emitirlo, en qué fecha y qué necesitas reunir.', cuerpo: `Si en 2026 tu negocio le pagó a un contratista, a un proveedor de servicios o al dueño de tu local, es posible que debas emitir un formulario 1099. Este año cambió el monto mínimo, y la fecha del 1099-NEC es el **lunes 1 de febrero de 2027**.

## Qué cambió con la nueva ley
Para los pagos hechos en 2026, la obligación de reportar comienza cuando le pagaste **$2,000 o más en el año** a una misma persona o negocio. Antes comenzaba en $600.

| Pagos hechos hasta 2025 | Se reportan desde $600 |
| Pagos hechos en 2026 | Se reportan desde $2,000 |

Se suma todo lo pagado en el año. Tres pagos de $700 a la misma persona son $2,100, y esos sí se reportan. Desde 2027, el monto puede ajustarse por inflación.

## Qué formulario te corresponde
- **1099-NEC:** servicios de personas que no son tus empleados, como contratistas, diseñadores, choferes, técnicos de reparación o abogados por sus honorarios.
- **1099-MISC:** renta de local u oficina, premios y otros pagos. Algunos tienen otro mínimo; las regalías, por ejemplo, se reportan desde $10.

## Cuándo no tienes que emitirlo
- Pagos personales, que no son de tu negocio.
- Pagos hechos con tarjeta o a través de una red de pagos de terceros. Esos los reporta la entidad que procesa el pago en el 1099-K.
- La mayoría de los pagos a corporaciones. Los servicios legales y médicos sí se reportan. Si le pagaste a una LLC, revisa en su W-9 cómo tributa.

## Fechas que debes anotar
| 1 de febrero de 2027 | **1099-NEC:** entregar la copia al contratista y presentarlo ante el IRS |
| 1 de febrero de 2027 | **1099-MISC:** entregar la copia a quien recibió el pago, en la mayoría de los casos |
| 1 de marzo de 2027 | **1099-MISC:** presentarlo ante el IRS en papel |
| 31 de marzo de 2027 | **1099-MISC:** presentarlo ante el IRS por vía electrónica |

Si en total debes presentar 10 o más declaraciones informativas, contando también los W-2, tienes que hacerlo por vía electrónica.

## Cuánto cuesta presentarlos tarde
El IRS cobra la multa por cada formulario:

| Hasta 30 días tarde | $60 |
| De 31 días tarde al 1 de agosto | $130 |
| Después del 1 de agosto o sin presentar | $340 |
| Si se ignora a propósito | Desde $690, sin tope anual |

## Qué necesitas reunir
- El **W-9** de cada contratista, con su nombre legal, dirección y número de identificación. Pídelo ahora; suele ser lo que más se demora.
- El total que le pagaste a cada uno en 2026 y la forma de pago.
- El nombre legal, la dirección y el EIN de tu negocio.

Si un contratista no te da su número de identificación, podrías tener que retenerle el 24% de sus pagos y enviarlo al IRS.

## ¿Y si tú recibiste los pagos?
Aunque te hayan pagado menos de $2,000 y no recibas un 1099, **ese ingreso se declara igual**.

## ¿No sabes a quién debes emitirle un 1099?
Escríbeme y conversamos. Revisamos tus pagos de 2026 y preparamos tus formularios a tiempo.

[whatsapp] Escríbeme y conversamos

[nota] Información general basada en publicaciones del IRS consultadas en diciembre de 2026. No sustituye una asesoría sobre tu caso particular.` },
    { id: 'b8', visible: true, categoria: 'Declaraciones', foto: 'img/blog-documentos-2026.jpg', autor: 'Cristina Pirela Ríos, MBA', fecha: '2026-12-28', actualizado: '2026-12-28', titulo: 'Qué documentos reunir para tus taxes de 2026', texto: 'Usa esta lista para saber qué guardar y qué cambió este año. Reunirlo desde ahora te evita errores, retrasos y deducciones perdidas.', cuerpo: `La declaración de 2026 se presenta en 2027, y la fecha límite es el **15 de abril de 2027**. Si reúnes tus documentos desde ahora, evitas errores, retrasos en el reembolso y deducciones perdidas. Usa esta lista para saber qué guardar y qué cambió este año.

## 1. Tus datos y los de tu familia
- Identificación con foto, tuya y de tu cónyuge.
- Social Security o ITIN de cada persona que irá en la declaración.
- Copia de tu declaración de 2025.
- Número de ruta y de cuenta bancaria. El IRS está eliminando los cheques de reembolso en papel, así que lo normal será recibirlo por depósito directo.
- Tu IP PIN, si el IRS te asignó uno.

**Si usas ITIN:** revisa que siga vigente. Si no lo usaste en una declaración federal de 2023, 2024 ni 2025, vence el 31 de diciembre de 2026 y tendrás que renovarlo para declarar.

**Si tienes hijos:** para reclamar el Child Tax Credit, cada hijo necesita su propio Social Security. Con ITIN no califica para ese crédito.

## 2. Comprobantes de ingresos
- **W-2** de cada empleo, incluso los de medio tiempo.
- **1099-NEC** si trabajaste por tu cuenta.
- **1099-K** de plataformas y aplicaciones de pago.
- **1099-INT, 1099-DIV y 1099-B** de bancos e inversiones.
- **1099-G** por desempleo, **1099-R** por retiros de jubilación y **SSA-1099** por Social Security.
- **K-1** si eres socio de una LLC o accionista de una S-Corp.
- Rentas cobradas y registros de criptomonedas.

**Cambio importante:** para pagos hechos en 2026, quien te contrató debe emitir el 1099-NEC a partir de $2,000; antes era desde $600. Es posible que no recibas el formulario, pero **ese ingreso se declara igual**. Guarda tus depósitos y facturas.

## 3. Si tienes negocio o trabajas por tu cuenta
- Estado de ganancias y pérdidas del año, o el detalle de ingresos y gastos.
- Estados de cuenta bancarios y de tarjetas del negocio.
- Recibos de gastos, publicidad, seguros, herramientas y equipos.
- Registro de millas con fecha, destino y motivo.
- Los 1099 que emitiste a tus contratistas.
- Comprobantes de los pagos estimados. El último de 2026 vence el **15 de enero de 2027**.

## 4. Deducciones que debes respaldar en 2026
- **Propinas:** hasta $25,000. Busca el código **TP** en la casilla 12 de tu W-2.
- **Horas extra:** hasta $12,500, o $25,000 en declaración conjunta. Busca el código **TT** en la misma casilla.
- **Intereses del préstamo de un auto nuevo:** hasta $10,000. Necesitas el VIN y el comprobante de intereses. El auto debe ser de uso personal, haberse comprado después de 2024 y tener ensamblaje final en EE. UU.
- **Personas de 65 años o más:** $6,000 adicionales por cada persona que califique.
- **Donaciones en efectivo:** hasta $1,000, o $2,000 en declaración conjunta, aunque uses la deducción estándar. Guarda el recibo de la organización.

Las cuatro primeras se reducen según tus ingresos. Para propinas, horas extra y la deducción de 65 años o más, necesitas un número de Social Security válido y, si estás casado, declarar en conjunto.

## 5. Otros comprobantes que suelen faltar
- **1095-A**, si tuviste seguro del Marketplace. No presentes tu declaración sin este formulario. Desde 2026 ya no hay límite en lo que podrías devolver si recibiste ayuda de más.
- **1098** de intereses hipotecarios y recibos de impuestos de la propiedad.
- Pagos de cuidado de niños, con nombre, dirección y número de identificación del proveedor.
- **1098-T** de estudios y **1098-E** de préstamos estudiantiles.
- Cartas que hayas recibido del IRS o de tu estado.

## Fechas que debes anotar
| 15 de enero de 2027 | Último pago estimado de 2026 |
| 1 de febrero de 2027 | Fecha límite para que te entreguen el W-2 y la mayoría de los 1099-NEC |
| 15 de abril de 2027 | Declarar, pagar o pedir la extensión |
| 15 de octubre de 2027 | Declarar, si pediste la extensión |

La extensión te da más tiempo para **presentar**, no para **pagar**.

## ¿Te falta algún documento o no sabes si calificas?
Escríbeme y conversamos. Revisamos tu caso y te digo exactamente qué necesitas.

[whatsapp] Escríbeme y conversamos

[nota] Información general basada en publicaciones del IRS consultadas en diciembre de 2026. No sustituye una asesoría sobre tu caso particular.` },
    { id: 'b7', visible: true, categoria: 'Empresas y LLC', foto: 'img/mitos.jpg', fecha: '2024-01-25', actualizado: '2026-12-27', titulo: 'Mitos y verdades sobre una LLC: todo lo que debes saber', texto: 'Una LLC puede proteger tu casa y tus ahorros, pero solo si la administras bien. Estos son los siete mitos que más escuchamos.', cuerpo: `La LLC es la forma de empresa que eligen muchos emprendedores en Estados Unidos. Es flexible y separa tu patrimonio del negocio. También circulan ideas equivocadas que salen caras.

## Mito 1: necesito ser ciudadano o residente
No. Una persona extranjera puede ser dueña de una LLC. Cambian algunos trámites, como la forma de pedir el EIN, y se añaden obligaciones informativas ante el IRS.

## Mito 2: si soy el único dueño, no necesito acuerdo operativo
Conviene tenerlo siempre. Es el documento que demuestra que la empresa y tú son cosas distintas, y suele pedirlo el banco.

## Mito 3: las LLC no pagan impuestos
Por defecto, las ganancias pasan a la declaración de los dueños, y ahí se pagan. Además, algunos estados cobran sus propios impuestos o tarifas anuales.

## Mito 4: puedo usar mi Seguro Social en lugar del EIN
A veces es posible, pero el EIN hace falta para contratar empleados, y los bancos suelen exigirlo para abrir una cuenta comercial.

## Mito 5: abrir una LLC me baja los impuestos
No de forma automática. Lo que te da es la posibilidad de elegir cómo tributar. Si te conviene la opción S-Corp depende de tus ganancias y de tu situación.

## Mito 6: es complicada de mantener
Es más sencilla que una corporación, pero pide constancia:

- Registros claros de ingresos y gastos
- Una cuenta bancaria solo para la empresa
- El informe anual del estado, que en Florida vence el 1 de mayo

## Mito 7: me protege en cualquier situación
La protección tiene límites. Depende, sobre todo, de cómo administres la empresa.

[diagrama-llc]

También quedas expuesto si firmas un préstamo como garante personal o si causas un daño por negligencia propia.

> Separar tus finanzas, cumplir con el estado y documentar las decisiones es lo que mantiene en pie la protección.` },
    { id: 'b1', visible: true, categoria: 'Cartas y multas', foto: 'img/carta-irs.jpg', fecha: '2025-04-26', actualizado: '2026-12-27', titulo: '¿No declaraste tus impuestos a tiempo? Esto es lo que puedes hacer ahora mismo', texto: 'Se pasó la fecha límite y no es el fin del mundo. Cuanto antes presentes, menos pagas.', cuerpo: `La multa por no presentar crece cada mes. Por eso el primer objetivo es presentar, aunque todavía no puedas pagar.

## Presenta aunque no puedas pagar
La multa por no presentar es del 5 % del impuesto pendiente por cada mes o fracción, hasta el 25 %. La multa por no pagar es del 0,5 % mensual. Presentar detiene la más cara de las dos.

## Pide un plan de pagos
El IRS permite pagar a plazos, y muchas personas lo solicitan por internet. Los intereses siguen corriendo, pero la multa por no pagar baja mientras el plan está vigente.

## Solicita que te reduzcan la multa
Hay dos caminos habituales:

- Primera vez: si cumpliste en los años anteriores, puedes pedir el alivio por primera infracción.
- Causa razonable: una enfermedad, un desastre natural u otra situación fuera de tu control, con documentos que la respalden.

## Comprueba si tu zona tiene prórroga
Cuando hay una declaración de desastre, el IRS suele ampliar los plazos en los condados afectados. Las listas cambian cada año, así que consulta la vigente antes de darte por atrasado.

## Si te deben dinero, no lo pierdas
Si te correspondía un reembolso, normalmente no hay multa por presentar tarde. Pero tienes tres años para reclamarlo. Los reembolsos de 2023 vencen, en general, en abril de 2027.

## Qué hacer esta semana
- Reúne tus ingresos del año: W-2, 1099 y registros del negocio.
- Busca cualquier carta que te haya enviado el IRS.
- Agenda una consulta y presenta cuanto antes.

> Si ya recibiste un aviso, fíjate en la fecha límite para responder. Es distinta de la fecha para declarar.` },
    { id: 'b3', visible: true, categoria: 'Declaraciones', foto: 'img/portatil.jpg', fecha: '2025-02-24', actualizado: '2026-12-27', titulo: 'Checklist fiscal: todo lo que debes tener listo para presentar tus impuestos', texto: 'Los documentos que necesitas y cómo ordenarlos para que declarar sea un trámite y no un problema.', cuerpo: `Casi todos los retrasos empiezan igual: falta un papel. Esta es la lista que conviene completar antes de tu cita.

## Tus ingresos
- W-2 si trabajaste como empleado
- 1099-NEC, 1099-K y 1099-MISC si trabajaste por tu cuenta
- 1099-INT, 1099-DIV y 1099-B por intereses, dividendos e inversiones
- Ingresos por alquileres y ventas de propiedades

Los pagos a contratistas hechos en 2026 se informan en el 1099-NEC a partir de 2.000 dólares, no de 600 como antes. Aunque no recibas el formulario, el ingreso se declara igual.

## Tus gastos y créditos
- Oficina en casa, vehículo, suministros y equipo del negocio
- Intereses hipotecarios, donaciones y gastos médicos
- Matrícula y gastos de estudio
- Cuidado de hijos o dependientes

## Si tienes criptomonedas
Las ventas e intercambios se detallan en el formulario 8949. El error más común es olvidar las operaciones en plataformas de otros países. Descarga el historial completo.

## Si tienes una S-Corp
Los dueños que trabajan en la empresa deben cobrar un salario razonable por nómina. Si hubo beneficios y no hubo nómina, conviene corregirlo antes de declarar.

## Cómo ordenarlo todo
- Digitaliza cada documento y guárdalo en la nube.
- Usa carpetas por tipo: ingresos, gastos, créditos.
- Ponle nombre y año a cada archivo.
- Revisa tu contabilidad cada tres meses.

> Tenemos esta lista en PDF. Puedes descargarla al final de la página.` },
    { id: 'b4', visible: true, categoria: 'Ahorro fiscal', foto: 'img/casa.jpg', fecha: '2025-02-18', actualizado: '2026-12-27', titulo: 'Deducciones y créditos fiscales que no debes dejar pasar', texto: 'Qué puedes reclamar en la declaración de 2026, y qué beneficios ya no existen.', cuerpo: `Una deducción reduce el ingreso sobre el que pagas. Un crédito reduce directamente el impuesto. Los dos exigen comprobantes.

## Crédito por hijos
Para 2026 es de hasta 2.200 dólares por hijo que califique, de los cuales hasta 1.700 pueden devolverse aunque no debas impuestos. Hay límites de ingresos y requisitos de Seguro Social.

## Crédito por ingreso del trabajo
Está pensado para ingresos bajos y moderados. En 2026 el límite va de 19.540 dólares, para una persona soltera sin hijos, a 70.244, para un matrimonio que declara junto con tres o más hijos.

## Cuidado de hijos y dependientes
Si pagaste para que cuidaran a tu hijo o a un familiar mientras trabajabas o buscabas empleo, una parte puede convertirse en crédito.

## Educación
El crédito de oportunidad americana llega a 2.500 dólares por estudiante. El de aprendizaje permanente, a 2.000 por declaración.

## Gastos médicos
Si detallas deducciones, puedes restar la parte que supere el 7,5 % de tu ingreso bruto ajustado.

## Mejoras de energía: ya no
Los créditos por paneles solares y por mejoras de eficiencia en el hogar terminaron para las instalaciones completadas después del 31 de diciembre de 2025. Si te quedó un saldo sin usar del crédito solar de 2025, pregúntanos cómo aprovecharlo.

## Cómo prepararte
- Guarda facturas, contratos y comprobantes de pago.
- Revisa tu situación antes de que termine el año.
- Pregunta cada temporada qué cambió: los montos se ajustan casi todos los años.` },
    { id: 'b2', visible: true, categoria: 'Declaraciones', foto: 'img/emprendedora.jpg', fecha: '2025-04-18', actualizado: '2026-12-27', titulo: 'Ya declaraste tus impuestos… ¿y ahora qué?', texto: 'Cinco pasos después de enviar tu declaración para evitar sorpresas.', cuerpo: `Enviar la declaración no es el último paso. Dedica media hora a esto y te ahorrarás problemas el año que viene.

## 1. Guarda una copia completa
Conserva la declaración y sus comprobantes al menos tres años. Sirven para solicitar préstamos, para trámites migratorios y para responder al IRS.

## 2. Confirma que el IRS la aceptó
Enviada no significa aceptada. Si la presentaste por vía electrónica, debes tener una confirmación. Si fue rechazada, se considera no presentada hasta que la corrijas.

## 3. Sigue tu reembolso
Usa la herramienta "Where's My Refund?" de la página del IRS. La mayoría llega en unos 21 días si se presentó por internet. Si tarda más, puede haber una revisión o un dato por aclarar.

## 4. Cumple tu plan de pagos
Si quedaste debiendo, respeta las fechas acordadas. Si un mes no puedes, avisa antes de fallar: hay más opciones antes que después.

## 5. Prepara el próximo año
- Revisa ingresos y gastos cada mes.
- Ajusta tu retención si debiste mucho o te devolvieron demasiado.
- Si trabajas por tu cuenta, calcula los pagos estimados de cada trimestre.

> ¿Encontraste un error después de enviarla? Se corrige con el formulario 1040-X.` },
    { id: 'b6', visible: true, categoria: 'Cartas y multas', foto: 'img/documentos.jpg', fecha: '2025-02-08', actualizado: '2026-12-27', titulo: 'Fechas límite y consecuencias de no presentar tus taxes a tiempo', texto: 'Las fechas de 2027, cuánto cuesta retrasarse y cómo evitarlo.', cuerpo: `El calendario fiscal tiene pocas fechas, pero cada una cuenta. Estas son las que afectan a la mayoría.

## Las fechas de 2027
- 15 de marzo: sociedades y S-Corp.
- 15 de abril: declaración personal y C-Corp.
- 15 de junio: ciudadanos y residentes que viven fuera del país.
- 15 de octubre: quienes pidieron prórroga para su declaración personal.

## La prórroga no aplaza el pago
Te da más tiempo para presentar, no para pagar. Si calculas que vas a deber, paga una estimación antes del 15 de abril.

## Cuánto cuesta retrasarse
- No presentar: 5 % del impuesto pendiente por mes, hasta el 25 %.
- No pagar: 0,5 % mensual, hasta el 25 %.
- Intereses: se calculan cada día sobre lo que debes.

Cuando las dos multas coinciden en un mes, suman un 5 %, no un 5,5 %. Por ejemplo, quien debe 10.000 dólares y presenta un mes tarde sin pagar acumula unos 500 dólares de multa, más intereses.

## Si la deuda se alarga
El IRS envía varios avisos antes de actuar. Si no hay respuesta, puede retener parte del salario, embargar cuentas o registrar un gravamen sobre tus propiedades.

## Cómo evitarlo
- Mantén tus registros al día durante todo el año.
- Pide la prórroga antes del 15 de abril si no llegas.
- Paga lo que puedas y solicita un plan para el resto.` },
    { id: 'b5', visible: false, categoria: 'Empresas y LLC', foto: 'img/firma.jpg', fecha: '2025-02-13', actualizado: '2026-12-27', titulo: 'BOIR: tu empresa creada en Estados Unidos ya no tiene que presentarlo', texto: 'La norma cambió en 2026. Te contamos quién sigue obligado.', cuerpo: `Durante 2024 y 2025 millones de empresas se prepararon para informar quiénes eran sus dueños. Esa obligación ya no existe para la mayoría.

## Qué cambió
En agosto de 2026, FinCEN publicó la norma definitiva. Las empresas creadas en Estados Unidos y sus dueños quedan exentos de presentar el informe de beneficiarios finales, conocido como BOIR.

## Quién sigue obligado
Las empresas creadas en otro país que se registraron para operar en un estado de Estados Unidos, salvo que tengan una exención. Informan sobre sus dueños extranjeros.

## Mi LLC es de Florida y yo soy extranjero
Lo que cuenta es dónde se creó la empresa. Una LLC de Florida es una empresa estadounidense, aunque su dueño viva fuera.

## Cuidado con las estafas
- Presentar el informe ante FinCEN es gratis.
- Desconfía de cartas y correos que exijan un pago urgente por el BOIR.
- Los bancos sí pueden pedirte datos de los dueños al abrir una cuenta. Es otro requisito.` }
  ],
  lista: {
    titulo: 'Documentos para tu declaración de impuestos',
    texto: 'Marca lo que ya tienes y trae el resto a tu consulta. No todos los documentos se aplican a tu caso.',
    grupos: `## Datos personales
- Identificación vigente
- Número de Seguro Social o ITIN de cada persona de la declaración
- Declaración del año anterior
- Datos de tu cuenta bancaria para el reembolso

## Ingresos
- W-2 de cada empleo
- 1099-NEC, 1099-K y 1099-MISC
- 1099-INT, 1099-DIV y 1099-B
- Ingresos y gastos de alquileres
- Historial de operaciones con criptomonedas

## Gastos y créditos
- Intereses de la hipoteca e impuestos de la propiedad
- Gastos médicos que pagaste tú
- Donaciones con recibo
- Matrícula universitaria, formulario 1098-T
- Pagos por cuidado de hijos, con los datos del proveedor

## Si tienes un negocio
- Estado de ganancias y pérdidas
- Extractos bancarios de la empresa
- Kilómetros o millas del vehículo
- Pagos estimados hechos durante el año
- Nómina y 1099 entregados a contratistas

## Si tienes cartas del IRS
- Todas las páginas del aviso y su sobre con fecha`
  },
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
    instagram: 'https://www.instagram.com/cpirelataxes/', tiktok: 'https://www.tiktok.com/@cpirelataxes'
  },
  // Días de atención. En «fechas» van solo los días que se salen de lo normal: { '2027-01-03': { abierto: false, nota: 'Viaje' } } o { abierto: true, abre: '9', cierra: '13' }.
  dias: { abre: '8', cierra: '17', sabado: true, sabAbre: '8', sabCierra: '12', domingo: true, domAbre: '8', domCierra: '12', fechas: {} },
  colores: { principal: '#17424f', acento: '#97594a' }
};

const FOTOS = ['cristina-azul', 'cristina-rosa', 'cristina-negro', 'cristina-marron', 'cristina-retrato', 'firma', 'reunion', 'casa', 'portatil', 'emprendedora', 'carta-irs', 'documentos', 'mitos', 'blog-1099', 'blog-documentos-2026'].map(x => `img/${x}.jpg`);

const SOLICITUDES = [
  { id: 'l1', nombre: 'Andrés M.', correo: 'andres@example.com', tel: '+1 (305) 555-0142', via: 'Formulario', texto: 'Quiero abrir una LLC en Florida y vivo en Colombia. ¿Qué documentos necesito?', estado: 'Nueva', hace: 'Hoy, 9:12' },
  { id: 'l2', nombre: 'Laura G.', correo: 'laura@example.com', tel: '+1 (713) 555-0167', via: 'Formulario', texto: 'Necesito ayuda con la nómina de mi restaurante, somos 8 empleados.', estado: 'Nueva', hace: 'Ayer, 16:40' },
  { id: 'l3', nombre: 'Miguel R.', correo: 'miguel@example.com', tel: '+1 (954) 555-0119', via: 'Formulario', texto: 'Vendí una propiedad y me hablaron de FIRPTA.', estado: 'Contactada', hace: 'Hace 3 días' }
];
