import type { Metadata } from "next";
import { PanelCampana } from "@/components/marketing/PanelCampana";
import { AlcanceServicio, type Alcance } from "@/components/secciones/AlcanceServicio";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { Comparacion, type Opcion } from "@/components/secciones/Comparacion";
import { NotaIntegraciones } from "@/components/secciones/NotaIntegraciones";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Principios } from "@/components/secciones/Principios";
import { Seccion } from "@/components/secciones/Seccion";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { EnlaceFlecha } from "@/components/ui/EnlaceFlecha";
import { metadatos } from "@/lib/metadatos";

export const metadata: Metadata = metadatos({
  titulo: "Marketing digital para empresas",
  descripcion:
    "Estrategia, campañas en Meta Ads y Google Ads, piezas y captación de prospectos, con honorarios separados de la inversión publicitaria.",
  ruta: "/marketing-digital",
});

const ALCANCES: Alcance[] = [
  {
    nombre: "Estrategia y plan",
    estado: "Implementable",
    cuando: "Cuando se publica sin un objetivo o cada persona comunica algo distinto.",
    incluye: ["Objetivo y público", "Mensajes principales", "Calendario de trabajo"],
  },
  {
    nombre: "Campañas pagadas",
    estado: "Implementable",
    cuando: "Cuando la oferta está clara y alguien puede atender a quienes respondan.",
    incluye: ["Meta Ads y Google Ads", "Configuración y anuncios", "Revisión del gasto"],
  },
  {
    nombre: "Piezas publicitarias",
    estado: "Implementable",
    cuando: "Cuando hacen falta anuncios coherentes con la marca y con cada formato.",
    incluye: ["Textos", "Imágenes y videos cortos", "Versiones para comparar"],
  },
  {
    nombre: "Captación y embudo",
    estado: "Implementable",
    cuando: "Cuando llegan interesados, pero se pierden antes de hablar con ventas.",
    incluye: ["Página de llegada", "Formulario o WhatsApp", "Registro y seguimiento"],
  },
  {
    nombre: "Medición y ajustes",
    estado: "Implementable",
    cuando: "Cuando se invierte sin saber qué anuncio trae solicitudes útiles.",
    incluye: ["Datos que se van a medir", "Informe periódico", "Cambios propuestos"],
  },
];

const RECORRIDO = [
  {
    etapa: "Anuncio",
    persona: "Reconoce un problema que tiene.",
    preparamos: "Mensaje, pieza y público.",
    mide: "Cuántas personas lo ven y abren",
  },
  {
    etapa: "Página",
    persona: "Entiende la oferta y sus condiciones.",
    preparamos: "Contenido, velocidad y una acción clara.",
    mide: "Cuántas dejan sus datos o escriben",
  },
  {
    etapa: "Conversación",
    persona: "Pregunta y recibe respuesta.",
    preparamos: "Guía de respuestas y registro del caso.",
    mide: "Cuántas solicitudes son útiles",
  },
  {
    etapa: "Venta",
    persona: "Decide con información completa.",
    preparamos: "Seguimiento con fecha y responsable.",
    mide: "Cuántas se cierran y por qué no las demás",
  },
];

const PRESUPUESTOS: Opcion[] = [
  {
    titulo: "Inversión publicitaria",
    texto: "Es lo que cobran Meta, Google u otra plataforma por mostrar los anuncios.",
    puntos: [
      "La empresa aprueba el monto antes de empezar",
      "Se paga aparte de nuestros honorarios",
      "Se puede ajustar o detener según el avance",
    ],
  },
  {
    titulo: "Honorarios de RED AI",
    texto: "Es el trabajo de planear, preparar, configurar, revisar y mejorar.",
    puntos: [
      "Se definen en una cotización personalizada",
      "La gestión periódica se acuerda por contrato",
      "La cotización indica qué realiza RED AI y qué realiza un aliado",
    ],
  },
];

const CONDICIONES = [
  {
    titulo: "No garantizamos ventas",
    texto:
      "El resultado también depende del producto, el precio, la competencia y la atención. Acordamos qué medir y lo revisamos contigo.",
  },
  {
    titulo: "Las plataformas deciden",
    texto:
      "Meta y Google revisan los anuncios, pueden rechazarlos y cambian sus reglas. Algunos sectores tienen restricciones.",
  },
  {
    titulo: "Las cuentas son de tu empresa",
    texto:
      "Recomendamos que las cuentas y los datos estén a su nombre, y que los demás trabajen con permisos.",
  },
  {
    titulo: "Los contactos dan permiso",
    texto:
      "No se compran bases de datos. Se escribe a quienes autorizaron recibir mensajes y se respeta a quien pide salir.",
  },
];

export default function MarketingDigital() {
  return (
    <>
      <PortadaInterior
        titulo="Marketing con un objetivo que se pueda revisar"
        texto="Planeamos campañas y contenido a partir de lo que la empresa necesita lograr. Antes de invertir, definimos a quién hablarle, qué decir y qué se va a medir."
        acciones={<BotonOrientacion />}
        lateral={<PanelCampana />}
      />

      <Seccion>
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">En qué podemos ayudarte</h2>
          <p className="cuerpo text-gris">
            Se puede contratar una parte o el conjunto. El alcance se define según el objetivo y los
            recursos de cada empresa.
          </p>
        </div>
        <AlcanceServicio alcances={ALCANCES} />
        <div className="mt-6">
          <EnlaceFlecha href="/produccion-audiovisual">
            Ver producción de video, fotografía y piezas
          </EnlaceFlecha>
        </div>
      </Seccion>

      <Seccion fondo="noche">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">
            El anuncio es solo el comienzo del recorrido
          </h2>
          <p className="cuerpo text-niebla">
            Si una etapa falla, invertir más en la anterior no lo resuelve. Por eso revisamos las
            cuatro.
          </p>
        </div>
        <ol className="mt-14 grid gap-12 lg:grid-cols-4 lg:gap-0">
          {RECORRIDO.map((r) => (
            <li key={r.etapa} className="relative border-t-2 border-linea pt-7 lg:pr-8">
              <span
                aria-hidden="true"
                className="absolute -top-[9px] left-0 size-4 rounded-full border-[3px] border-cian bg-noche"
              />
              <h3 className="titular text-2xl">{r.etapa}</h3>
              <p className="cuerpo mt-2 text-niebla">{r.persona}</p>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-sm font-semibold text-niebla">Qué se prepara</dt>
                  <dd className="mt-0.5 font-medium">{r.preparamos}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-cian">Qué se mide</dt>
                  <dd className="mt-0.5 font-medium">{r.mide}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg mb-12 max-w-2xl">Dos presupuestos que no se mezclan</h2>
        <Comparacion opciones={PRESUPUESTOS} />
      </Seccion>

      <Seccion fondo="papel">
        <Principios titulo="Lo que conviene saber antes de invertir" principios={CONDICIONES} />
        <NotaIntegraciones className="mt-12" />
      </Seccion>

      <CierreOrientacion
        titulo="¿Qué te gustaría lograr con tu próxima campaña?"
        texto="Cuéntanos qué vendes, a quién y quién atiende las solicitudes. Te decimos si conviene pautar ya o preparar algo antes."
      />
    </>
  );
}
