export type Principio = { titulo: string; texto: string };

export function Principios({ titulo, principios }: { titulo: string; principios: Principio[] }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <h2 className="titular titular-lg">{titulo}</h2>
      <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {principios.map((p) => (
          <div key={p.titulo}>
            <dt className="text-lg font-bold">{p.titulo}</dt>
            <dd className="cuerpo mt-2 text-gris">{p.texto}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
