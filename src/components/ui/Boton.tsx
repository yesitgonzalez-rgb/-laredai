import Link from "next/link";
import type { ReactNode } from "react";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-md text-center font-semibold transition-colors duration-150";

const TAMANOS = {
  normal: "min-h-12 px-6 py-3 text-base",
  compacto: "min-h-11 px-5 py-2 text-[0.9375rem]",
} as const;

const VARIANTES = {
  principal: "bg-cian text-noche hover:bg-white",
  contorno: "border border-niebla/50 text-white hover:border-white hover:bg-white/5",
  oscuro: "bg-azul text-white hover:bg-cian-oscuro",
} as const;

type Props = {
  href: string;
  children: ReactNode;
  variante?: keyof typeof VARIANTES;
  tamano?: keyof typeof TAMANOS;
  className?: string;
};

export function Boton({
  href,
  children,
  variante = "principal",
  tamano = "normal",
  className = "",
}: Props) {
  const clases = `${BASE} ${TAMANOS[tamano]} ${VARIANTES[variante]} ${className}`;

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={clases}>
        {children}
        <span className="sr-only"> (se abre en otra pestaña)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={clases}>
      {children}
    </Link>
  );
}
