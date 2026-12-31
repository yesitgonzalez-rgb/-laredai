import type { Metadata } from "next";
import Link from "next/link";
import { DocumentoLegal, type Apartado } from "@/components/legal/DocumentoLegal";
import { metadatos } from "@/lib/metadatos";
import { SITE, VIGENCIA } from "@/lib/site";

export const metadata: Metadata = metadatos({
  titulo: "Términos de uso",
  descripcion:
    "Las condiciones para usar el sitio de RED AI y entender la información que publica.",
  ruta: "/terminos",
});

const APARTADOS: Apartado[] = [
  {
    id: "titular",
    titulo: "Quién ofrece este sitio",
    contenido: (
      <>
        <p>
          Este sitio y los servicios que presenta son de {SITE.fundador}, persona natural, que opera
          comercialmente bajo el nombre {SITE.nombre}.
        </p>
        <ul>
          <li>Domicilio: {SITE.domicilio}.</li>
          <li>Correo: {SITE.correo}.</li>
          <li>WhatsApp: {SITE.telefono}.</li>
        </ul>
      </>
    ),
  },
  {
    id: "uso",
    titulo: "Uso del sitio",
    contenido: (
      <>
        <p>Puedes consultar el sitio y comunicarte con nosotros. No está permitido:</p>
        <ul>
          <li>Intentar entrar a sistemas o datos sin autorización.</li>
          <li>Enviar mensajes masivos o contenido dañino por el chat.</li>
          <li>Hacerse pasar por otra persona o empresa.</li>
        </ul>
      </>
    ),
  },
  {
    id: "informacion",
    titulo: "Información sobre los servicios",
    contenido: (
      <>
        <p>
          El contenido es informativo. Cada servicio indica su estado: disponible, implementable o en
          desarrollo. Los paneles y ejemplos marcados como ilustrativos no corresponden a clientes.
        </p>
        <p>
          Las integraciones dependen de los permisos, condiciones y costos de cada plataforma.
        </p>
      </>
    ),
  },
  {
    id: "cotizaciones",
    titulo: "Orientación, cotizaciones y contratos",
    contenido: (
      <>
        <p>
          La orientación inicial es gratuita. El diagnóstico detallado y la implementación se cotizan
          según el alcance.
        </p>
        <p>
          Los servicios contratados se rigen por su cotización o contrato, que define entregas,
          pagos, soporte y responsabilidades. Este documento no los reemplaza.
        </p>
        <p>
          Consulta en tu cotización hasta cuándo es válida. Si no lo dice, pregúntanos antes de
          aceptarla.
        </p>
      </>
    ),
  },
  {
    id: "asistentes",
    titulo: "Chat y respuestas automáticas",
    contenido: (
      <p>
        El chat usa inteligencia artificial y puede equivocarse. Sus respuestas son orientativas: no
        son una cotización, un contrato ni asesoría profesional. Confirma con una persona cualquier
        dato importante.
      </p>
    ),
  },
  {
    id: "proyectos",
    titulo: "Proyectos y marcas de terceros",
    contenido: (
      <p>
        Los nombres, marcas e imágenes de los proyectos pertenecen a sus dueños. Su presencia en el
        sitio no significa que respalden otros servicios de RED AI.
      </p>
    ),
  },
  {
    id: "propiedad",
    titulo: "Contenido y propiedad intelectual",
    contenido: (
      <>
        <p>
          No está permitido copiar el diseño, los textos o las imágenes del sitio para usarlos como
          propios sin autorización.
        </p>
        <p>
          La propiedad de los trabajos contratados se define en cada contrato.
        </p>
      </>
    ),
  },
  {
    id: "enlaces",
    titulo: "Enlaces externos",
    contenido: (
      <p>
        Algunos enlaces llevan a WhatsApp, Instagram, YouTube, Facebook o sitios de proyectos. Estos
        servicios y sitios externos se rigen por sus propias condiciones.
      </p>
    ),
  },
  {
    id: "disponibilidad",
    titulo: "Disponibilidad y responsabilidad",
    contenido: (
      <>
        <p>El sitio puede tener interrupciones por mantenimiento o por fallas de proveedores.</p>
        <p>
          La información es general. Antes de tomar una decisión importante, confírmala con nosotros.
        </p>
      </>
    ),
  },
  {
    id: "datos",
    titulo: "Datos personales",
    contenido: (
      <p>
        El uso de datos se explica en la{" "}
        <Link href="/privacidad" className="font-semibold text-cian-oscuro underline underline-offset-4">
          política de privacidad
        </Link>
        .
      </p>
    ),
  },
  {
    id: "ley",
    titulo: "Ley aplicable y cambios",
    contenido: (
      <>
        <p>
          RED AI ofrece sus servicios desde Bogotá, Colombia. Estos términos no limitan los derechos
          que la ley colombiana te reconoce como consumidor.
        </p>
        <p>
          Estos términos entran en vigencia el día de su publicación en www.laredai.agency. Los
          cambios se publican en esta página con la fecha en que empiezan a regir.
        </p>
      </>
    ),
  },
];

export default function Terminos() {
  return (
    <DocumentoLegal
      titulo="Términos de uso"
      texto="Las condiciones para usar este sitio y entender la información que publica."
      apartados={APARTADOS}
      vigencia={VIGENCIA.terminos}
    />
  );
}
