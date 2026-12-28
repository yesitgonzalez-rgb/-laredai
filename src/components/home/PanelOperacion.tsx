import { Ventana } from "@/components/ui/Ventana";

const COLUMNAS = ["Solicitud", "Canal", "Responsable", "Estado"];

const FILAS = [
  ["Cotización de dotación", "WhatsApp", "Ventas", "Por aprobar"],
  ["Cambio de fecha de entrega", "Correo", "Operación", "En curso"],
  ["Consulta de garantía", "Sitio web", "Agente", "Resuelta"],
  ["Pedido recurrente", "WhatsApp", "Agente", "Resuelta"],
  ["Error de acceso", "Sitio web", "Soporte", "En curso"],
];

const COLOR_ESTADO: Record<string, string> = {
  "Por aprobar": "text-cian",
  "En curso": "text-white",
  Resuelta: "text-niebla",
};

export function PanelOperacion() {
  return (
    <Ventana
      titulo="Solicitudes de hoy"
      detalle="Todos los canales"
      descripcion="Ejemplo de panel que reúne solicitudes de WhatsApp, correo y sitio web, con responsable y estado."
      pie="Ejemplo ilustrativo. Cada panel se diseña según el proceso de la empresa."
    >
      <div className="hidden grid-cols-[1.9fr_1fr_1.1fr_1fr] gap-4 border-b border-linea px-5 py-3 text-sm text-niebla sm:grid">
        {COLUMNAS.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>

      {FILAS.map(([solicitud, canal, responsable, estado]) => (
        <div
          key={solicitud}
          className={`grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-linea/60 px-5 py-3.5 text-[0.9375rem] last:border-0 sm:grid-cols-[1.9fr_1fr_1.1fr_1fr] ${
            estado === "Por aprobar" ? "bg-panel" : ""
          }`}
        >
          <span className="font-medium">{solicitud}</span>
          <span className="hidden text-niebla sm:inline">{canal}</span>
          <span className="order-last text-sm text-niebla sm:order-none sm:text-[0.9375rem]">
            {responsable}
          </span>
          <span className={`font-medium ${COLOR_ESTADO[estado]}`}>{estado}</span>
        </div>
      ))}
    </Ventana>
  );
}
