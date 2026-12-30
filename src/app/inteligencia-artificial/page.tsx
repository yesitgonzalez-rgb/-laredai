import type { Metadata } from "next";
import { ESTADOS_AGENTES } from "@/content/estados";
import { ExploradorAgentes } from "@/components/agentes/ExploradorAgentes";
import { AlcanceServicio, type Alcance } from "@/components/secciones/AlcanceServicio";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { Comparacion, type Opcion } from "@/components/secciones/Comparacion";
import { CostosSeparados } from "@/components/secciones/CostosSeparados";
import { NotaIntegraciones } from "@/components/secciones/NotaIntegraciones";
import { Pasos } from "@/components/secciones/Pasos";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Principios } from "@/components/secciones/Principios";
import { Seccion } from "@/components/secciones/Seccion";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { EnlaceFlecha } from "@/components/ui/EnlaceFlecha";
import { EtiquetaEstado } from "@/components/ui/EtiquetaEstado";
import { metadatos } from "@/lib/metadatos";

export const metadata: Metadata = metadatos({
  titulo: "Inteligencia artificial para empresas",
  descripcion:
    "Agentes de IA, asistentes guiados e inteligencia artificial dentro de sistemas empresariales, con el estado real de cada uno.",
  ruta: "/inteligencia-artificial",
});

const DIFERENCIAS: Opcion[] = [
  {
    titulo: "Asistente guiado",
    estado: "Disponible",
    texto: "Muestra preguntas y opciones que la empresa definió. No interpreta textos ni usa IA.",
    puntos: [
      "Responde siempre lo mismo ante la misma opción",
      "Sirve para orientar entre categorías conocidas",
      "Si la pregunta no está prevista, pasa a una persona",
    ],
    cierre: "Ejemplo real: el asistente de Tu Tienda de la Salud.",
  },
  {
    titulo: "Agente de IA",
    estado: "Demostración funcional",
    etiqueta: "Demostración funcional en Telegram",
    texto: "Entiende lo que la persona escribe y responde con la información autorizada.",
    puntos: [
      "Acepta preguntas escritas de muchas maneras",
      "Puede equivocarse, por eso necesita límites y revisión",
      "Cada conversación consume un servicio de IA",
    ],
    cierre: "Ejemplo real: atención al cliente en Telegram.",
  },
  {
    titulo: "Automatización",
    estado: "Implementable",
    texto: "Ejecuta pasos cuando ocurre algo. No conversa ni necesita IA para seguir una regla.",
    puntos: [
      "Conviene cuando la condición es clara",
      "Es más fácil de comprobar",
      "Se puede combinar con un agente",
    ],
    cierre: "Ejemplo ilustrativo: avisar a un vendedor cuando llega un formulario.",
  },
];

const OTROS_USOS: Alcance[] = [
  {
    nombre: "Leer documentos",
    estado: "Implementable",
    cuando: "Cuando alguien copia a mano datos de facturas, formularios o correos.",
    incluye: ["Extraer los datos", "Señalar lo dudoso", "Entregar a revisión"],
  },
  {
    nombre: "Clasificar solicitudes",
    estado: "Implementable",
    cuando: "Cuando los mensajes llegan mezclados y hay que decidir quién atiende cada uno.",
    incluye: ["Tema y prioridad", "Área responsable", "Corrección por una persona"],
  },
  {
    nombre: "IA en tus sistemas",
    estado: "Implementable",
    cuando: "Cuando el equipo ya usa un sistema y necesita buscar, resumir o redactar dentro de él.",
    incluye: ["Búsqueda en documentos internos", "Resúmenes de casos", "Borradores para aprobar"],
  },
];

const REGLAS = [
  {
    titulo: "Se presenta como lo que es",
    texto: "El cliente sabe que habla con un asistente automático y puede pedir una persona.",
  },
  {
    titulo: "Responde con información autorizada",
    texto: "Trabaja con los contenidos que la empresa aprobó. Si no tiene la respuesta, lo dice.",
  },
  {
    titulo: "Pide aprobación en lo delicado",
    texto: "Pagos, descuentos, cambios de contrato y borrado de datos quedan en manos de personas.",
  },
  {
    titulo: "Deja registro",
    texto: "Las conversaciones y acciones se pueden revisar para corregir errores y mejorar.",
  },
];

const PUESTA_EN_MARCHA = [
  {
    titulo: "Elegir una tarea",
    texto: "Una sola, frecuente y con reglas claras. Es más fácil de probar y de corregir.",
  },
  {
    titulo: "Preparar la información",
    texto: "Se revisan respuestas, políticas y datos antes de conectarlos.",
  },
  {
    titulo: "Probar con casos reales",
    texto: "El equipo intenta que se equivoque. Lo que falla se corrige antes de publicar.",
  },
  {
    titulo: "Operar con supervisión",
    texto: "Se revisan conversaciones y se ajusta según el soporte acordado.",
  },
];

export default function InteligenciaArtificial() {
  return (
    <>
      <PortadaInterior
        titulo="Inteligencia artificial con una tarea definida"
        texto="Diseñamos agentes, asistentes y funciones de IA para sistemas empresariales. Funcionan bien cuando su trabajo y sus límites están claros."
        acciones={<BotonOrientacion />}
        lateral={
          <dl className="border-t border-linea">
            {ESTADOS_AGENTES.map(({ estado, significado }) => (
              <div
                key={estado}
                className="grid gap-x-6 gap-y-1 border-b border-linea py-4 sm:grid-cols-[12.5rem_1fr]"
              >
                <dt>
                  <EtiquetaEstado estado={estado} oscuro />
                </dt>
                <dd className="text-niebla">{significado}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Seccion id="diferencias">
        <h2 className="titular titular-lg mb-12 max-w-3xl">
          No todo asistente usa inteligencia artificial
        </h2>
        <Comparacion opciones={DIFERENCIAS} />
      </Seccion>

      <Seccion id="agentes" fondo="papel">
        <h2 className="titular titular-lg mb-10 max-w-2xl lg:mb-14">
          Los seis agentes y lo que necesitan
        </h2>
        <ExploradorAgentes />
        <NotaIntegraciones className="mt-12" />
      </Seccion>

      <Seccion>
        <div className="mb-12 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">La IA también trabaja sin conversar</h2>
          <p className="cuerpo text-gris">
            Puede preparar información dentro de un proceso, con una persona que revisa el resultado.
          </p>
        </div>
        <AlcanceServicio alcances={OTROS_USOS} />
      </Seccion>

      <Seccion fondo="papel">
        <Principios titulo="Las reglas con las que diseñamos agentes" principios={REGLAS} />
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg max-w-2xl">Cómo se pone en marcha un agente</h2>
        <div className="mt-12">
          <Pasos pasos={PUESTA_EN_MARCHA} />
        </div>
        <div className="mt-14">
          <CostosSeparados
            honorarios="Definir la tarea, preparar la información, configurar, integrar y probar el agente. La supervisión y los ajustes se acuerdan en el contrato de soporte."
            terceros="Uso del modelo de IA, mensajes del canal y suscripción de la plataforma. Varían con la cantidad de conversaciones y se informan aparte."
          />
        </div>
        <div className="mt-8">
          <EnlaceFlecha href="/automatizacion">Ver cómo se conectan las herramientas</EnlaceFlecha>
        </div>
      </Seccion>

      <CierreOrientacion
        titulo="¿Qué tarea le darías a tu primer agente?"
        texto="Revisamos si un agente es la mejor opción para ese caso. A veces basta con una automatización más sencilla."
      />
    </>
  );
}
