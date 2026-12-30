"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { enlaceWhatsApp } from "@/lib/site";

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

function redactar(d: Datos) {
  const linea = (nombre: string, valor: string) => (valor.trim() ? `${nombre}: ${valor.trim()}` : "");
  return [
    `Hola, RED AI. Soy ${d.nombre.trim()} y quiero solicitar una orientación gratuita.`,
    "",
    linea("Necesito", d.necesidad),
    linea("Descripción", d.descripcion),
    linea("Empresa", d.empresa),
    linea("Sitio actual", d.sitio),
    linea("Plazo", d.plazo),
  ]
    .filter((l, i) => l || i === 1)
    .join("\n");
}

const CONTROL =
  "mt-2 block min-h-12 w-full rounded-md border bg-white px-4 py-3 text-base text-tinta";

/* Prepara un mensaje de WhatsApp. No envía ni guarda datos en el sitio. Los
   campos no llevan `name` para que nunca terminen en la dirección de la página. */
export function FormularioWhatsApp() {
  const base = useId();
  const formulario = useRef<HTMLFormElement>(null);
  const [datos, setDatos] = useState<Datos>(VACIO);
  const [errores, setErrores] = useState<Partial<Datos>>({});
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
    if (faltan.length) {
      formulario.current?.querySelector<HTMLElement>(`[data-campo="${faltan[0][0]}"]`)?.focus();
      return;
    }
    const destino = enlaceWhatsApp(redactar(datos));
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
