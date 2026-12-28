"use client";

import type { ReactNode } from "react";
import { usePestanas } from "@/components/ui/usePestanas";

/* De arriba hacia abajo, como se apilan en el dibujo. */
const CAPAS = [
  {
    id: "pantallas",
    nombre: "Pantallas",
    texto: "Lo que ven los clientes y el equipo, en computador y celular.",
    decision: "Qué necesita hacer cada persona y con cuántos pasos.",
  },
  {
    id: "reglas",
    nombre: "Reglas del negocio",
    texto: "Las condiciones de la empresa: precios, permisos, aprobaciones y límites.",
    decision: "Qué puede decidir el sistema y qué debe aprobar una persona.",
  },
  {
    id: "datos",
    nombre: "Datos",
    texto: "Clientes, pedidos, documentos e historial, organizados en un solo lugar.",
    decision: "Qué se guarda, quién puede verlo y por cuánto tiempo.",
  },
  {
    id: "conexiones",
    nombre: "Conexiones",
    texto: "El intercambio con contabilidad, mensajería, pagos y otras herramientas.",
    decision: "Qué sistema tiene el dato correcto cuando dos no coinciden.",
  },
  {
    id: "operacion",
    nombre: "Operación",
    texto: "Servidores, copias de seguridad, vigilancia de fallas y actualizaciones.",
    decision: "Quién responde cuando algo falla y cómo se recupera la información.",
  },
];

const CLARO = "#a9b9d4";
const BASE = "#2b4a82";
const LUZ = "var(--color-cian)";

/* Cada dibujo ocupa un plano de 200 × 200 que se proyecta en isométrico. */
const DIBUJOS: ReactNode[] = [
  <g key="pantallas">
    <rect x="18" y="24" width="112" height="140" rx="8" fill={BASE} />
    <rect x="30" y="38" width="88" height="34" rx="5" fill={LUZ} />
    <rect x="30" y="86" width="88" height="8" rx="4" fill={CLARO} />
    <rect x="30" y="106" width="60" height="8" rx="4" fill={CLARO} />
    <rect x="144" y="62" width="42" height="102" rx="8" fill={BASE} />
    <rect x="152" y="74" width="26" height="22" rx="4" fill={LUZ} />
  </g>,
  <g key="reglas" fill="none" stroke={CLARO} strokeWidth="6">
    <path d="M100 58V100M100 100H48V138M100 100H152V138" />
    <rect x="72" y="22" width="56" height="36" rx="6" fill={LUZ} stroke="none" />
    <rect x="22" y="138" width="52" height="34" rx="6" fill={BASE} stroke="none" />
    <rect x="126" y="138" width="52" height="34" rx="6" fill={BASE} stroke="none" />
  </g>,
  <g key="datos">
    {[0, 1, 2, 3, 4].map((f) => (
      <g key={f} transform={`translate(24 ${22 + f * 33})`}>
        <rect width="152" height="25" rx="5" fill={f === 1 ? LUZ : BASE} />
        <rect x="12" y="9" width="50" height="7" rx="3" fill={f === 1 ? "#070f1f" : CLARO} />
        <rect x="100" y="9" width="36" height="7" rx="3" fill={f === 1 ? "#070f1f" : CLARO} />
      </g>
    ))}
  </g>,
  <g key="conexiones" fill={BASE} stroke={CLARO} strokeWidth="6">
    <path d="M100 100 46 46M100 100l54-54M100 100l-54 54M100 100l54 54" />
    <circle cx="46" cy="46" r="20" />
    <circle cx="154" cy="46" r="20" />
    <circle cx="46" cy="154" r="20" />
    <circle cx="154" cy="154" r="20" />
    <circle cx="100" cy="100" r="26" fill={LUZ} stroke="none" />
  </g>,
  <g key="operacion">
    <path
      d="M18 104H62L80 58 112 148 132 104H182"
      fill="none"
      stroke={LUZ}
      strokeWidth="8"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </g>,
];

const MEDIO_ANCHO = 173.2;
const SEPARACION = 62;
const GROSOR = 12;

function Capa({ i, elegido }: { i: number; elegido: number }) {
  const activa = i === elegido;
  const y = 14 + i * SEPARACION;
  const borde = activa ? LUZ : "#3a5d9c";
  const [izq, der, cx] = [200 - MEDIO_ANCHO, 200 + MEDIO_ANCHO, 200];
  return (
    <g
      stroke={borde}
      strokeLinejoin="round"
      /* Las capas de encima se aclaran para dejar ver la elegida. */
      className="transition-opacity duration-300"
      opacity={i < elegido ? 0.16 : 1}
    >
      <path
        d={`M${izq} ${y + 100}v${GROSOR}L${cx} ${y + 200 + GROSOR}v${-GROSOR}z`}
        fill="#0f2247"
      />
      <path
        d={`M${der} ${y + 100}v${GROSOR}L${cx} ${y + 200 + GROSOR}v${-GROSOR}z`}
        fill="#091730"
      />
      <path
        d={`M${cx} ${y} ${der} ${y + 100} ${cx} ${y + 200} ${izq} ${y + 100}z`}
        fill={activa ? "#18356b" : "#12264d"}
        strokeWidth={activa ? 2 : 1}
      />
      {activa && (
        <g stroke="none" transform={`matrix(.866 .5 -.866 .5 ${cx} ${y})`}>
          {DIBUJOS[i]}
        </g>
      )}
    </g>
  );
}

export function CapasSistema() {
  const { elegido, lista, pestana, panel } = usePestanas(CAPAS.map((c) => c.id));

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <svg
        viewBox="20 6 360 480"
        role="img"
        aria-label={`Un sistema dibujado en cinco capas. Se destaca: ${CAPAS[elegido].nombre}.`}
        className="mx-auto h-auto w-full max-w-sm lg:max-w-md"
      >
        {CAPAS.map((c, i) => CAPAS.length - 1 - i).map((i) => (
          <Capa key={CAPAS[i].id} i={i} elegido={elegido} />
        ))}
      </svg>

      <div>
        <div {...lista} aria-label="Capas de un sistema" className="border-t border-linea">
          {CAPAS.map((c, i) => (
            <button
              key={c.id}
              {...pestana(i)}
              className={`flex min-h-13 w-full items-center gap-4 border-b border-linea text-left text-lg font-semibold transition-colors duration-150 ${
                elegido === i ? "text-cian" : "text-white hover:text-cian"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-0.5 transition-all duration-150 ${
                  elegido === i ? "w-6 bg-cian" : "w-3 bg-linea"
                }`}
              />
              {c.nombre}
            </button>
          ))}
        </div>
        {CAPAS.map((c, i) => (
          <div key={c.id} {...panel(i)} className="mt-7 lg:min-h-44">
            <p className="cuerpo lg:text-lg">{c.texto}</p>
            <p className="cuerpo mt-3 text-niebla">
              <strong className="text-white">Lo que se decide aquí:</strong> {c.decision}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
