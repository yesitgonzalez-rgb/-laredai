const FORMATOS = [
  { nombre: "Vertical", medida: "9:16", ancho: 9, alto: 16, uso: "Reels, TikTok, historias y Shorts" },
  { nombre: "Retrato", medida: "4:5", ancho: 12.8, alto: 16, uso: "Publicaciones y anuncios en redes" },
  { nombre: "Cuadrado", medida: "1:1", ancho: 12.8, alto: 12.8, uso: "Catálogos y fichas de producto" },
  { nombre: "Horizontal", medida: "16:9", ancho: 20, alto: 11.25, uso: "Sitio web, YouTube y presentaciones" },
];

/* Los cuatro encuadres dibujados a escala, con el sujeto siempre a la vista. */
export function Formatos() {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
      {FORMATOS.map((f) => (
        <li key={f.nombre} className="flex flex-col">
          <div aria-hidden="true" className="flex h-36 items-end sm:h-52">
            <svg
              viewBox={`${-f.ancho / 2} ${-f.alto / 2} ${f.ancho} ${f.alto}`}
              style={{ height: `${(f.alto / 16) * 100}%` }}
              className="max-w-full rounded-md bg-panel"
            >
              <path d={`M${-f.ancho / 2} 4.2H${f.ancho / 2}V${f.alto / 2}H${-f.ancho / 2}z`} fill="#24427a" />
              <rect x="-2.6" y="-2.4" width="5.2" height="6.6" rx=".5" fill="var(--color-cian)" />
              <rect x="-1.5" y="0" width="3" height="1.6" rx=".2" fill="#070f1f" />
            </svg>
          </div>
          <h3 className="mt-5 text-xl font-bold">
            {f.nombre} <span className="font-medium text-cian">{f.medida}</span>
          </h3>
          <p className="mt-1.5 text-niebla">{f.uso}</p>
        </li>
      ))}
    </ul>
  );
}
