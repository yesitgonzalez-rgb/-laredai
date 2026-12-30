import { Bell, House, MapPin, Package, UserRound } from "lucide-react";

const PASOS = [
  { texto: "Pedido confirmado", hora: "8:15", hecho: true },
  { texto: "Preparado en bodega", hora: "9:20", hecho: true },
  { texto: "En camino", hora: "10:05", hecho: true },
  { texto: "Entregado", hora: "Pendiente", hecho: false },
];

const SECCIONES = [
  { texto: "Inicio", Icono: House },
  { texto: "Pedidos", Icono: Package },
  { texto: "Cuenta", Icono: UserRound },
];

/* Pantalla inventada para explicar qué es una app móvil. No corresponde a un
   producto ni a un trabajo de RED AI, y el pie lo dice siempre. */
export function TelefonoEjemplo() {
  return (
    <figure className="mx-auto w-full max-w-72">
      <div
        role="img"
        aria-label="Dibujo de una app móvil inventada: un aviso informa que el pedido va en camino y una lista muestra los pasos de la entrega."
        className="rounded-[2.25rem] border border-linea bg-azul p-2.5"
      >
        <div
          aria-hidden="true"
          className="overflow-hidden rounded-[1.7rem] bg-papel text-sm leading-snug text-tinta"
        >
          <div className="mx-auto mt-3 h-1.5 w-16 rounded-full bg-borde" />

          <div className="m-3 flex items-center gap-3 rounded-xl bg-azul px-3.5 py-3 text-white">
            <Bell size={18} className="shrink-0 text-cian" />
            <p>
              <span className="font-semibold">Tu pedido va en camino</span>
              <span className="block text-niebla">Llega esta mañana</span>
            </p>
          </div>

          <div className="px-5 pt-2 pb-5">
            <p className="text-lg font-bold">Pedido de ejemplo</p>
            <ol className="mt-4">
              {PASOS.map((p, i) => (
                <li key={p.texto} className="relative flex items-baseline gap-3 pb-4 last:pb-0">
                  {i < PASOS.length - 1 && (
                    <span className="absolute top-3 left-[5px] h-full w-0.5 bg-borde" />
                  )}
                  <span
                    className={`relative size-3 shrink-0 rounded-full border-2 border-cian-oscuro ${
                      p.hecho ? "bg-cian-oscuro" : "bg-papel"
                    }`}
                  />
                  <span className={p.hecho ? "font-semibold" : "text-gris"}>{p.texto}</span>
                  <span className="ml-auto text-gris">{p.hora}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-cian py-2.5 font-semibold text-noche">
              <MapPin size={16} />
              Ver ubicación
            </p>
          </div>

          <div className="grid grid-cols-3 border-t border-borde bg-white py-3">
            {SECCIONES.map(({ texto, Icono }) => (
              <span
                key={texto}
                className={`flex flex-col items-center gap-1 text-xs ${
                  texto === "Pedidos" ? "font-semibold text-cian-oscuro" : "text-gris"
                }`}
              >
                <Icono size={18} />
                {texto}
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-niebla">
        Ejemplo ilustrativo. No es una app real ni un trabajo entregado.
      </figcaption>
    </figure>
  );
}
