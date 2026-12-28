import type { EstadoAgente } from "./estados";

export type Agente = {
  id: string;
  nombre: string;
  estado: EstadoAgente;
  /** Precisa el estado cuando la palabra sola no basta. */
  etiqueta?: string;
  notaEstado: string;
  resumen: string;
  hace: string[];
  necesita: string[];
  /** Herramientas con las que podría conectarse. No son integraciones ya hechas. */
  integra: string[];
  traspaso: string;
  recorrido: { paso: string; texto: string }[];
};

/* Un agente solo cambia de estado cuando se ha probado. */
export const AGENTES: Agente[] = [
  {
    id: "atencion",
    nombre: "Atención al cliente",
    estado: "Demostración funcional",
    etiqueta: "Demostración funcional en Telegram",
    notaEstado:
      "Responde en Telegram y opera sobre una plataforma de terceros. Otros canales y la conexión con los sistemas de cada empresa se desarrollan y prueban por proyecto.",
    resumen: "Responde preguntas frecuentes con la información de la empresa.",
    hace: [
      "Responde sobre servicios, horarios y condiciones",
      "Pide los datos que faltan para entender la solicitud",
      "Avisa cuando la conversación necesita a una persona",
    ],
    necesita: [
      "Información del negocio revisada y vigente",
      "Un canal de mensajes habilitado",
      "Una persona que reciba los casos",
    ],
    integra: [
      "WhatsApp, correo o chat del sitio",
      "CRM o registro de clientes",
      "Bandeja donde el equipo recibe los casos",
    ],
    traspaso: "Cuando no encuentra la respuesta, hay un reclamo o el cliente lo pide.",
    recorrido: [
      { paso: "Entrada", texto: "«¿Atienden los sábados por la tarde?»" },
      { paso: "Consulta", texto: "Busca el horario en la información de la empresa" },
      { paso: "Decisión", texto: "La respuesta existe y está vigente" },
      { paso: "Salida", texto: "Responde con el horario y ofrece ayuda adicional" },
    ],
  },
  {
    id: "comercial",
    nombre: "Asistente comercial",
    estado: "En desarrollo",
    notaEstado: "Todavía no es una solución terminada ni validada. Se diseña según tu proceso de ventas.",
    resumen: "Entiende qué busca un prospecto y prepara la información para el vendedor.",
    hace: [
      "Identifica la necesidad, el tamaño y la urgencia",
      "Presenta las opciones del catálogo autorizado",
      "Entrega al vendedor un resumen de la conversación",
    ],
    necesita: [
      "Catálogo y condiciones comerciales aprobadas",
      "Criterios para priorizar prospectos",
      "Un CRM o registro donde guardar cada caso",
    ],
    integra: [
      "CRM",
      "Catálogo o inventario",
      "Calendario del vendedor",
    ],
    traspaso: "Antes de negociar, ofrecer un descuento o comprometer una fecha.",
    recorrido: [
      { paso: "Entrada", texto: "«Necesito dotación para 40 personas»" },
      { paso: "Consulta", texto: "Revisa qué líneas del catálogo aplican" },
      { paso: "Decisión", texto: "Pedido por volumen: requiere cotización" },
      { paso: "Salida", texto: "Crea la oportunidad y avisa al vendedor" },
    ],
  },
  {
    id: "seguimiento",
    nombre: "Seguimiento de prospectos",
    estado: "En desarrollo",
    notaEstado: "Todavía no es una solución terminada ni validada. Depende del CRM o registro que uses.",
    resumen: "Retoma las conversaciones y cotizaciones que quedaron sin respuesta.",
    hace: [
      "Detecta cotizaciones sin respuesta",
      "Propone o envía un mensaje de seguimiento",
      "Registra el resultado y la próxima fecha",
    ],
    necesita: [
      "Historial de prospectos con fechas",
      "Autorización del cliente para recibir mensajes",
      "Reglas de frecuencia y de cierre",
    ],
    integra: [
      "CRM con historial de cotizaciones",
      "WhatsApp o correo",
      "Calendario y tareas del equipo",
    ],
    traspaso: "Cuando el prospecto responde con interés, dudas de precio o una objeción.",
    recorrido: [
      { paso: "Entrada", texto: "Cotización enviada hace cinco días, sin respuesta" },
      { paso: "Consulta", texto: "Revisa el historial y la autorización de contacto" },
      { paso: "Decisión", texto: "Corresponde un único recordatorio" },
      { paso: "Salida", texto: "Envía el mensaje y programa la próxima revisión" },
    ],
  },
  {
    id: "reservas",
    nombre: "Reservas y citas",
    estado: "En desarrollo",
    notaEstado: "Todavía no es una solución terminada ni validada. Se integra con tu calendario.",
    resumen: "Ofrece horarios disponibles, agenda, confirma y reprograma.",
    hace: [
      "Consulta la disponibilidad real del calendario",
      "Agenda, confirma, cancela o reprograma",
      "Envía recordatorios antes de la cita",
    ],
    necesita: [
      "Un calendario que permita integración",
      "Duración y reglas de cada servicio",
      "Política de cancelación",
    ],
    integra: [
      "Calendario o software de agenda",
      "WhatsApp o correo para recordatorios",
      "Pagos, si la reserva exige anticipo",
    ],
    traspaso: "Ante una urgencia, un caso especial o un conflicto de horarios.",
    recorrido: [
      { paso: "Entrada", texto: "«¿Puedo pasar mi cita al jueves?»" },
      { paso: "Consulta", texto: "Lee los espacios libres del jueves" },
      { paso: "Decisión", texto: "Hay dos opciones dentro de la política" },
      { paso: "Salida", texto: "El cliente elige y el calendario se actualiza" },
    ],
  },
  {
    id: "soporte",
    nombre: "Soporte",
    estado: "En desarrollo",
    notaEstado: "Todavía no es una solución terminada ni validada. Necesita documentación técnica de partida.",
    resumen: "Recibe incidentes, guía la solución inicial y crea el caso.",
    hace: [
      "Reúne los datos del incidente",
      "Guía los pasos de solución documentados",
      "Clasifica, prioriza y crea el caso",
    ],
    necesita: [
      "Manuales o soluciones ya documentadas",
      "Niveles de prioridad definidos",
      "Una herramienta donde registrar los casos",
    ],
    integra: [
      "Mesa de ayuda o registro de casos",
      "Base de documentación",
      "Avisos al técnico de turno",
    ],
    traspaso: "Si la guía no resuelve el problema o el servicio está detenido.",
    recorrido: [
      { paso: "Entrada", texto: "«No puedo entrar al sistema»" },
      { paso: "Consulta", texto: "Busca la guía de acceso" },
      { paso: "Decisión", texto: "Los pasos no resuelven el problema" },
      { paso: "Salida", texto: "Crea el caso con los datos y avisa al técnico" },
    ],
  },
  {
    id: "operaciones",
    nombre: "Operaciones internas",
    estado: "En desarrollo",
    notaEstado: "Todavía no es una solución terminada ni validada. Se define después de revisar el proceso.",
    resumen: "Ayuda al equipo con tareas repetitivas, documentos y reportes.",
    hace: [
      "Extrae datos de documentos y formularios",
      "Compara la información entre sistemas",
      "Prepara reportes para revisión",
    ],
    necesita: [
      "Un proceso definido, con reglas claras",
      "Acceso limitado a los sistemas necesarios",
      "Una persona que apruebe los resultados",
    ],
    integra: [
      "Correo y carpetas compartidas",
      "Software contable o administrativo",
      "Hojas de cálculo y bases de datos",
    ],
    traspaso: "Antes de aprobar pagos, borrar datos o enviar información fuera de la empresa.",
    recorrido: [
      { paso: "Entrada", texto: "Llega una factura de proveedor" },
      { paso: "Consulta", texto: "Compara valores con la orden de compra" },
      { paso: "Decisión", texto: "Hay una diferencia en la cantidad" },
      { paso: "Salida", texto: "Prepara la nota y pide aprobación" },
    ],
  },
];
