import type { Metadata } from "next";
import { DocumentoLegal, type Apartado } from "@/components/legal/DocumentoLegal";
import { metadatos } from "@/lib/metadatos";
import { SITE, VIGENCIA } from "@/lib/site";

export const metadata: Metadata = metadatos({
  titulo: "Política de privacidad",
  descripcion:
    "Qué datos recibe RED AI a través de este sitio, para qué se usan y quiénes participan.",
  ruta: "/privacidad",
});

const APARTADOS: Apartado[] = [
  {
    id: "responsable",
    titulo: "Responsable de los datos",
    contenido: (
      <>
        <p>
          El responsable del tratamiento es {SITE.fundador}, persona natural, que opera
          comercialmente bajo el nombre {SITE.nombre}.
        </p>
        <ul>
          <li>Domicilio: {SITE.domicilio}.</li>
          <li>Correo para solicitudes sobre datos personales: {SITE.correo}.</li>
          <li>WhatsApp: {SITE.telefono}.</li>
        </ul>
      </>
    ),
  },
  {
    id: "datos",
    titulo: "Qué datos se reciben",
    contenido: (
      <ul>
        <li>
          <strong>Formulario de contacto.</strong> Nombre, necesidad, descripción y, si los escribes,
          empresa, sitio web y plazo. El sitio no guarda estas respuestas: prepara un mensaje que tú
          envías por WhatsApp. El mensaje incluye tu autorización, la fecha y hora que marca tu
          equipo al darla y la versión de esta política.
        </li>
        <li>
          <strong>WhatsApp.</strong> Tu número, tu nombre de perfil y lo que nos escribas.
        </li>
        <li>
          <strong>Chat del sitio.</strong> Tus mensajes, un identificador de la conversación y un
          código calculado a partir de la dirección IP para limitar abusos. También puede registrar
          el nombre, el contacto y los detalles que compartas, y generar un resumen de la
          conversación.
        </li>
        <li>
          <strong>Datos técnicos de la visita.</strong> Los proveedores de alojamiento procesan datos
          como la dirección IP, el navegador y la página solicitada para entregar y proteger el sitio.
        </li>
      </ul>
    ),
  },
  {
    id: "finalidades",
    titulo: "Para qué se usan",
    contenido: (
      <>
        <ul>
          <li>Responder tu consulta y orientarte.</li>
          <li>Preparar un diagnóstico o una cotización, si los pides.</li>
          <li>Dar seguimiento a la conversación.</li>
          <li>Proteger el chat contra usos abusivos.</li>
        </ul>
        <p>
          Si queremos usar tus datos para algo distinto, como envíos comerciales, te pediremos
          autorización antes.
        </p>
      </>
    ),
  },
  {
    id: "autorizacion",
    titulo: "Autorización y constancia",
    contenido: (
      <>
        <p>
          En el formulario de contacto debes marcar una casilla para autorizar el tratamiento de tus
          datos. Esa autorización sirve para atender tu solicitud y no incluye publicidad. Queda
          escrita en el mensaje de WhatsApp que preparas, con estas limitaciones:
        </p>
        <ul>
          <li>El sitio no guarda una copia. Solo la recibimos si envías el mensaje.</li>
          <li>Puedes cambiar o borrar ese texto antes de enviarlo.</li>
          <li>La fecha y la hora salen del reloj de tu equipo. El sitio no las verifica.</li>
          <li>Solo podemos consultarla mientras se conserve la conversación de WhatsApp.</li>
        </ul>
        <p>
          Esta casilla y su constancia existen solo en el formulario de contacto. Los botones que
          abren WhatsApp directamente y el chat del sitio no las incluyen.
        </p>
      </>
    ),
  },
  {
    id: "asistente",
    titulo: "Respuestas con inteligencia artificial",
    contenido: (
      <>
        <p>
          El chat del sitio usa inteligencia artificial para responder. Para hacerlo, el contenido de
          la conversación se envía a Google Gemini. Si no responde, el chat puede usar OpenAI.
        </p>
        <p>
          También se usa inteligencia artificial para resumir conversaciones y registrar datos que
          ayuden a atenderte.
        </p>
        <p>
          Cada proveedor aplica sus propias condiciones. Según el tipo de servicio, Google puede usar
          el contenido para mejorar sus productos y permitir que lo revisen personas. No escribas
          información confidencial en el chat.
        </p>
        <p>
          RED AI puede leer las conversaciones para atenderte. Forja, la plataforma del chat, puede
          recibir avisos con fragmentos de mensajes y consultar conversaciones para mostrarlas en su
          panel.
        </p>
      </>
    ),
  },
  {
    id: "terceros",
    titulo: "Proveedores que participan",
    contenido: (
      <>
        <ul>
          <li>Vercel: alojamiento del sitio.</li>
          <li>Cloudflare: servidor y almacenamiento del chat.</li>
          <li>Forja: plataforma y panel del chat.</li>
          <li>Google Gemini y OpenAI: inteligencia artificial del chat.</li>
          <li>Twilio, Telegram y Meta: mensajes que envíes al asistente por esos canales.</li>
          <li>WhatsApp, de Meta: mensajes que decides enviarnos.</li>
          <li>
            Instagram y Facebook, servicios de Meta, y YouTube, servicio de Google: si accedes a
            nuestros perfiles, estas plataformas pueden tratar datos personales conforme a sus propias
            políticas de privacidad.
          </li>
        </ul>
        <p>
          Algunos de estos proveedores procesan datos fuera de Colombia, por ejemplo en Estados
          Unidos.
        </p>
      </>
    ),
  },
  {
    id: "conservacion",
    titulo: "Cuánto tiempo se conservan",
    contenido: (
      <>
        <p>
          Las bases de datos estarán vigentes mientras los datos sean necesarios para las finalidades
          de esta política, o mientras una obligación legal o contractual exija conservarlos. Cuando
          ninguna de esas razones aplique, corresponde eliminarlos.
        </p>
        <p>
          Ese es un criterio, no un plazo fijo ni un borrado automático. Hoy no garantizamos un plazo automático de eliminación para los mensajes, los contactos,
          los casos, los resúmenes ni los demás datos que registra el chat. Tampoco para las
          conversaciones de WhatsApp.
        </p>
        <p>
          El chat no tiene una opción para que borres tus datos directamente. Puedes pedirlo como se
          explica en «Tus derechos». Los proveedores pueden conservar registros según sus propias
          políticas.
        </p>
      </>
    ),
  },
  {
    id: "derechos",
    titulo: "Tus derechos",
    contenido: (
      <>
        <p>Puedes:</p>
        <ul>
          <li>Conocer, actualizar y corregir tus datos.</li>
          <li>
            Pedir prueba de la autorización que diste. La del formulario tiene los límites explicados
            en «Autorización y constancia».
          </li>
          <li>Saber qué uso se les ha dado.</li>
          <li>Pedir que se eliminen o retirar la autorización, cuando corresponda.</li>
          <li>Presentar una queja ante la Superintendencia de Industria y Comercio.</li>
        </ul>
        <p>
          Escribe a {SITE.correo} e indica qué necesitas y el canal o contacto que usaste con
          nosotros. Atenderemos tu solicitud según la Ley 1581 de 2012 y sus normas complementarias.
        </p>
      </>
    ),
  },
  {
    id: "navegador",
    titulo: "Cookies y almacenamiento del navegador",
    contenido: (
      <>
        <p>
          En la revisión técnica del 28 de diciembre de 2026 no se encontraron cookies propias,
          herramientas de analítica ni seguimiento publicitario.
        </p>
        <p>
          Si escribes en el chat, tu navegador guarda un identificador para continuar la
          conversación. Puedes borrarlo al eliminar los datos del sitio en el navegador.
        </p>
        <p>
          Si activamos analítica o publicidad, actualizaremos este apartado antes.
        </p>
      </>
    ),
  },
  {
    id: "sensibles",
    titulo: "Datos sensibles y menores de edad",
    contenido: (
      <>
        <p>
          Para usar el formulario o el chat no necesitas compartir información de salud, claves,
          documentos de identidad ni datos bancarios. Por favor, no los envíes.
        </p>
        <p>
          El sitio y el chat están dirigidos a empresas y personas adultas. Si eres menor de edad, no
          envíes tus datos.
        </p>
      </>
    ),
  },
  {
    id: "vigencia",
    titulo: "Cambios y vigencia",
    contenido: (
      <>
        <p>
          Esta política entra en vigencia el día de su publicación en www.laredai.agency. Esa fecha
          aparece al inicio del documento.
        </p>
        <p>Los cambios se publican en esta página con la fecha en que empiezan a regir.</p>
      </>
    ),
  },
];

export default function Privacidad() {
  return (
    <DocumentoLegal
      titulo="Política de privacidad"
      texto="Qué datos recibe RED AI a través de este sitio, para qué se usan y quiénes participan."
      apartados={APARTADOS}
      vigencia={VIGENCIA.privacidad}
    />
  );
}
