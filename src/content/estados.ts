/* Estados aprobados. Cada grupo es independiente: no se mezclan entre sí. */
export type EstadoServicio = "Disponible" | "Implementable" | "En desarrollo";
export type EstadoAgente = "Demostración funcional" | "En desarrollo";
export type EstadoProyecto = "Publicado" | "Demostración" | "En desarrollo";

export type Estado = EstadoServicio | EstadoAgente | EstadoProyecto;

export const ESTADOS_SERVICIOS: { estado: EstadoServicio; significado: string }[] = [
  { estado: "Disponible", significado: "Existe y se puede demostrar." },
  { estado: "Implementable", significado: "Se puede desarrollar, según evaluación y alcance." },
  { estado: "En desarrollo", significado: "Todavía no está validado como solución terminada." },
];

export const ESTADOS_AGENTES: { estado: EstadoAgente; significado: string }[] = [
  {
    estado: "Demostración funcional",
    significado: "Responde en un canal real. Falta integrarla con los sistemas de cada empresa.",
  },
  {
    estado: "En desarrollo",
    significado: "Está definido, pero todavía no es una solución terminada ni validada.",
  },
];
