import { CostosSeparados } from "./CostosSeparados";
import { Seccion } from "./Seccion";

const ETAPAS = [
  {
    nombre: "Orientación",
    texto: "Una primera conversación para entender qué necesitas y si podemos ayudarte.",
    cobro: "Gratuita",
  },
  {
    nombre: "Diagnóstico detallado",
    texto: "Revisamos a fondo los procesos, los datos y los sistemas de la empresa.",
    cobro: "Se cotiza según el alcance",
  },
  {
    nombre: "Implementación",
    texto: "Diseñamos, construimos, probamos y ponemos en marcha la solución.",
    cobro: "Cotización personalizada",
  },
  {
    nombre: "Servicios recurrentes",
    texto: "Soporte, mantenimiento, gestión de campañas o producción periódica de contenido.",
    cobro: "Según contrato",
  },
  {
    nombre: "Evolución",
    texto: "Módulos nuevos, mejoras y ampliaciones cuando la empresa los necesita.",
    cobro: "Cada ampliación se cotiza aparte",
  },
];

/* Modelo comercial completo: etapas de la relación y qué se paga en cada una. */
export function ModeloTrabajo() {
  return (
    <Seccion>
      <h2 className="titular titular-lg max-w-3xl">De la primera conversación a la evolución</h2>
      <ol className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-5 lg:gap-0">
        {ETAPAS.map((e, i) => (
          <li key={e.nombre} className="relative border-t-2 border-azul pt-7 lg:pr-7">
            <span
              aria-hidden="true"
              className="absolute -top-[9px] left-0 size-4 rounded-full border-[3px] border-azul bg-white"
            />
            <h3 className="text-xl font-bold">
              <span className="sr-only">Etapa {i + 1}: </span>
              {e.nombre}
            </h3>
            <p className="cuerpo mt-3 text-gris">{e.texto}</p>
            <p className="mt-4 font-semibold">{e.cobro}</p>
          </li>
        ))}
      </ol>
      <div className="mt-16">
        <CostosSeparados />
      </div>
    </Seccion>
  );
}
