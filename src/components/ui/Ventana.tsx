import type { ReactNode } from "react";

type Props = {
  titulo: string;
  detalle: string;
  /** Lo que muestra el ejemplo, para quien no puede verlo. */
  descripcion: string;
  pie?: string;
  /** Cuando la ventana va sobre fondo oscuro. */
  oscuro?: boolean;
  children: ReactNode;
};

/* Marco de las interfaces de ejemplo. Siempre indica que son ilustrativas. */
export function Ventana({
  titulo,
  detalle,
  descripcion,
  pie = "Ejemplo ilustrativo.",
  oscuro = false,
  children,
}: Props) {
  return (
    <figure>
      <div
        role="img"
        aria-label={descripcion}
        className={`overflow-hidden rounded-xl bg-azul text-white ${
          oscuro ? "border border-linea" : "shadow-[0_32px_64px_-24px_rgba(11,27,58,0.55)]"
        }`}
      >
        <div aria-hidden="true">
          <div className="flex items-center justify-between gap-4 border-b border-linea px-5 py-4">
            <p className="font-semibold">{titulo}</p>
            <p className="rounded bg-panel px-3 py-1 text-sm text-niebla">{detalle}</p>
          </div>
          {children}
        </div>
      </div>
      <figcaption className={`mt-4 text-sm ${oscuro ? "text-niebla" : "text-gris"}`}>{pie}</figcaption>
    </figure>
  );
}
