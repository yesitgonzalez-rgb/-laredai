import type { ReactNode } from "react";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { impedirPublicacion } from "@/lib/borrador";

export type Apartado = { id: string; titulo: string; contenido: ReactNode };

type Props = { titulo: string; texto: string; apartados: Apartado[] };

/* Borrador para revisión profesional. Nunca debe publicarse en este estado. */
export function DocumentoLegal({ titulo, texto, apartados }: Props) {
  impedirPublicacion(titulo);
  return (
    <>
      <PortadaInterior titulo={titulo} texto={texto} />
      <div className="contenedor grid gap-12 py-16 lg:grid-cols-[17rem_1fr] lg:gap-20 lg:py-24">
        <nav aria-label="Contenido del documento">
          <h2 className="font-bold">En este documento</h2>
          <ol className="mt-3">
            {apartados.map((a, i) => (
              <li key={a.id}>
                <a
                  href={`#${a.id}`}
                  className="flex min-h-9 items-center gap-3 py-1 text-gris underline-offset-4 hover:text-cian-oscuro hover:underline"
                >
                  <span aria-hidden="true">{i + 1}</span>
                  {a.titulo}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl min-w-0">
          <div role="note" className="cuerpo border-2 border-dashed border-cian-oscuro bg-papel p-6">
            <p className="text-lg font-bold">Borrador local, sin vigencia</p>
            <p className="mt-2 text-gris">
              Falta confirmar los datos marcados como «Pendiente» y la revisión de un abogado. Este
              texto no es asesoría jurídica ni prueba de cumplimiento legal.
            </p>
          </div>
          {apartados.map((a, i) => (
            <section
              key={a.id}
              id={a.id}
              className="cuerpo mt-12 [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:marker:text-cian-oscuro"
            >
              <h2 className="titular text-2xl">
                {i + 1}. {a.titulo}
              </h2>
              <div className="text-gris">{a.contenido}</div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
