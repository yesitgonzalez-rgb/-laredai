import { EtiquetaEstado } from "@/components/ui/EtiquetaEstado";
import { ESTADOS_SERVICIOS, type EstadoServicio } from "@/content/estados";

export type Alcance = {
  nombre: string;
  estado: EstadoServicio;
  cuando: string;
  incluye: string[];
};

/* Lo que abarca un servicio, con el estado real de cada parte. */
export function AlcanceServicio({ alcances }: { alcances: Alcance[] }) {
  const usados = ESTADOS_SERVICIOS.filter((e) => alcances.some((a) => a.estado === e.estado));

  return (
    <>
      <ul className="border-t-2 border-azul">
        {alcances.map((a) => (
          <li
            key={a.nombre}
            className="grid gap-x-10 gap-y-4 border-b border-borde py-8 md:grid-cols-[1fr_1.2fr_1.2fr]"
          >
            <div>
              <h3 className="titular mb-2 text-2xl">{a.nombre}</h3>
              <EtiquetaEstado estado={a.estado} />
            </div>
            <p className="cuerpo text-gris">{a.cuando}</p>
            <ul className="cuerpo list-disc space-y-1 pl-5 font-medium marker:text-cian-oscuro">
              {a.incluye.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <dl className="mt-6 flex flex-col gap-x-10 gap-y-3 text-sm lg:flex-row lg:flex-wrap">
        {usados.map((e) => (
          <div key={e.estado} className="flex flex-wrap items-baseline gap-x-2">
            <dt>
              <EtiquetaEstado estado={e.estado} />
            </dt>
            <dd className="text-gris">{e.significado}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
