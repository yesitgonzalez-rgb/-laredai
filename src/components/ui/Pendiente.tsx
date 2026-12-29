import type { ReactNode } from "react";
import { impedirPublicacion } from "@/lib/borrador";

/* Dato que todavía no está confirmado. Solo debe verse en la copia local. */
export function Pendiente({ children, oscuro = false }: { children: ReactNode; oscuro?: boolean }) {
  impedirPublicacion("Dato pendiente");
  return (
    <span
      className={`box-decoration-clone rounded border border-dashed px-2 py-0.5 text-[0.9375em] font-semibold ${
        oscuro ? "border-cian text-cian" : "border-cian-oscuro bg-white text-cian-oscuro"
      }`}
    >
      Pendiente: {children}
    </span>
  );
}
