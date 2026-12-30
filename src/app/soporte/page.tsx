import type { Metadata } from "next";
import { AlcanceServicio, type Alcance } from "@/components/secciones/AlcanceServicio";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { Comparacion, type Opcion } from "@/components/secciones/Comparacion";
import { CostosSeparados } from "@/components/secciones/CostosSeparados";
import { Pasos } from "@/components/secciones/Pasos";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Seccion } from "@/components/secciones/Seccion";
import { PanelSolicitudes } from "@/components/soporte/PanelSolicitudes";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { metadatos } from "@/lib/metadatos";

export const metadata: Metadata = metadatos({
  titulo: "Soporte y mantenimiento de sitios y sistemas",
  descripcion:
    "Corrección de errores, actualizaciones y mejoras para sitios y sistemas. Canales, horarios y tiempos de respuesta se definen por contrato.",
  ruta: "/soporte",
});

const TIPOS: Opcion[] = [
  {
    titulo: "Soporte",
    texto: "Algo dejó de funcionar o alguien necesita ayuda para usarlo.",
    puntos: ["Corrección de errores", "Asistencia técnica", "Dudas de uso"],
    cierre: "Se atiende según el contrato.",
  },
  {
    titulo: "Mantenimiento",
    texto: "Todo funciona y hay que conservarlo en buen estado.",
    puntos: ["Actualizaciones", "Copias de seguridad", "Revisiones programadas"],
    cierre: "Se programa según el contrato.",
  },
  {
    titulo: "Evolución",
    texto: "La empresa cambió y el sistema debe hacer algo nuevo.",
    puntos: ["Mejoras funcionales", "Módulos nuevos", "Integraciones adicionales"],
    cierre: "Cada ampliación se cotiza aparte.",
  },
];

const ACUERDOS = [
  ["Canales", "Por dónde se reporta un caso y quién puede hacerlo."],
  ["Horarios", "Qué días y a qué horas se atiende."],
  ["Tiempos de respuesta", "En cuánto se contesta según la gravedad del caso."],
  ["Prioridades", "Qué se considera urgente y qué puede esperar."],
  ["Alcance", "Qué sistemas, tareas y cantidad de trabajo están incluidos."],
  ["Límites", "Qué se cotiza aparte y qué depende de otros proveedores."],
];

const ALCANCES: Alcance[] = [
  {
    nombre: "Sitios y tiendas",
    estado: "Implementable",
    cuando: "Para que la información, los formularios y los pedidos sigan funcionando.",
    incluye: ["Correcciones", "Actualizaciones", "Cambios de contenido acordados"],
  },
  {
    nombre: "Apps y sistemas",
    estado: "Implementable",
    cuando: "Para resolver fallas y conservar los datos mientras la empresa los usa a diario.",
    incluye: ["Errores y permisos", "Copias y recuperación", "Mejoras funcionales"],
  },
  {
    nombre: "IA y automatizaciones",
    estado: "Implementable",
    cuando: "Para revisar respuestas, reglas y conexiones cuando cambia la información.",
    incluye: ["Revisión de conversaciones", "Ajuste de reglas", "Conexiones que fallan"],
  },
  {
    nombre: "Hechos por otros",
    estado: "Implementable",
    cuando:
      "Para recibir un sitio o sistema existente. Primero hay que revisarlo, y no siempre conviene asumirlo.",
    incluye: ["Accesos y licencias", "Estado del código", "Propuesta de continuidad"],
  },
];

const ATENCION = [
  { titulo: "Recibir", texto: "El caso entra por el canal acordado, con una descripción y una imagen si ayuda." },
  { titulo: "Clasificar", texto: "Se define si es soporte, mantenimiento o evolución, y qué prioridad tiene." },
  { titulo: "Resolver o cotizar", texto: "Lo incluido se atiende. Lo que amplía el sistema recibe una cotización antes de empezar." },
  { titulo: "Comprobar y cerrar", texto: "Se prueba el cambio, se confirma contigo y queda anotado qué se hizo." },
];

export default function Soporte() {
  return (
    <>
      <PortadaInterior
        titulo="Lo que se construye también se cuida"
        texto="Corregimos, actualizamos y ampliamos sitios y sistemas. Lo que incluye el servicio, y cuándo se atiende, queda escrito en un contrato."
        acciones={<BotonOrientacion />}
        lateral={<PanelSolicitudes />}
      />

      <Seccion>
        <h2 className="titular titular-lg mb-12 max-w-3xl">
          Tres necesidades distintas, tres formas de atenderlas
        </h2>
        <Comparacion opciones={TIPOS} />
      </Seccion>

      <Seccion fondo="noche" className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 className="titular titular-lg">Lo que define tu contrato</h2>
          <p className="cuerpo mt-5 text-niebla">
            Los canales, horarios y tiempos de respuesta se definen en cada contrato, porque no todas
            las empresas necesitan lo mismo.
          </p>
          <p className="cuerpo mt-4 text-niebla">
            No ofrecemos atención ni monitoreo permanentes, salvo que el contrato los incluya de forma
            expresa.
          </p>
        </div>
        <dl className="border-t border-linea">
          {ACUERDOS.map(([nombre, texto]) => (
            <div
              key={nombre}
              className="grid gap-x-8 gap-y-1 border-b border-linea py-5 sm:grid-cols-[12rem_1fr]"
            >
              <dt className="text-lg font-bold text-cian">{nombre}</dt>
              <dd className="cuerpo text-niebla">{texto}</dd>
            </div>
          ))}
        </dl>
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg mb-12 max-w-2xl">Qué se puede incluir</h2>
        <AlcanceServicio alcances={ALCANCES} />
      </Seccion>

      <Seccion fondo="papel">
        <h2 className="titular titular-lg mb-12 max-w-2xl">Qué pasa con cada solicitud</h2>
        <Pasos pasos={ATENCION} />
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg max-w-3xl">Qué se paga y a quién</h2>
        <p className="cuerpo mt-5 mb-10 max-w-2xl text-gris">
          El soporte y el mantenimiento son un servicio recurrente, según contrato. Los módulos nuevos
          tienen su propia cotización.
        </p>
        <CostosSeparados
          honorarios="Atención de casos, correcciones, actualizaciones y revisiones, según el contrato."
          terceros="Hosting, dominio, licencias, API, modelos de IA y mensajería. Sus fallas y cambios dependen de cada proveedor."
        />
      </Seccion>

      <CierreOrientacion
        titulo="¿Tienes un sitio o sistema que necesita atención?"
        texto="Cuéntanos qué está fallando o qué te hace falta. Revisamos si se puede asumir y qué habría que definir en el contrato."
      />
    </>
  );
}
