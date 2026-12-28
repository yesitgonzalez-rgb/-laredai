import { ArrowDown, ArrowRight } from "lucide-react";
import { Ventana } from "@/components/ui/Ventana";

const EMBUDO = [
  { etapa: "Nuevos", casos: [["Dotación para 40 personas", "Llamar hoy"], ["Uniformes escolares", "Pedir datos"]] },
  { etapa: "Cotizados", casos: [["Calzado industrial", "Recordar el jueves"]] },
  { etapa: "Por cerrar", casos: [["Pedido trimestral", "Confirmar entrega"]] },
];

export function PanelVentas() {
  return (
    <Ventana
      titulo="Oportunidades"
      detalle="Equipo de ventas"
      descripcion="Ejemplo de registro de ventas con oportunidades nuevas, cotizadas y por cerrar, cada una con su próxima acción."
    >
      <div className="grid sm:grid-cols-3">
        {EMBUDO.map((c) => (
          <div
            key={c.etapa}
            className="border-b border-linea px-5 py-5 last:border-0 sm:min-h-64 sm:border-r sm:border-b-0"
          >
            <p className="text-sm font-semibold text-niebla">{c.etapa}</p>
            {c.casos.map(([caso, accion]) => (
              <div key={caso} className="mt-4 border-l-2 border-linea pl-3">
                <p className="leading-snug font-medium">{caso}</p>
                <p className="mt-1 text-sm text-cian">{accion}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Ventana>
  );
}

const BURBUJA = "max-w-[85%] rounded-xl px-4 py-3 leading-snug";

export function PanelAtencion() {
  return (
    <Ventana
      titulo="Conversación"
      detalle="Pasó a una persona"
      descripcion="Ejemplo de conversación: el asistente responde un horario, el cliente presenta un reclamo y el caso pasa a una persona con el resumen."
    >
      <div className="flex flex-col gap-3 px-5 py-6">
        <p className={`${BURBUJA} bg-panel`}>¿Atienden los sábados?</p>
        <p className={`${BURBUJA} self-end bg-niebla text-noche`}>
          Sí, de 8:00 a 13:00. Soy un asistente automático. ¿Necesitas algo más?
        </p>
        <p className={`${BURBUJA} bg-panel`}>Mi pedido llegó incompleto.</p>
        <p className={`${BURBUJA} self-end bg-niebla text-noche`}>
          Lamento lo ocurrido. Te paso con una persona del equipo.
        </p>
      </div>
      <div className="border-t border-linea bg-panel px-5 py-4">
        <p className="font-medium text-cian">Asignado a servicio al cliente</p>
        <p className="mt-1 text-sm text-niebla">
          Resumen: pedido incompleto. Falta confirmar número de pedido y producto.
        </p>
      </div>
    </Ventana>
  );
}

const APROBACION = [
  { paso: "Solicitud de compra", quien: "Bodega", estado: "Enviada", listo: true },
  { paso: "Revisión de presupuesto", quien: "Administración", estado: "Aprobada", listo: true },
  { paso: "Autorización final", quien: "Gerencia", estado: "Pendiente", listo: false },
  { paso: "Orden al proveedor", quien: "Compras", estado: "En espera", listo: false },
];

export function PanelOperaciones() {
  return (
    <Ventana
      titulo="Compra de insumos"
      detalle="Paso 3 de 4"
      descripcion="Ejemplo de una compra interna: solicitud enviada, presupuesto aprobado, autorización de gerencia pendiente y orden en espera."
    >
      <ol className="px-5 py-3">
        {APROBACION.map((a) => {
          const actual = a.estado === "Pendiente";
          return (
            <li
              key={a.paso}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-linea/60 py-4 last:border-0"
            >
              <span
                className={`size-3.5 rounded-full border-2 ${
                  a.listo ? "border-niebla bg-niebla" : actual ? "border-cian" : "border-linea"
                }`}
              />
              <span>
                <span className="block leading-snug font-medium">{a.paso}</span>
                <span className="block text-sm text-niebla">{a.quien}</span>
              </span>
              <span className={`text-sm font-medium ${actual ? "text-cian" : "text-niebla"}`}>
                {a.estado}
              </span>
            </li>
          );
        })}
      </ol>
    </Ventana>
  );
}

const RUTAS = [
  ["Formulario web", "Datos del prospecto", "CRM"],
  ["Tienda en línea", "Pedido confirmado", "Inventario"],
  ["CRM", "Venta cerrada", "Facturación"],
  ["Facturación", "Pagos del día", "Reporte"],
];

export function PanelIntegracion() {
  return (
    <Ventana
      titulo="Recorrido de los datos"
      detalle="4 conexiones"
      descripcion="Ejemplo de conexiones: el formulario web envía prospectos al CRM, la tienda envía pedidos al inventario, el CRM envía ventas a facturación y facturación alimenta el reporte."
    >
      <div className="px-5 py-2">
        {RUTAS.map(([origen, dato, destino]) => (
          <div
            key={dato}
            className="grid gap-1 border-b border-linea/60 py-4 last:border-0 sm:grid-cols-[1fr_1.4fr_1fr] sm:items-center sm:gap-4"
          >
            <span className="font-medium">{origen}</span>
            <span className="flex items-center gap-2 text-sm text-cian">
              <ArrowDown size={16} className="sm:hidden" />
              {dato}
              <ArrowRight size={16} className="ml-auto hidden shrink-0 sm:block" />
            </span>
            <span className="font-medium">{destino}</span>
          </div>
        ))}
      </div>
    </Ventana>
  );
}

const PIEZAS = [
  { pieza: "Video del producto", quien: "Aliado audiovisual", estado: "En grabación" },
  { pieza: "Página de la campaña", quien: "RED AI", estado: "Por aprobar" },
  { pieza: "Anuncio en Instagram", quien: "RED AI", estado: "Programado" },
  { pieza: "Correo a clientes", quien: "Tu empresa", estado: "Borrador" },
];

export function PanelContenido() {
  return (
    <Ventana
      titulo="Lanzamiento de línea"
      detalle="Plan de contenido"
      descripcion="Ejemplo de plan de contenido con cuatro piezas, su responsable, que puede ser RED AI, un aliado o la empresa, y su estado."
    >
      <ul className="px-5 py-2">
        {PIEZAS.map((p) => (
          <li
            key={p.pieza}
            className="flex items-center justify-between gap-4 border-b border-linea/60 py-4 last:border-0"
          >
            <span>
              <span className="block leading-snug font-medium">{p.pieza}</span>
              <span className="block text-sm text-niebla">{p.quien}</span>
            </span>
            <span
              className={`text-sm font-medium ${
                p.estado === "Por aprobar" ? "text-cian" : "text-niebla"
              }`}
            >
              {p.estado}
            </span>
          </li>
        ))}
      </ul>
    </Ventana>
  );
}
