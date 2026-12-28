"use client";

import { AGENTES } from "@/content/agentes";
import { EtiquetaEstado } from "@/components/ui/EtiquetaEstado";
import { usePestanas } from "@/components/ui/usePestanas";

const IDS = AGENTES.map((a) => a.id);

function Lista({ titulo, elementos }: { titulo: string; elementos: string[] }) {
  return (
    <div>
      <h4 className="text-lg font-bold">{titulo}</h4>
      <ul className="cuerpo mt-3 list-disc space-y-2 pl-5 text-gris marker:text-cian-oscuro">
        {elementos.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export function ExploradorAgentes() {
  const { elegido, lista, pestana, panel } = usePestanas(IDS);

  return (
    <div className="grid gap-8 lg:grid-cols-[20rem_1fr] lg:gap-14">
      <div
        {...lista}
        aria-label="Agentes"
        className="grid grid-cols-2 gap-2 self-start lg:sticky lg:top-28 lg:grid-cols-1 lg:gap-0 lg:border-t lg:border-borde"
      >
        {AGENTES.map((a, i) => (
          <button
            key={a.id}
            {...pestana(i)}
            className={`flex min-h-14 flex-col justify-center rounded-md border px-4 py-3 text-left transition-colors duration-150 lg:rounded-none lg:border-0 lg:border-b lg:border-borde ${
              elegido === i ? "border-azul bg-azul text-white" : "border-borde bg-white hover:border-gris lg:bg-transparent lg:hover:bg-white"
            }`}
          >
            <span className="leading-snug font-semibold">{a.nombre}</span>
            <EtiquetaEstado estado={a.estado} etiqueta={a.etiqueta} oscuro={elegido === i} />
          </button>
        ))}
      </div>

      {AGENTES.map((a, i) => (
        <div key={a.id} {...panel(i)}>
          <h3 className="titular text-3xl">{a.nombre}</h3>
          <p className="cuerpo mt-3 text-lg">{a.resumen}</p>
          <p className="mt-5 max-w-2xl rounded-md bg-white px-5 py-4 text-gris">
            <strong className="text-tinta">{a.etiqueta ?? a.estado}.</strong> {a.notaEstado}
          </p>

          <div className="mt-9 grid gap-9 md:grid-cols-2 xl:grid-cols-3">
            <Lista titulo={a.estado === "En desarrollo" ? "Qué hará" : "Qué hace"} elementos={a.hace} />
            <Lista titulo="Qué necesita" elementos={a.necesita} />
            <Lista titulo="Integraciones posibles" elementos={a.integra} />
          </div>

          <div className="mt-10 rounded-xl bg-azul p-6 text-white sm:p-8">
            <h4 className="text-lg font-bold">Ejemplo de recorrido</h4>
            <ol className="mt-5">
              {a.recorrido.map((r, n) => (
                <li
                  key={r.paso}
                  className="relative grid gap-x-6 pb-6 pl-8 last:pb-0 sm:grid-cols-[6rem_1fr]"
                >
                  {n < a.recorrido.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-3 -bottom-1 left-[7px] w-px bg-linea"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`absolute top-1 left-0 size-[15px] rounded-full border-2 ${
                      n === a.recorrido.length - 1 ? "border-cian bg-cian" : "border-niebla bg-azul"
                    }`}
                  />
                  <span className="text-niebla">{r.paso}</span>
                  <span className="font-medium">{r.texto}</span>
                </li>
              ))}
            </ol>
            <p className="mt-7 border-t border-linea pt-5 text-niebla">
              <strong className="text-white">Interviene una persona:</strong> {a.traspaso}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
