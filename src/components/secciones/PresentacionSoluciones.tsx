export type Solucion = {
  nombre: string;
  problema: string;
  /** Una frase o la lista de lo que incluye. */
  sistema: string | string[];
};

/* Cada solución en una fila: qué se busca, qué pasa hoy y qué se construye. */
export function PresentacionSoluciones({ soluciones }: { soluciones: Solucion[] }) {
  return (
    <dl className="border-t border-borde">
      {soluciones.map((s) => (
        <div
          key={s.nombre}
          className="grid gap-x-10 gap-y-2 border-b border-borde py-7 md:grid-cols-[0.8fr_1.3fr_1.2fr] md:items-baseline lg:py-9"
        >
          <dt
            className={`titular ${s.nombre.length > 14 ? "text-2xl lg:text-[1.75rem]" : "text-3xl lg:text-4xl"}`}
          >
            {s.nombre}
          </dt>
          <dd className="cuerpo text-gris">{s.problema}</dd>
          <dd className="cuerpo font-semibold">
            {typeof s.sistema === "string" ? (
              s.sistema
            ) : (
              <ul className="space-y-1">
                {s.sistema.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
