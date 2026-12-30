import type { Metadata } from "next";
import { ExploradorFlujos } from "@/components/automatizacion/ExploradorFlujos";
import { AlcanceServicio, type Alcance } from "@/components/secciones/AlcanceServicio";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { CostosSeparados } from "@/components/secciones/CostosSeparados";
import { NotaIntegraciones } from "@/components/secciones/NotaIntegraciones";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Principios } from "@/components/secciones/Principios";
import { Seccion } from "@/components/secciones/Seccion";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { EnlaceFlecha } from "@/components/ui/EnlaceFlecha";
import { EtiquetaEstado } from "@/components/ui/EtiquetaEstado";
import type { Estado } from "@/content/estados";
import { metadatos } from "@/lib/metadatos";

export const metadata: Metadata = metadatos({
  titulo: "Automatización e integraciones para empresas",
  descripcion:
    "Automatización de procesos, integración entre plataformas, WhatsApp y otros canales, con registro, avisos y supervisión de personas.",
  ruta: "/automatizacion",
});

const PARTES = [
  ["Evento", "Algo ocurre: llega un mensaje, un pedido o una fecha."],
  ["Regla", "Se revisa una condición que definió la empresa."],
  ["Acción", "Se crea, envía o actualiza lo que corresponde."],
  ["Registro", "Queda anotado qué pasó, cuándo y por qué."],
];

const ALCANCES: Alcance[] = [
  {
    nombre: "Flujos comerciales",
    estado: "Implementable",
    cuando: "Cuando los prospectos se enfrían porque nadie recuerda el siguiente paso.",
    incluye: ["Registro de prospectos", "Asignación a un vendedor", "Seguimiento con límites"],
  },
  {
    nombre: "Pedidos y procesos",
    estado: "Implementable",
    cuando: "Cuando cada pedido o solicitud interna se vuelve a escribir en otro lugar.",
    incluye: ["Órdenes y aprobaciones", "Inventario o facturación", "Historial de cambios"],
  },
  {
    nombre: "Avisos y alertas",
    estado: "Implementable",
    cuando: "Cuando el equipo se entera tarde de un vencimiento, una falla o un caso urgente.",
    incluye: ["Correo o mensajería", "Fechas y condiciones", "Reportes programados"],
  },
  {
    nombre: "Conexión de plataformas",
    estado: "Implementable",
    cuando: "Cuando las herramientas funcionan bien, pero no comparten los datos.",
    incluye: ["API y webhooks, si existen", "Archivos programados", "Control de diferencias"],
  },
];

const CANALES: {
  canal: string;
  estado: Estado;
  uso: string;
  requiere: string;
  probado: string;
}[] = [
  {
    canal: "WhatsApp",
    estado: "Implementable",
    uso: "Consultas, pedidos, recordatorios y avisos.",
    requiere:
      "Cuenta de WhatsApp Business habilitada. Para escribir primero al cliente se necesitan su autorización y plantillas aprobadas por Meta.",
    probado:
      "Pedidos que abren el chat con el detalle escrito. Las respuestas automáticas se desarrollan por proyecto.",
  },
  {
    canal: "Telegram",
    estado: "Demostración funcional",
    uso: "Atención, avisos al equipo y pruebas de agentes.",
    requiere: "Un bot creado a nombre de la empresa.",
    probado: "Un agente de atención que responde. Es una demostración funcional.",
  },
  {
    canal: "Chat del sitio",
    estado: "En desarrollo",
    uso: "Preguntas de quienes visitan la página.",
    requiere: "Acceso al sitio e información del negocio aprobada.",
    probado: "Instalado en este sitio sobre una plataforma de terceros, todavía en revisión.",
  },
  {
    canal: "Correo",
    estado: "Implementable",
    uso: "Confirmaciones, documentos y reportes.",
    requiere: "Dominio propio y configuración para que los mensajes no lleguen a spam.",
    probado: "Se desarrolla y prueba en cada proyecto.",
  },
];

const CONEXIONES = [
  {
    titulo: "Conexión directa",
    texto:
      "Las dos plataformas ofrecen una API, que es la entrada oficial para intercambiar datos. Es la opción preferida.",
  },
  {
    titulo: "Aviso inmediato",
    texto:
      "Una plataforma avisa apenas ocurre algo, como un pago o un pedido, y el sistema reacciona.",
  },
  {
    titulo: "Intercambio de archivos",
    texto:
      "Si no hay API, se pueden cargar archivos en horarios fijos. Sirve para reportes e inventarios.",
  },
  {
    titulo: "Sin conexión posible",
    texto:
      "Algunas plataformas no permiten integrarse. Lo revisamos primero y te lo decimos antes de cotizar.",
  },
];

const SEGUIMIENTO = [
  { dia: "Día 0", accion: "Se envía la cotización", detalle: "Queda con fecha y responsable." },
  { dia: "Día 5", accion: "Un recordatorio", detalle: "Solo si el cliente aceptó mensajes." },
  { dia: "Día 10", accion: "Tarea para el vendedor", detalle: "Llama con el historial a la vista." },
  { dia: "Día 15", accion: "Cierre", detalle: "Se registra el motivo y no se insiste más." },
];

const FALLAS = [
  {
    titulo: "Reintenta con límite",
    texto: "Si una plataforma no responde, vuelve a intentarlo sin duplicar el registro.",
  },
  {
    titulo: "Avisa a una persona",
    texto: "Si no se resuelve, alguien recibe el aviso con el dato que quedó pendiente.",
  },
  {
    titulo: "Se puede detener",
    texto: "El equipo puede pausar el flujo y seguir a mano mientras se corrige.",
  },
  {
    titulo: "Deja rastro",
    texto: "El historial permite saber qué se hizo y qué falta por repetir.",
  },
];

export default function Automatizacion() {
  return (
    <>
      <PortadaInterior
        titulo="Automatizar lo repetido sin perder el control"
        texto="Conectamos las herramientas de la empresa para que los datos pasen de una a otra y el equipo intervenga donde su criterio importa."
        acciones={<BotonOrientacion />}
        lateral={
          <dl className="border-t border-linea">
            {PARTES.map(([nombre, texto]) => (
              <div
                key={nombre}
                className="grid gap-x-6 gap-y-1 border-b border-linea py-4 sm:grid-cols-[7rem_1fr]"
              >
                <dt className="font-semibold text-cian">{nombre}</dt>
                <dd className="text-niebla">{texto}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Seccion>
        <div className="mb-12 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">
            Cómo se ve un proceso cuando está automatizado
          </h2>
          <p className="cuerpo text-gris">
            Elige un flujo de trabajo y revisa qué decide el sistema y qué queda en manos del equipo.
          </p>
        </div>
        <ExploradorFlujos />
      </Seccion>

      <Seccion fondo="papel">
        <h2 className="titular titular-lg mb-12 max-w-2xl">Qué podemos automatizar</h2>
        <AlcanceServicio alcances={ALCANCES} />
      </Seccion>

      <Seccion>
        <Principios titulo="Cuatro respuestas a «¿esto se puede conectar?»" principios={CONEXIONES} />
        <NotaIntegraciones className="mt-12" />
      </Seccion>

      <Seccion fondo="papel">
        <h2 className="titular titular-lg max-w-3xl">
          WhatsApp y otros canales, con sus condiciones
        </h2>
        <p className="cuerpo mt-5 max-w-2xl text-gris">
          Cada canal tiene reglas propias. Aquí está lo que piden y lo que ya hemos probado.
        </p>
        <div className="mt-12 border-t-2 border-azul">
          {CANALES.map((c) => (
            <article
              key={c.canal}
              className="grid gap-x-10 gap-y-5 border-b border-borde py-8 lg:grid-cols-[0.8fr_1.4fr_1.4fr]"
            >
              <div>
                <h3 className="text-xl font-bold">{c.canal}</h3>
                <p className="mt-1.5 mb-2 text-gris">{c.uso}</p>
                <EtiquetaEstado estado={c.estado} />
              </div>
              <div>
                <h4 className="font-semibold">Qué requiere</h4>
                <p className="mt-1.5 text-gris">{c.requiere}</p>
              </div>
              <div>
                <h4 className="font-semibold">Qué hemos probado</h4>
                <p className="mt-1.5 text-gris">{c.probado}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <EnlaceFlecha href="/inteligencia-artificial#agentes">Ver el estado de cada agente</EnlaceFlecha>
        </div>
      </Seccion>

      <Seccion fondo="noche">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">Seguimiento que sabe cuándo detenerse</h2>
          <p className="cuerpo text-niebla">
            Ejemplo de seguimiento a una cotización. Si el cliente responde, los avisos paran y
            continúa una persona.
          </p>
        </div>
        <ol className="mt-14 grid gap-10 lg:grid-cols-4 lg:gap-0">
          {SEGUIMIENTO.map((s, i) => (
            <li key={s.dia} className="relative border-t-2 border-linea pt-7 lg:pr-8">
              <span
                aria-hidden="true"
                className={`absolute -top-[9px] left-0 size-4 rounded-full border-[3px] ${
                  i === SEGUIMIENTO.length - 1 ? "border-niebla bg-noche" : "border-cian bg-noche"
                }`}
              />
              <p className="font-semibold text-cian">{s.dia}</p>
              <h3 className="mt-1 text-xl font-bold">{s.accion}</h3>
              <p className="cuerpo mt-2 text-niebla">{s.detalle}</p>
            </li>
          ))}
        </ol>
      </Seccion>

      <Seccion fondo="papel">
        <Principios titulo="Qué debe pasar cuando algo falla" principios={FALLAS} />
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg max-w-3xl">Qué se paga y a quién</h2>
        <p className="cuerpo mt-5 mb-12 max-w-2xl text-gris">
          Se cotiza la implementación según los flujos y las plataformas. El soporte se acuerda por
          contrato, con sus horarios y alcance. Los flujos nuevos se cotizan aparte.
        </p>
        <CostosSeparados
          honorarios="Diagnóstico detallado, diseño del flujo, integración, pruebas, capacitación y soporte, según el alcance acordado."
          terceros="Mensajes de WhatsApp, envíos de correo, uso de API, modelos de IA y licencias. Varían con el volumen y se informan por separado."
        />
      </Seccion>

      <CierreOrientacion
        titulo="¿Qué tarea repite tu equipo cada semana?"
        texto="Con ese ejemplo basta para empezar. Revisamos si conviene automatizarla y qué haría falta."
      />
    </>
  );
}
