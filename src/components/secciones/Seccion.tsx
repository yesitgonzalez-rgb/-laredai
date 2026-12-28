import type { ReactNode } from "react";

const FONDOS = {
  blanco: "",
  papel: "bg-papel",
  azul: "sobre-oscuro bg-azul text-white",
  noche: "sobre-oscuro bg-noche text-white",
} as const;

type Props = {
  children: ReactNode;
  id?: string;
  fondo?: keyof typeof FONDOS;
  className?: string;
};

/* Fondo, ancho y márgenes comunes. `className` organiza el contenido interior. */
export function Seccion({ children, id, fondo = "blanco", className = "" }: Props) {
  return (
    <section id={id} className={FONDOS[fondo]}>
      <div className={`contenedor py-20 lg:py-28 ${className}`}>{children}</div>
    </section>
  );
}
