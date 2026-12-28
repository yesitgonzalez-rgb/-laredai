import type { ReactNode } from "react";

const TRAZO = { fill: "none", stroke: "#a9b9d4", strokeWidth: 3, strokeLinejoin: "round" } as const;
const CIAN = "var(--color-cian)";

const ESCENAS: { nombre: string; nota: string; dibujo: ReactNode }[] = [
  {
    nombre: "Contexto",
    nota: "El problema, sin explicarlo",
    dibujo: (
      <>
        <path {...TRAZO} d="M12 92H148M30 92V44H74V92M30 60H74M96 92V66H130V92" />
        <circle cx="113" cy="50" r="7" fill={CIAN} />
      </>
    ),
  },
  {
    nombre: "Detalle",
    nota: "El producto real, de cerca",
    dibujo: (
      <>
        <path {...TRAZO} d="M52 40H108V96H52zM52 40 66 26H122L108 40M122 26V82L108 96" />
        <rect x="64" y="58" width="32" height="18" rx="2" fill={CIAN} />
      </>
    ),
  },
  {
    nombre: "Uso",
    nota: "Una persona lo utiliza",
    dibujo: (
      <>
        <path {...TRAZO} d="M58 98V80C58 66 68 60 80 60S102 66 102 80V98M96 72 124 58" />
        <circle {...TRAZO} cx="80" cy="42" r="13" />
        <rect x="120" y="42" width="18" height="22" rx="2" fill={CIAN} />
      </>
    ),
  },
  {
    nombre: "Cierre",
    nota: "Qué hacer después",
    dibujo: (
      <>
        <path {...TRAZO} d="M44 34H116M56 48H104" strokeLinecap="round" />
        <rect x="46" y="64" width="68" height="22" rx="5" fill={CIAN} />
      </>
    ),
  },
];

/* Guion gráfico inventado: cuatro escenas de un video corto de producto. */
export function GuionGrafico() {
  return (
    <figure>
      <ol className="grid grid-cols-2 gap-x-4 gap-y-6">
        {ESCENAS.map((e, i) => (
          <li key={e.nombre}>
            <svg
              viewBox="0 0 160 112"
              aria-hidden="true"
              className="h-auto w-full rounded-lg border border-linea bg-azul"
            >
              {e.dibujo}
            </svg>
            <p className="mt-2.5 leading-snug font-semibold">
              {i + 1}. {e.nombre}
            </p>
            <p className="text-sm text-niebla">{e.nota}</p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-niebla">
        Guion gráfico ilustrativo para un video corto de producto.
      </figcaption>
    </figure>
  );
}
