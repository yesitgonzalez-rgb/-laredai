import { Seccion } from "@/components/secciones/Seccion";
import { EtiquetaEstado } from "@/components/ui/EtiquetaEstado";
import type { Estado } from "@/content/estados";

const USOS: { nombre: string; estado: Estado; texto: string }[] = [
  {
    nombre: "Sitio con servicios y profesionales",
    estado: "Implementable",
    texto: "Información clara sobre especialidades, sedes, horarios y formas de contacto.",
  },
  {
    nombre: "Tienda de bienestar",
    estado: "Disponible",
    texto: "Catálogo y pedidos por WhatsApp, como en Tu Tienda de la Salud.",
  },
  {
    nombre: "Agenda y recordatorios",
    estado: "Implementable",
    texto: "Citas, cambios y avisos conectados con el calendario, si este lo permite.",
  },
  {
    nombre: "Agente de reservas y citas",
    estado: "En desarrollo",
    texto: "Atenderá solicitudes de horario por mensaje. Todavía no está validado.",
  },
];

const LIMITES = [
  {
    titulo: "No diagnostica ni receta",
    texto: "La tecnología orienta sobre servicios y citas. Lo clínico lo responde un profesional.",
  },
  {
    titulo: "Las urgencias van a una persona",
    texto: "No se atienden en un chat. Se muestra el canal que defina la institución.",
  },
  {
    titulo: "Los datos de salud son sensibles",
    texto: "Se piden solo los necesarios, con autorización expresa y acceso limitado.",
  },
];

export function SectorSalud() {
  return (
    <Seccion id="salud" fondo="papel">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <p className="font-semibold">Sector salud</p>
          <h2 className="titular titular-lg mt-3">
            Tecnología para la parte administrativa de la salud
          </h2>
          <p className="cuerpo mt-5 text-gris">
            Para consultorios, clínicas y marcas de bienestar. Aplicamos los mismos servicios a la agenda, la información al paciente y los productos de
            bienestar, con cuidados adicionales.
          </p>
        </div>
        <ul className="border-t border-borde">
          {USOS.map((u) => (
            <li key={u.nombre} className="border-b border-borde py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-lg font-bold">{u.nombre}</h3>
                <EtiquetaEstado estado={u.estado} />
              </div>
              <p className="mt-1.5 text-gris">{u.texto}</p>
            </li>
          ))}
        </ul>
      </div>
      <dl className="mt-14 grid gap-8 rounded-xl bg-white p-7 md:grid-cols-3 lg:p-9">
        {LIMITES.map((l) => (
          <div key={l.titulo}>
            <dt className="text-lg font-bold">{l.titulo}</dt>
            <dd className="mt-2 leading-relaxed text-gris">{l.texto}</dd>
          </div>
        ))}
      </dl>
    </Seccion>
  );
}
