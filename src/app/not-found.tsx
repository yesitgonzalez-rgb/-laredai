import type { Metadata } from "next";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Boton } from "@/components/ui/Boton";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NoEncontrada() {
  return (
    <PortadaInterior
      titulo="No encontramos esta página"
      texto="Puede que la dirección haya cambiado o tenga un error. Desde el inicio puedes llegar a todas las secciones."
      acciones={<Boton href="/">Ir al inicio</Boton>}
    />
  );
}
