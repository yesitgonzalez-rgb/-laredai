import { Ventana } from "@/components/ui/Ventana";

const FICHA = [
  ["Objetivo", "Recibir solicitudes de cotización"],
  ["Público", "Talleres y pequeñas fábricas"],
  ["Mensaje", "Repuestos con asesoría técnica"],
  ["Acción", "Escribir por WhatsApp"],
  ["Presupuesto", "Lo aprueba la empresa"],
];

export function PanelCampana() {
  return (
    <Ventana
      oscuro
      titulo="Ficha de campaña"
      detalle="Por aprobar"
      descripcion="Ejemplo de ficha de campaña con objetivo, público, mensaje, acción esperada y presupuesto, que aprueba la empresa."
      pie="Ejemplo ilustrativo. No corresponde a un cliente."
    >
      <div className="px-5 py-2">
        {FICHA.map(([dato, valor]) => (
          <div
            key={dato}
            className="grid gap-x-4 gap-y-0.5 border-b border-linea/60 py-3.5 last:border-0 sm:grid-cols-[7rem_1fr]"
          >
            <span className="text-niebla">{dato}</span>
            <span className={`font-medium ${dato === "Presupuesto" ? "text-cian" : ""}`}>
              {valor}
            </span>
          </div>
        ))}
      </div>
    </Ventana>
  );
}
