const SERVICIOS = ["Preventivo", "Correctivo", "Repuestos"];

/* Página inventada, en computador y celular, para mostrar un orden claro. */
export function PaginaEjemplo() {
  return (
    <figure>
      <div
        role="img"
        aria-label="Ejemplo de página de una empresa de mantenimiento industrial en computador y celular: qué hace, un botón para pedir una visita y tres servicios."
        className="relative pr-8 pb-10"
      >
        <div aria-hidden="true" className="overflow-hidden rounded-lg bg-white text-tinta">
          <div className="flex items-center justify-between border-b border-borde px-5 py-3 text-xs">
            <span className="font-bold">Tu empresa</span>
            <span className="hidden gap-4 text-gris sm:flex">
              <span>Servicios</span>
              <span>Trabajos</span>
              <span>Contacto</span>
            </span>
          </div>
          <div className="bg-papel px-5 py-7">
            <p className="titular max-w-[15ch] text-2xl">Mantenimiento para plantas industriales</p>
            <p className="mt-2 text-sm text-gris">Revisiones programadas y atención de fallas.</p>
            <span className="mt-4 inline-block rounded bg-azul px-3 py-2 text-xs font-semibold text-white">
              Pedir una visita
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 px-5 pt-5 pb-14">
            {SERVICIOS.map((s) => (
              <div key={s} className="border-t-2 border-cian-oscuro pt-2 text-xs font-semibold">
                {s}
                <span className="mt-2 block h-1.5 rounded bg-borde" />
                <span className="mt-1.5 block h-1.5 w-2/3 rounded bg-borde" />
              </div>
            ))}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute right-0 bottom-0 w-32 overflow-hidden rounded-xl border-4 border-noche bg-white text-tinta"
        >
          <p className="border-b border-borde px-3 py-2 text-[0.625rem] font-bold">Tu empresa</p>
          <div className="bg-papel px-3 py-3">
            <p className="titular text-xs">Mantenimiento para plantas industriales</p>
            <span className="mt-2 block rounded bg-azul py-1.5 text-center text-[0.625rem] font-semibold text-white">
              Pedir una visita
            </span>
          </div>
          <div className="space-y-2 px-3 py-3 text-[0.625rem] font-semibold">
            {SERVICIOS.map((s) => (
              <p key={s} className="border-t border-borde pt-1.5">
                {s}
              </p>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-niebla">
        Ejemplo ilustrativo. No corresponde a un cliente.
      </figcaption>
    </figure>
  );
}
