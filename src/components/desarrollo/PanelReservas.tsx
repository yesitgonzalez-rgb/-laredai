import { Ventana } from "@/components/ui/Ventana";

const CITAS = [
  { hora: "8:00", servicio: "Revisión de equipo", estado: "Confirmada" },
  { hora: "9:30", servicio: "Visita técnica", estado: "Por confirmar" },
  { hora: "11:00", servicio: "Espacio libre", estado: "Disponible" },
  { hora: "14:00", servicio: "Entrega de equipo", estado: "Reprogramada" },
];

export function PanelReservas() {
  return (
    <Ventana
      oscuro
      titulo="Agenda del jueves"
      detalle="Taller norte"
      descripcion="Ejemplo de agenda con una cita confirmada, una por confirmar, un espacio libre y una cita reprogramada."
    >
      <ul className="px-5 py-2">
        {CITAS.map((c) => (
          <li
            key={c.hora}
            className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-3 border-b border-linea/60 py-4 last:border-0"
          >
            <span className="text-niebla">{c.hora}</span>
            <span className="leading-snug font-medium">{c.servicio}</span>
            <span
              className={`text-sm font-medium ${
                c.estado === "Por confirmar" ? "text-cian" : "text-niebla"
              }`}
            >
              {c.estado}
            </span>
          </li>
        ))}
      </ul>
    </Ventana>
  );
}
