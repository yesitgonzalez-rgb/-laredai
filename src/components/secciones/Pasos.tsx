export type Paso = { titulo: string; texto: string };

export function Pasos({ pasos }: { pasos: Paso[] }) {
  return (
    <ol className="border-t border-borde">
      {pasos.map((p, i) => (
        <li
          key={p.titulo}
          className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1 border-b border-borde py-6 md:grid-cols-[4rem_1fr_1.5fr] md:items-baseline"
        >
          <span aria-hidden="true" className="titular text-2xl text-cian-oscuro">
            {i + 1}
          </span>
          <h3 className="text-xl font-bold">{p.titulo}</h3>
          <p className="cuerpo col-start-2 text-gris md:col-start-3">{p.texto}</p>
        </li>
      ))}
    </ol>
  );
}
