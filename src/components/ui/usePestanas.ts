"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";

/* Pestañas accesibles: flechas, Inicio y Fin cambian de pestaña y mueven el foco. */
export function usePestanas(ids: readonly string[]) {
  const [elegido, setElegido] = useState(0);
  const ultimo = ids.length - 1;

  const alTeclear = (e: KeyboardEvent) => {
    const anterior = elegido === 0 ? ultimo : elegido - 1;
    const siguiente = elegido === ultimo ? 0 : elegido + 1;
    const destino = {
      ArrowDown: siguiente,
      ArrowRight: siguiente,
      ArrowUp: anterior,
      ArrowLeft: anterior,
      Home: 0,
      End: ultimo,
    }[e.key];
    if (destino === undefined) return;
    e.preventDefault();
    setElegido(destino);
    document.getElementById(`pestana-${ids[destino]}`)?.focus();
  };

  return {
    elegido,
    lista: { role: "tablist", onKeyDown: alTeclear } as const,
    pestana: (i: number) =>
      ({
        type: "button",
        role: "tab",
        id: `pestana-${ids[i]}`,
        "aria-selected": elegido === i,
        "aria-controls": `panel-${ids[i]}`,
        tabIndex: elegido === i ? 0 : -1,
        onClick: () => setElegido(i),
      }) as const,
    panel: (i: number) =>
      ({
        role: "tabpanel",
        id: `panel-${ids[i]}`,
        "aria-labelledby": `pestana-${ids[i]}`,
        hidden: elegido !== i,
        tabIndex: 0,
      }) as const,
  };
}
