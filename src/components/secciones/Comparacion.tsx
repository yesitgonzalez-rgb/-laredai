import { EtiquetaEstado } from "@/components/ui/EtiquetaEstado";
import type { Estado } from "@/content/estados";

export type Opcion = {
  titulo: string;
  estado?: Estado;
  etiqueta?: string;
  texto: string;
  puntos?: string[];
  cierre?: string;
};

/* Dos o tres opciones lado a lado, para ayudar a elegir. */
export function Comparacion({ opciones }: { opciones: Opcion[] }) {
  return (
    <div
      className={`grid border-t-2 border-azul ${
        opciones.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
      }`}
    >
      {opciones.map((o) => (
        <div
          key={o.titulo}
          className="border-b border-borde py-8 md:border-r md:border-b-0 md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
        >
          <h3 className="text-xl font-bold">{o.titulo}</h3>
          {o.estado && (
            <p className="mt-1.5">
              <EtiquetaEstado estado={o.estado} etiqueta={o.etiqueta} />
            </p>
          )}
          <p className="cuerpo mt-3 text-gris">{o.texto}</p>
          {o.puntos && (
            <ul className="cuerpo mt-4 list-disc space-y-1.5 pl-5 marker:text-cian-oscuro">
              {o.puntos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          {o.cierre && <p className="cuerpo mt-4 font-semibold">{o.cierre}</p>}
        </div>
      ))}
    </div>
  );
}
