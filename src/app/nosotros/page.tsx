import type { Metadata } from "next";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { Comparacion, type Opcion } from "@/components/secciones/Comparacion";
import { Pasos } from "@/components/secciones/Pasos";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Principios } from "@/components/secciones/Principios";
import { Seccion } from "@/components/secciones/Seccion";
import { Boton } from "@/components/ui/Boton";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { EnlaceFlecha } from "@/components/ui/EnlaceFlecha";
import { Pendiente } from "@/components/ui/Pendiente";
import { metadatos } from "@/lib/metadatos";

export const metadata: Metadata = metadatos({
  titulo: "Nosotros: agencia de tecnología en Bogotá",
  descripcion:
    "RED AI es una agencia integral de tecnología y soluciones digitales en Bogotá. Conoce cómo trabaja y cuándo participa un aliado.",
  ruta: "/nosotros",
});

const PROBLEMAS = [
  ["Vender", "Ordenar los interesados, las cotizaciones y los pedidos."],
  ["Comunicar", "Explicar bien lo que la empresa hace, en su sitio y en sus campañas."],
  ["Atender", "Responder lo repetido y pasar a una persona lo que requiere criterio."],
  ["Operar", "Reunir la información dispersa y evitar que se copie a mano."],
];

const TRABAJO = [
  {
    titulo: "Escuchar",
    texto: "Preguntamos qué ocurre hoy, a quién afecta y qué debería cambiar. La orientación inicial es gratuita.",
  },
  {
    titulo: "Proponer",
    texto: "Explicamos qué conviene construir, qué se puede integrar y qué no hace falta comprar.",
  },
  {
    titulo: "Construir por partes",
    texto: "Mostramos avances que se pueden revisar y corregir antes de seguir.",
  },
  {
    titulo: "Entregar y explicar",
    texto: "Probamos la solución contigo y dejamos claro cómo se usa y quién la administra.",
  },
];

const EJECUCION: Opcion[] = [
  {
    titulo: "Siempre a cargo de RED AI",
    texto: "Lideramos el proyecto de principio a fin.",
    puntos: [
      "Entender la necesidad y definir el alcance",
      "Coordinar el trabajo y revisar la calidad",
      "Mantener la comunicación contigo",
    ],
  },
  {
    titulo: "Cuando participa un aliado",
    texto: "Algunas tareas piden un especialista externo.",
    puntos: [
      "La cotización dice qué parte realiza",
      "RED AI coordina su trabajo y revisa el resultado",
      "Tu contacto sigue siendo el mismo",
    ],
  },
];

const COMPROMISOS = [
  {
    titulo: "Decir en qué estado está",
    texto: "Diferenciamos lo disponible, lo que se puede implementar y lo que sigue en desarrollo.",
  },
  {
    titulo: "Separar los costos",
    texto: "Nuestros honorarios van aparte de hosting, licencias, plataformas y pauta.",
  },
  {
    titulo: "No prometer resultados ajenos",
    texto: "Una venta también depende del producto, el precio y la atención. Lo decimos antes de empezar.",
  },
  {
    titulo: "Dejar a una persona al mando",
    texto: "La IA y las automatizaciones ayudan. Las decisiones importantes las toma alguien de tu empresa.",
  },
];

export default function Nosotros() {
  return (
    <>
      <PortadaInterior
        titulo="Tecnología con alguien que responde por ella"
        texto="RED AI es una agencia integral de tecnología y soluciones digitales. Diseñamos, desarrollamos e integramos lo que una empresa necesita para vender, comunicar, operar y crecer."
        acciones={
          <>
            <BotonOrientacion />
            <Boton href="/proyectos" variante="contorno">
              Ver proyectos
            </Boton>
          </>
        }
      />

      <Seccion className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 className="titular titular-lg">Qué ayudamos a resolver</h2>
          <p className="cuerpo mt-5 text-gris">
            Muchas empresas ya tienen herramientas. Lo que falta es que trabajen juntas y que el
            equipo las use.
          </p>
          <div className="mt-5">
            <EnlaceFlecha href="/soluciones">Ver soluciones empresariales</EnlaceFlecha>
          </div>
        </div>
        <dl className="border-t border-borde">
          {PROBLEMAS.map(([nombre, texto]) => (
            <div
              key={nombre}
              className="grid gap-x-8 gap-y-1 border-b border-borde py-5 sm:grid-cols-[10rem_1fr]"
            >
              <dt className="text-xl font-bold">{nombre}</dt>
              <dd className="cuerpo text-gris">{texto}</dd>
            </div>
          ))}
        </dl>
      </Seccion>

      <Seccion fondo="papel">
        <h2 className="titular titular-lg mb-12 max-w-2xl">Cómo trabajamos</h2>
        <Pasos pasos={TRABAJO} />
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg mb-12 max-w-3xl">Quién hace cada parte</h2>
        <Comparacion opciones={EJECUCION} />
      </Seccion>

      <Seccion fondo="noche" className="grid gap-8 lg:grid-cols-2 lg:gap-20">
        <h2 className="titular titular-lg">Un proyecto sigue cambiando después de la entrega</h2>
        <div>
          <p className="cuerpo text-niebla">
            La empresa crece, cambian sus procesos y las plataformas se actualizan. Por eso pensamos
            cada solución para que pueda ampliarse.
          </p>
          <p className="cuerpo mt-4 text-niebla">
            El soporte y el mantenimiento se acuerdan por contrato. Cada ampliación se cotiza aparte,
            cuando de verdad se necesita.
          </p>
          <div className="mt-5">
            <EnlaceFlecha href="/soporte" oscuro>
              Ver soporte y evolución
            </EnlaceFlecha>
          </div>
        </div>
      </Seccion>

      <Seccion>
        <Principios titulo="A qué nos comprometemos" principios={COMPROMISOS} />
      </Seccion>

      <Seccion fondo="papel" className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="titular titular-lg">Quién dirige RED AI</h2>
        <ul className="cuerpo space-y-4">
          <li>
            <Pendiente>nombre y cargo que se van a publicar</Pendiente>
          </li>
          <li>
            <Pendiente>trayectoria y formación, con datos confirmados</Pendiente>
          </li>
          <li>
            <Pendiente>autorización para usar la fotografía</Pendiente>
          </li>
        </ul>
      </Seccion>

      <CierreOrientacion
        titulo="Hablemos de lo que tu empresa necesita"
        texto="No hace falta llegar con una solución definida. Basta con contarnos qué está costando trabajo."
      />
    </>
  );
}
