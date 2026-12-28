"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Pause, Play } from "lucide-react";

const PASOS = [
  {
    corto: "Mensaje",
    etiqueta: "Mensaje del cliente",
    detalle: "Un cliente escribe por WhatsApp para pedir una cotización.",
  },
  {
    corto: "Agente",
    etiqueta: "Agente",
    detalle: "El agente entiende la solicitud, pide lo que falta y decide el siguiente paso.",
  },
  {
    corto: "CRM",
    etiqueta: "CRM",
    detalle: "Los datos quedan registrados en el CRM, sin copiarlos a mano.",
  },
  {
    corto: "Tarea",
    etiqueta: "Tarea asignada",
    detalle: "El vendedor recibe la tarea con el contexto y el cliente sabe quién lo atiende.",
  },
];

const DURACION_MS = 2600;

/* Proyección isométrica: el plano (x, y) del piso y la altura z. */
const COS = 0.866;
const ORIGEN = { x: 290, y: 104 };
const px = (x: number, y: number) => +(ORIGEN.x + COS * (x - y)).toFixed(2);
const py = (x: number, y: number, z = 0) => +(ORIGEN.y + 0.5 * (x + y) - z).toFixed(2);
const punto = (x: number, y: number, z = 0) => `${px(x, y)},${py(x, y, z)}`;
const poligono = (...p: [number, number, number][]) => p.map((v) => punto(...v)).join(" ");

const ANCHO = 150;
const FONDO = 120;

/* Orden de dibujo: de atrás hacia adelante. */
const BLOQUES = [
  { paso: 0, x: 0, y: 0, alto: 26 },
  { paso: 1, x: 230, y: 0, alto: 62 },
  { paso: 3, x: 0, y: 190, alto: 26 },
  { paso: 2, x: 230, y: 190, alto: 26 },
];

const TRAMOS = [
  { destino: 1, desde: [150, 60], hasta: [230, 60] },
  { destino: 2, desde: [305, 120], hasta: [305, 190] },
  { destino: 3, desde: [230, 250], hasta: [150, 250] },
] as const;

function Interfaz({ paso, activo }: { paso: number; activo: boolean }) {
  const luz = activo ? "var(--color-cian)" : "#5f7fb5";
  const base = "#2b4a82";

  if (paso === 0) {
    return (
      <g>
        <rect x="14" y="16" width="84" height="30" rx="8" fill={base} />
        <rect x="24" y="25" width="58" height="4" rx="2" fill="#a9b9d4" />
        <rect x="24" y="34" width="40" height="4" rx="2" fill="#a9b9d4" />
        <rect x="58" y="56" width="78" height="46" rx="8" fill={luz} />
        <rect x="68" y="66" width="56" height="4" rx="2" fill="#070f1f" />
        <rect x="68" y="76" width="48" height="4" rx="2" fill="#070f1f" />
        <rect x="68" y="86" width="30" height="4" rx="2" fill="#070f1f" />
      </g>
    );
  }
  if (paso === 1) {
    return (
      <g fill="none" stroke={luz} strokeWidth="4" strokeLinecap="round">
        <path d="M16 60H46M94 60H122M70 36V22H122M70 84V98H122" />
        <circle cx="70" cy="60" r="24" fill="#070f1f" />
        <circle cx="70" cy="60" r="9" fill={luz} stroke="none" />
        {[22, 60, 98].map((cy) => (
          <circle key={cy} cx="128" cy={cy} r="6" fill="#070f1f" />
        ))}
      </g>
    );
  }
  if (paso === 2) {
    return (
      <g>
        {[0, 1, 2, 3].map((f) => (
          <g key={f} transform={`translate(12 ${14 + f * 24})`}>
            <rect width="126" height="19" rx="4" fill={f === 1 ? luz : base} />
            <circle cx="11" cy="9.5" r="4.5" fill={f === 1 ? "#070f1f" : "#a9b9d4"} />
            <rect x="24" y="7.5" width="44" height="4" rx="2" fill={f === 1 ? "#070f1f" : "#a9b9d4"} />
            <rect x="86" y="7.5" width="28" height="4" rx="2" fill={f === 1 ? "#070f1f" : "#7f97c2"} />
          </g>
        ))}
      </g>
    );
  }
  return (
    <g>
      {[0, 1, 2].map((c) => (
        <g key={c} transform={`translate(${12 + c * 43} 14)`}>
          <rect width="38" height="92" rx="5" fill="#1b3767" />
          <rect x="5" y="6" width="28" height="22" rx="3" fill={c === 0 ? luz : base} />
          {c !== 0 && <rect x="5" y="33" width="28" height="22" rx="3" fill={base} />}
          {c === 2 && <rect x="5" y="60" width="28" height="22" rx="3" fill={base} />}
        </g>
      ))}
    </g>
  );
}

function Bloque({
  x,
  y,
  alto,
  activo,
  children,
}: {
  x: number;
  y: number;
  alto: number;
  activo: boolean;
  children: ReactNode;
}) {
  const X = x + ANCHO;
  const Y = y + FONDO;
  const borde = activo ? "var(--color-cian)" : "#3a5d9c";
  return (
    <g strokeLinejoin="round">
      <polygon
        points={poligono([x, Y, alto], [X, Y, alto], [X, Y, 0], [x, Y, 0])}
        fill="#0f2247"
        stroke={borde}
      />
      <polygon
        points={poligono([X, y, alto], [X, Y, alto], [X, Y, 0], [X, y, 0])}
        fill="#091730"
        stroke={borde}
      />
      <polygon
        points={poligono([x, y, alto], [X, y, alto], [X, Y, alto], [x, Y, alto])}
        fill="#152c59"
        stroke={borde}
        strokeWidth={activo ? 2 : 1}
      />
      <g transform={`matrix(${COS} 0.5 ${-COS} 0.5 ${px(x, y)} ${py(x, y, alto)})`}>{children}</g>
    </g>
  );
}

export function RecorridoSolicitud() {
  const [paso, setPaso] = useState(0);
  const [reproduciendo, setReproduciendo] = useState(true);

  // Recorre los pasos una vez y se detiene en el último.
  useEffect(() => {
    if (!reproduciendo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const reloj = setTimeout(() => {
      if (paso === PASOS.length - 1) setReproduciendo(false);
      else setPaso(paso + 1);
    }, DURACION_MS);
    return () => clearTimeout(reloj);
  }, [paso, reproduciendo]);

  const alternar = () => {
    if (!reproduciendo && paso === PASOS.length - 1) setPaso(0);
    setReproduciendo(!reproduciendo);
  };

  return (
    <figure>
      <svg
        viewBox="-32 18 704 464"
        role="img"
        aria-label="Ejemplo de sistema conectado: un mensaje de WhatsApp pasa por un agente, se registra en el CRM y termina como una tarea asignada."
        className="h-auto w-full"
      >
        <polygon
          points={poligono([-28, -28, 0], [408, -28, 0], [408, 338, 0], [-28, 338, 0])}
          fill="#0a1730"
          stroke="#1b3767"
        />

        {TRAMOS.map((t) => {
          const [x1, y1] = t.desde;
          const [x2, y2] = t.hasta;
          const hecho = paso >= t.destino;
          return (
            <path
              key={t.destino}
              d={`M${punto(x1, y1, 6)} L${punto(x2, y2, 6)}`}
              fill="none"
              stroke={hecho ? "var(--color-cian)" : "#3a5d9c"}
              strokeWidth="4"
              strokeDasharray="8 4"
              className={paso === t.destino && reproduciendo ? "tramo-activo" : undefined}
            />
          );
        })}

        {BLOQUES.map((b) => (
          <Bloque key={b.paso} x={b.x} y={b.y} alto={b.alto} activo={paso === b.paso}>
            <Interfaz paso={b.paso} activo={paso === b.paso} />
          </Bloque>
        ))}

        {BLOQUES.map((b) => {
          const cx = px(b.x, b.y);
          const cy = py(b.x, b.y, b.alto) - 34;
          const activo = paso === b.paso;
          const texto = PASOS[b.paso].etiqueta;
          const w = texto.length * 7.9 + 26;
          return (
            <g key={b.paso} className="hidden sm:block">
              <path d={`M${cx} ${cy + 14}V${cy + 34}`} stroke={activo ? "#22d3ee" : "#5f7fb5"} />
              <rect
                x={cx - w / 2}
                y={cy - 14}
                width={w}
                height="28"
                rx="5"
                fill={activo ? "#22d3ee" : "#0b1b3a"}
                stroke={activo ? "#22d3ee" : "#5f7fb5"}
              />
              <text
                x={cx}
                y={cy + 5}
                textAnchor="middle"
                fontSize="15"
                fontWeight="600"
                fill={activo ? "#070f1f" : "#ffffff"}
              >
                {texto}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 flex items-stretch gap-2">
        <ol className="grid flex-1 grid-cols-4 gap-2">
          {PASOS.map((p, i) => (
            <li key={p.corto}>
              <button
                type="button"
                aria-pressed={paso === i}
                onClick={() => {
                  setReproduciendo(false);
                  setPaso(i);
                }}
                className={`min-h-11 w-full border-t-2 pt-2 text-left text-sm font-semibold transition-colors duration-150 hover:text-white ${
                  paso === i ? "border-cian text-white" : "border-linea text-niebla"
                }`}
              >
                {p.corto}
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={alternar}
          aria-label={reproduciendo ? "Pausar el recorrido" : "Reproducir el recorrido"}
          className="flex size-11 shrink-0 items-center justify-center rounded-md border border-linea text-niebla hover:border-niebla hover:text-white motion-reduce:hidden"
        >
          {reproduciendo ? (
            <Pause size={18} aria-hidden="true" />
          ) : (
            <Play size={18} aria-hidden="true" />
          )}
        </button>
      </div>

      <figcaption className="mt-4">
        <p className="min-h-13 text-base text-white">{PASOS[paso].detalle}</p>
        <p className="mt-2 text-sm text-niebla">Ejemplo ilustrativo de un sistema conectado.</p>
      </figcaption>
    </figure>
  );
}
