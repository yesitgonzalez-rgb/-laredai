"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { enlaceWhatsApp, VIGENCIA } from "@/lib/site";

const NECESIDADES = [
  "Sitio web o portal",
  "Tienda en línea o catálogo",
  "App móvil",
  "Sistema o plataforma para la empresa",
  "Agente de IA o automatización",
  "Marketing digital",
  "Video, fotografía o piezas gráficas",
  "Soporte o mejoras de algo existente",
  "No estoy seguro",
];

const PLAZOS = ["Lo antes posible", "En los próximos meses", "Solo estoy explorando"];

const VACIO = { nombre: "", necesidad: "", descripcion: "", empresa: "", sitio: "", plazo: "" };
type Datos = typeof VACIO;
type Campo = keyof Datos;

const OBLIGATORIOS: [Campo, string][] = [
  ["nombre", "Escribe tu nombre."],
  ["necesidad", "Elige una opción. Si tienes dudas, marca «No estoy seguro»."],
  ["descripcion", "Cuéntanos en una o dos frases qué necesitas."],
];

const VERSION = VIGENCIA.privacidad
  ? `versión vigente desde el ${VIGENCIA.privacidad}`
  : "versión en revisión, sin publicar";

const FECHA = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
  timeStyle: "medium",
  hourCycle: "h23",
  timeZone: "America/Bogota",
});

/* `aceptada` es el momento en que la persona marcó la casilla. */
function redactar(d: Datos, aceptada: Date) {
  const linea = (nombre: string, valor: string) => (valor.trim() ? `${nombre}: ${valor.trim()}` : "");
  return [
    `Hola, RED AI. Soy ${d.nombre.trim()} y quiero solicitar una orientación gratuita.`,
    "",
    linea("Necesito", d.necesidad),
    linea("Descripción", d.descripcion),
    linea("Empresa", d.empresa),
    linea("Sitio actual", d.sitio),
    linea("Plazo", d.plazo),
    "",
    `Autorizo el tratamiento de mis datos conforme a la política de privacidad de RED AI, ${VERSION}. Aceptado en el formulario: ${FECHA.format(aceptada)} (hora de Colombia).`,
  ]
    .filter((l, i) => l || i === 1 || i === 7)
    .join("\n");
}

const CONTROL =
  "mt-2 block min-h-12 w-full rounded-md border bg-white px-4 py-3 text-base text-tinta";

/* Prepara un mensaje de WhatsApp. No envía ni guarda datos en el sitio: la
   autorización de datos queda escrita en el mismo mensaje. Los
   campos no llevan `name` para que nunca terminen en la dirección de la página. */
export function FormularioWhatsApp() {
  const base = useId();
  const formulario = useRef<HTMLFormElement>(null);
  const [datos, setDatos] = useState<Datos>(VACIO);
  const [errores, setErrores] = useState<Partial<Datos>>({});
  const [aceptada, setAceptada] = useState<Date | null>(null);
  const [faltaAceptar, setFaltaAceptar] = useState(false);
  const [enlace, setEnlace] = useState("");

  function cambiar(campo: Campo, valor: string) {
    setDatos((d) => ({ ...d, [campo]: valor }));
    setErrores((e) => ({ ...e, [campo]: undefined }));
    setEnlace("");
  }

  function preparar(evento: FormEvent) {
    evento.preventDefault();
    const faltan = OBLIGATORIOS.filter(([campo]) => !datos[campo].trim());
    setErrores(Object.fromEntries(faltan));
    setFaltaAceptar(!aceptada);
    if (faltan.length || !aceptada) {
      const primero = faltan[0]?.[0] ?? "autorizacion";
      formulario.current?.querySelector<HTMLElement>(`[data-campo="${primero}"]`)?.focus();
      return;
    }
    const destino = enlaceWhatsApp(redactar(datos, aceptada));
    setEnlace(destino);
    window.open(destino, "_blank", "noopener,noreferrer");
  }

  function atributos(campo: Campo, ayuda = false) {
    const error = errores[campo];
    const descripciones = [ayuda && `${base}-${campo}-ayuda`, error && `${base}-${campo}-error`]
      .filter(Boolean)
      .join(" ");
    return {
      id: `${base}-${campo}`,
      "data-campo": campo,
      value: datos[campo],
      "aria-invalid": error ? true : undefined,
      "aria-describedby": descripciones || undefined,
      className: `${CONTROL} ${error ? "border-red-700" : "border-gris/70"}`,
      onChange: (e: { target: { value: string } }) => cambiar(campo, e.target.value),
    };
  }

  const etiqueta = (campo: Campo, texto: string, opcional = false) => (
    <label htmlFor={`${base}-${campo}`} className="font-semibold">
      {texto}
      {opcional && <span className="font-normal text-gris"> (opcional)</span>}
    </label>
  );

  const error = (campo: Campo) =>
    errores[campo] && (
      <p id={`${base}-${campo}-error`} className="mt-2 font-semibold text-red-700">
        {errores[campo]}
      </p>
    );

  return (
    <form ref={formulario} onSubmit={preparar} noValidate className="grid gap-6 sm:grid-cols-2">
      <div>
        {etiqueta("nombre", "Tu nombre")}
        <input {...atributos("nombre")} type="text" required autoComplete="name" maxLength={80} />
        {error("nombre")}
      </div>
      <div>
        {etiqueta("empresa", "Empresa", true)}
        <input {...atributos("empresa")} type="text" autoComplete="organization" maxLength={80} />
      </div>
      <div className="sm:col-span-2">
        {etiqueta("necesidad", "¿Qué necesitas?")}
        <select {...atributos("necesidad")} required>
          <option value="">Elige una opción</option>
          {NECESIDADES.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
        {error("necesidad")}
      </div>
      <div className="sm:col-span-2">
        {etiqueta("descripcion", "Cuéntanos un poco más")}
        <textarea {...atributos("descripcion", true)} required rows={4} maxLength={600} />
        <p id={`${base}-descripcion-ayuda`} className="mt-2 text-sm text-gris">
          No incluyas claves, documentos de identidad, datos bancarios ni información de salud.
        </p>
        {error("descripcion")}
      </div>
      <div>
        {etiqueta("sitio", "Sitio web actual", true)}
        <input {...atributos("sitio")} type="text" inputMode="url" autoComplete="url" maxLength={120} />
      </div>
      <div>
        {etiqueta("plazo", "¿Para cuándo?", true)}
        <select {...atributos("plazo")}>
          <option value="">Sin definir</option>
          {PLAZOS.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label
          htmlFor={`${base}-autorizacion`}
          className="flex min-h-11 cursor-pointer items-start gap-3 py-2"
        >
          <input
            id={`${base}-autorizacion`}
            data-campo="autorizacion"
            type="checkbox"
            required
            autoComplete="off"
            checked={aceptada !== null}
            onChange={(e) => {
              setAceptada(e.target.checked ? new Date() : null);
              setFaltaAceptar(false);
              setEnlace("");
            }}
            aria-invalid={faltaAceptar || undefined}
            aria-describedby={`${base}-autorizacion-ayuda${faltaAceptar ? ` ${base}-autorizacion-error` : ""}`}
            className="mt-0.5 size-6 shrink-0 accent-azul"
          />
          <span>
            Autorizo a RED AI a tratar los datos que escribo aquí para atender mi solicitud, conforme
            a su política de privacidad.
          </span>
        </label>
        <div className="pl-9">
          <a
            href="/privacidad"
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center font-semibold text-cian-oscuro underline underline-offset-4"
          >
            Leer la política de privacidad
            <span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
          <p id={`${base}-autorizacion-ayuda`} className="text-sm text-gris">
            Es obligatoria para continuar. No autoriza el envío de publicidad.
          </p>
          {faltaAceptar && (
            <p id={`${base}-autorizacion-error`} className="mt-2 font-semibold text-red-700">
              Marca la casilla para autorizar el tratamiento de tus datos.
            </p>
          )}
        </div>
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="min-h-12 w-full rounded-md bg-azul px-6 py-3 font-semibold text-white transition-colors duration-150 hover:bg-cian-oscuro sm:w-auto"
        >
          Continuar en WhatsApp
        </button>
        <div role="status" className="cuerpo mt-4">
          {enlace && (
            <p>
              Tu mensaje está listo. Si WhatsApp no se abrió,{" "}
              <a
                href={enlace}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cian-oscuro underline underline-offset-4"
              >
                ábrelo desde aquí
                <span className="sr-only"> (se abre en otra pestaña)</span>
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
