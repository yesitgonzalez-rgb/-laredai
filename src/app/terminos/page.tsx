import type { Metadata } from "next";
import Link from "next/link";
import { DocumentoLegal, type Apartado } from "@/components/legal/DocumentoLegal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos de uso",
  robots: { index: false, follow: false },
};

const APARTADOS: Apartado[] = [
  {
    id: "titular",
    titulo: "Quién ofrece este sitio",
    contenido: (
      <>
        <p>Este sitio presenta los servicios de RED AI.</p>
        <p>
          RED AI es un nombre comercial. Su fundador es {SITE.fundador}. Puedes escribir a{" "}
          {SITE.correo} o al WhatsApp {SITE.telefono}.
        </p>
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
        Algunos enlaces llevan a WhatsApp, Facebook o sitios de proyectos. Cada uno tiene sus propias
        condiciones y políticas.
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
        <p>Los cambios se publican en esta página con su fecha de actualización.</p>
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
    />
  );
}
