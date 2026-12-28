import type { ReactNode } from "react";

type Props = { titulo: string; texto: string; acciones?: ReactNode; lateral?: ReactNode };

export function PortadaInterior({ titulo, texto, acciones, lateral }: Props) {
  return (
    <section className="sobre-oscuro bg-noche text-white">
      <div className="contenedor grid gap-x-16 gap-y-10 py-16 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:py-24">
        <div>
          <h1 className="titular titular-xl">{titulo}</h1>
          <p className="cuerpo mt-6 max-w-xl text-niebla lg:text-lg">{texto}</p>
          {acciones && <div className="mt-9 flex flex-col gap-3 sm:flex-row">{acciones}</div>}
        </div>
        {lateral}
      </div>
    </section>
  );
}
