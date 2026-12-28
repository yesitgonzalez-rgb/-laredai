import type { Estado } from "@/content/estados";

/* La forma cambia además del color, para no depender solo del color. */
const MARCA: Record<Estado, string> = {
  Disponible: "bg-current",
  Publicado: "bg-current",
  "Demostración funcional":
    "bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)] border border-current",
  Demostración:
    "bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)] border border-current",
  Implementable:
    "bg-[radial-gradient(circle,currentColor_30%,transparent_34%)] border border-current",
  "En desarrollo": "border border-current",
};

type Props = { estado: Estado; etiqueta?: string; oscuro?: boolean };

export function EtiquetaEstado({ estado, etiqueta = estado, oscuro = false }: Props) {
  const color =
    estado === "En desarrollo"
      ? oscuro
        ? "text-niebla"
        : "text-gris"
      : oscuro
        ? "text-cian"
        : "text-cian-oscuro";

  return (
    <span className={`inline-flex items-baseline gap-2 text-sm leading-snug font-semibold ${color}`}>
      <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${MARCA[estado]}`} />
      {etiqueta}
    </span>
  );
}
