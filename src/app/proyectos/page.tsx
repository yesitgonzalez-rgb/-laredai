import type { Metadata } from "next";
import Image from "next/image";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Seccion } from "@/components/secciones/Seccion";
import { EnlaceFlecha } from "@/components/ui/EnlaceFlecha";
import { EtiquetaEstado } from "@/components/ui/EtiquetaEstado";
import { ESTADOS_PROYECTOS } from "@/content/estados";
import { PROYECTOS } from "@/content/proyectos";
import { metadatos } from "@/lib/metadatos";

export const metadata: Metadata = metadatos({
  titulo: "Proyectos digitales",
  descripcion:
    "Proyectos digitales de RED AI y de clientes que autorizaron mostrarlos: qué necesitaban, qué hacen hoy y qué no incluyen todavía.",
  ruta: "/proyectos",
});

export default function Proyectos() {
  return (
    <>
      <PortadaInterior
        titulo="Proyectos que puedes conocer"
        texto="Mostramos lo que funciona hoy y también lo que falta. Cada ficha dice de quién es el proyecto y en qué estado está."
      />

      {PROYECTOS.map((p, i) => (
        <Seccion
          key={p.slug}
          fondo={i % 2 ? "papel" : "blanco"}
          className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16"
        >
          <Image
            {...p.portada}
            alt={p.portada.alt}
            loading={i === 0 ? "eager" : "lazy"}
            sizes="(max-width: 1024px) 100vw, 56vw"
            className="h-auto w-full rounded-lg border border-borde"
          />
          <div>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gris">
              {p.relacion}
              <EtiquetaEstado estado={p.estado} />
            </p>
            <h2 className="titular titular-lg mt-4">{p.nombre}</h2>
            <p className="cuerpo mt-5 text-gris">{p.resumen}</p>
            <div className="mt-6">
              <EnlaceFlecha href={`/proyectos/${p.slug}`}>Ver la ficha de {p.nombre}</EnlaceFlecha>
            </div>
          </div>
        </Seccion>
      ))}

      <Seccion>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 className="titular titular-lg">Cómo leer esta página</h2>
          <div>
            <dl className="border-t border-borde">
              {ESTADOS_PROYECTOS.map((e) => (
                <div
                  key={e.estado}
                  className="grid gap-x-8 gap-y-1 border-b border-borde py-5 sm:grid-cols-[12rem_1fr]"
                >
                  <dt>
                    <EtiquetaEstado estado={e.estado} />
                  </dt>
                  <dd className="cuerpo text-gris">{e.significado}</dd>
                </div>
              ))}
            </dl>
            <p className="cuerpo mt-6 text-gris">
              Solo aparecen proyectos propios o con autorización de su dueño. No publicamos cifras ni
              opiniones que no podamos comprobar.
            </p>
          </div>
        </div>
      </Seccion>

      <CierreOrientacion
        titulo="¿Tienes una idea parecida o algo muy distinto?"
        texto="Cuéntanos qué necesita hacer tu empresa. Te decimos si se puede construir, integrar o resolver de otra forma."
      />
    </>
  );
}
