import type { Metadata } from "next";
import { DocumentoLegal, type Apartado } from "@/components/legal/DocumentoLegal";
import { Pendiente } from "@/components/ui/Pendiente";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad (borrador)",
  robots: { index: false, follow: false },
};

const APARTADOS: Apartado[] = [
  {
    id: "responsable",
    titulo: "Responsable de los datos",
    contenido: (
      <ul>
        <li>Nombre comercial: {SITE.nombre}.</li>
        <li>
          <Pendiente>razón social o nombre de la persona natural</Pendiente>
        </li>
        <li>
          <Pendiente>NIT o identificación tributaria</Pendiente>
        </li>
        <li>
          <Pendiente>domicilio</Pendiente>
        </li>
        <li>
          <Pendiente>correo para solicitudes sobre datos personales</Pendiente>
        </li>
      </ul>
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
          envías por WhatsApp.
        </li>
        <li>
          <strong>WhatsApp.</strong> Tu número, tu nombre de perfil y lo que nos escribas.
        </li>
        <li>
          <strong>Chat del sitio.</strong> Tus mensajes, un identificador de la conversación y un
          código calculado a partir de la dirección IP para limitar abusos. También puede registrar
          el nombre, el contacto y los detalles que compartas.
        </li>
        <li>
          <strong>Datos técnicos de la visita.</strong>{" "}
          <Pendiente>qué registros conservan los proveedores de alojamiento y por cuánto tiempo</Pendiente>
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
          <Pendiente>
            confirmar si habrá otros usos, como envíos comerciales, y cómo se pedirá la autorización
          </Pendiente>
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
          la conversación se procesa con un proveedor externo.
        </p>
        <p>
          <Pendiente>
            confirmar en el servicio activo el proveedor y sus condiciones; la configuración local
            indica Google Gemini
          </Pendiente>
        </p>
        <p>
          <Pendiente>quiénes pueden leer las conversaciones</Pendiente>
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
          <li>Proveedor de inteligencia artificial: respuestas del chat.</li>
          <li>WhatsApp, de Meta: mensajes que decides enviarnos.</li>
          <li>Facebook, de Meta: solo si abres el enlace a nuestra página.</li>
        </ul>
        <p>
          <Pendiente>
            otros servicios conectados al chat, países donde se procesan los datos y condiciones
            aplicables a ese envío
          </Pendiente>
        </p>
      </>
    ),
  },
  {
    id: "conservacion",
    titulo: "Cuánto tiempo se conservan",
    contenido: (
      <ul>
        <li>
          Mensajes del chat: la configuración revisada los elimina a los 90 días.{" "}
          <Pendiente>comprobarlo en el servicio activo</Pendiente>
        </li>
        <li>
          Contactos y casos registrados por el chat: hoy no tienen un plazo de eliminación.{" "}
          <Pendiente>definir el plazo</Pendiente>
        </li>
        <li>
          Conversaciones de WhatsApp: <Pendiente>definir el plazo</Pendiente>
        </li>
      </ul>
    ),
  },
  {
    id: "derechos",
    titulo: "Tus derechos",
    contenido: (
      <>
        <p>La versión final debe explicar cómo puedes:</p>
        <ul>
          <li>Conocer, actualizar y corregir tus datos.</li>
          <li>Pedir prueba de la autorización que diste.</li>
          <li>Saber qué uso se les ha dado.</li>
          <li>Pedir que se eliminen o retirar la autorización, cuando corresponda.</li>
          <li>Presentar una queja ante la Superintendencia de Industria y Comercio.</li>
        </ul>
        <p>
          <Pendiente>
            canal, plazos y procedimiento, revisados por un abogado según la Ley 1581 de 2012 y sus
            normas complementarias
          </Pendiente>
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
          <Pendiente>actualizar este apartado antes de activar analítica o publicidad</Pendiente>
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
          No pedimos información de salud, claves, documentos de identidad ni datos bancarios por el
          formulario o el chat. Por favor, no los envíes.
        </p>
        <p>
          <Pendiente>tratamiento de datos de menores de edad</Pendiente>
        </p>
      </>
    ),
  },
  {
    id: "vigencia",
    titulo: "Cambios y vigencia",
    contenido: (
      <p>
        <Pendiente>fecha de entrada en vigor y forma de avisar los cambios</Pendiente>
      </p>
    ),
  },
];

export default function Privacidad() {
  return (
    <DocumentoLegal
      titulo="Política de privacidad"
      texto="Qué datos recibe RED AI a través de este sitio, para qué se usan y quiénes participan."
      apartados={APARTADOS}
    />
  );
}
