import { Ventana } from "@/components/ui/Ventana";

const SOLICITUDES = [
  { asunto: "El formulario no envía", tipo: "Soporte", estado: "En revisión" },
  { asunto: "Actualizar componentes", tipo: "Mantenimiento", estado: "Programado" },
  { asunto: "Agregar pagos en línea", tipo: "Evolución", estado: "Por cotizar" },
];

export function PanelSolicitudes() {
  return (
    <Ventana
      oscuro
      titulo="Solicitudes"
      detalle="Sitio web"
      descripcion="Ejemplo de tres solicitudes: una falla de formulario en revisión, una actualización programada y una función nueva por cotizar."
    >
      <ul className="px-5 py-2">
        {SOLICITUDES.map((s) => (
          <li
            key={s.asunto}
            className="flex items-center justify-between gap-4 border-b border-linea/60 py-4 last:border-0"
          >
            <span>
              <span className="block leading-snug font-medium">{s.asunto}</span>
              <span className="block text-sm text-niebla">{s.tipo}</span>
            </span>
            <span
              className={`shrink-0 text-sm font-medium ${
                s.estado === "Por cotizar" ? "text-cian" : "text-niebla"
              }`}
            >
              {s.estado}
            </span>
          </li>
        ))}
      </ul>
    </Ventana>
  );
}
