import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGINAS_PENDIENTES } from "@/lib/site";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Boton } from "@/components/ui/Boton";

/* Página temporal del entorno local para las secciones de la etapa D.
   No debe publicarse. */
export const dynamicParams = false;

type Props = { params: Promise<{ seccion: string }> };

export function generateStaticParams() {
  return Object.keys(PAGINAS_PENDIENTES).map((seccion) => ({ seccion }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { seccion } = await params;
  return { title: PAGINAS_PENDIENTES[seccion], robots: { index: false, follow: false } };
}

export default async function PaginaPendiente({ params }: Props) {
  const { seccion } = await params;
  const titulo = PAGINAS_PENDIENTES[seccion];
  if (!titulo) notFound();

  return (
    <PortadaInterior
      titulo={titulo}
      texto="Esta página está en construcción y se desarrollará en la próxima etapa del rediseño."
      acciones={
        <Boton href="/" variante="contorno">
          Volver al inicio
        </Boton>
      }
    />
  );
}
