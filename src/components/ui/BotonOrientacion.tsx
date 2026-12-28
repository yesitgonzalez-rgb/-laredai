import { ORIENTACION } from "@/lib/site";
import { Boton } from "./Boton";

type Props = { tamano?: "normal" | "compacto"; className?: string };

/* Acción principal del sitio: mismo texto y mismo destino en todas las páginas. */
export function BotonOrientacion(props: Props) {
  return (
    <Boton href={ORIENTACION.href} {...props}>
      {ORIENTACION.texto}
    </Boton>
  );
}
