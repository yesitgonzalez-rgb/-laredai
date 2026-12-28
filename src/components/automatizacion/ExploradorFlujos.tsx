"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import { usePestanas } from "@/components/ui/usePestanas";

const FLUJOS = [
  {
    id: "prospecto",
    nombre: "Prospecto nuevo",
    evento: "Alguien llena el formulario del sitio",
    regla: "¿Los datos están completos?",
    si: "Crea el prospecto en el CRM y avisa al vendedor",
    no: "Pide por correo el dato que falta",
    registro: "Fecha, origen y vendedor asignado",
    persona: "El vendedor llama, entiende el caso y cotiza.",
  },
  {
    id: "cotizacion",
    nombre: "Cotización sin respuesta",
    evento: "Pasan cinco días desde el envío",
    regla: "¿El cliente aceptó recibir mensajes?",
    si: "Envía un recordatorio y fija la próxima revisión",
    no: "Crea una tarea para que el vendedor llame",
    registro: "Mensaje enviado o llamada pendiente",
    persona: "El vendedor retoma cuando el cliente responde.",
  },
  {
    id: "compra",
    nombre: "Compra interna",
    evento: "Un área solicita una compra",
    regla: "¿Supera el monto autorizado?",
    si: "Envía la solicitud a gerencia",
    no: "La envía al jefe del área",
    registro: "Quién solicitó, quién aprobó y cuándo",
    persona: "Una persona aprueba siempre. El sistema solo la encuentra más rápido.",
  },
  {
    id: "reporte",
    nombre: "Reporte semanal",
    evento: "Es lunes a las 7:00",
    regla: "¿Los datos de ventas y facturación coinciden?",
    si: "Arma el reporte y lo envía al equipo",
    no: "Señala la diferencia y pide revisión",
    registro: "Versión enviada y diferencias encontradas",
    persona: "Administración revisa las diferencias antes de corregir.",
  },
];

function Flecha() {
  return (
    <span aria-hidden="true" className="flex items-center justify-center text-cian">
      <ArrowDown size={22} className="lg:hidden" />
      <ArrowRight size={22} className="hidden lg:block" />
    </span>
  );
}

const NODO = "rounded-lg border p-5";
const ROTULO = "text-sm font-semibold text-niebla";

export function ExploradorFlujos() {
  const { elegido, lista, pestana, panel } = usePestanas(FLUJOS.map((f) => f.id));

  return (
    <div>
      <div
        {...lista}
        aria-label="Flujos de ejemplo"
        className="grid grid-cols-2 gap-2 lg:flex lg:flex-wrap"
      >
        {FLUJOS.map((f, i) => (
          <button
            key={f.id}
            {...pestana(i)}
            className={`min-h-12 rounded-md border px-5 py-2.5 text-left leading-snug font-semibold transition-colors duration-150 ${
              elegido === i ? "border-azul bg-azul text-white" : "border-borde hover:bg-papel"
            }`}
          >
            {f.nombre}
          </button>
        ))}
      </div>

      {FLUJOS.map((f, i) => (
        <div
          key={f.id}
          {...panel(i)}
          className="sobre-oscuro mt-6 rounded-xl bg-azul p-5 text-white sm:p-8"
        >
          <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1.35fr] lg:items-center lg:gap-4">
            <div className={`${NODO} border-linea bg-panel`}>
              <p className={ROTULO}>Cuando</p>
              <p className="mt-1 text-lg leading-snug font-semibold">{f.evento}</p>
            </div>
            <Flecha />
            <div className={`${NODO} border-cian`}>
              <p className={ROTULO}>El sistema revisa</p>
              <p className="mt-1 text-lg leading-snug font-semibold">{f.regla}</p>
            </div>
            <Flecha />
            <div className="grid gap-3">
              <div className={`${NODO} border-linea bg-panel`}>
                <p className="text-sm font-semibold text-cian">Si la respuesta es sí</p>
                <p className="mt-1 leading-snug font-medium">{f.si}</p>
              </div>
              <div className={`${NODO} border-linea bg-panel`}>
                <p className={ROTULO}>Si la respuesta es no</p>
                <p className="mt-1 leading-snug font-medium">{f.no}</p>
              </div>
            </div>
          </div>
          <dl className="mt-7 grid gap-5 border-t border-linea pt-6 md:grid-cols-2 md:gap-10">
            <div>
              <dt className="font-semibold">Queda registrado</dt>
              <dd className="mt-1 text-niebla">{f.registro}</dd>
            </div>
            <div>
              <dt className="font-semibold">Interviene una persona</dt>
              <dd className="mt-1 text-niebla">{f.persona}</dd>
            </div>
          </dl>
        </div>
      ))}
      <p className="mt-4 text-sm text-gris">
        Ejemplos ilustrativos. Las reglas y los plazos los define cada empresa.
      </p>
    </div>
  );
}
