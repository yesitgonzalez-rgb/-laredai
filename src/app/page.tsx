import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AGENTES } from "@/content/agentes";
import { ESTADOS_SERVICIOS } from "@/content/estados";
import { SERVICIOS } from "@/content/servicios";
import { metadatos } from "@/lib/metadatos";
import { SITE } from "@/lib/site";
import { PanelOperacion } from "@/components/home/PanelOperacion";
import { RecorridoSolicitud } from "@/components/home/RecorridoSolicitud";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { ModeloTrabajo } from "@/components/secciones/ModeloTrabajo";
import { PresentacionSoluciones } from "@/components/secciones/PresentacionSoluciones";
import { Seccion } from "@/components/secciones/Seccion";
import { Boton } from "@/components/ui/Boton";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { EnlaceFlecha } from "@/components/ui/EnlaceFlecha";
import { EtiquetaEstado } from "@/components/ui/EtiquetaEstado";

export const metadata: Metadata = metadatos({
  titulo: "RED AI | Tecnología, creatividad e inteligencia para empresas",
  descripcion: SITE.descripcion,
  ruta: "/",
});

const OBJETIVOS = [
  {
    nombre: "Vender",
    problema: "Los prospectos se pierden entre chats, llamadas y hojas de cálculo.",
    sistema: "CRM, cotizadores, catálogos y tiendas en línea",
  },
  {
    nombre: "Comunicar",
    problema: "La empresa hace un buen trabajo, pero sus canales digitales no lo muestran.",
    sistema: "Sitios web, campañas, video y piezas gráficas",
  },
  {
    nombre: "Atender",
    problema: "Las mismas preguntas ocupan al equipo y algunas quedan sin respuesta.",
    sistema: "Agentes, bandejas compartidas y portales de clientes",
  },
  {
    nombre: "Organizar",
    problema: "La información está repartida y nadie sabe cuál es la versión correcta.",
    sistema: "Sistemas internos, paneles y bases de datos",
  },
  {
    nombre: "Automatizar",
    problema: "Se copian datos a mano de una herramienta a otra.",
    sistema: "Integraciones, flujos de trabajo y reportes",
  },
];

const FUNCIONES_TIENDA = [
  "Catálogo organizado por líneas y categorías",
  "Buscador de productos",
  "Asistente guiado que orienta con preguntas, sin usar IA",
  "Carrito que envía el pedido por WhatsApp",
];

export default function Inicio() {
  return (
    <>
      <section className="sobre-oscuro bg-noche text-white">
        <div className="contenedor grid items-center gap-x-12 gap-y-12 pt-14 pb-20 lg:grid-cols-[1fr_1.15fr] lg:pt-16 lg:pb-24">
          <div>
            <h1 className="titular titular-xl">
              {SITE.lema}
            </h1>
            <p className="cuerpo mt-6 max-w-lg text-niebla lg:text-lg">
              {SITE.descripcion}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <BotonOrientacion />
              <Boton href="/proyectos" variante="contorno">
                Ver proyectos
              </Boton>
            </div>
          </div>
          <RecorridoSolicitud />
        </div>
      </section>

      <Seccion>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">
            Empezamos por el problema de la empresa, no por la herramienta
          </h2>
          <p className="cuerpo text-gris">
            La tecnología se elige después de entender qué se quiere mejorar y cómo trabaja el
            equipo hoy.
          </p>
        </div>

        <div className="mt-12 lg:mt-16">
          <PresentacionSoluciones soluciones={OBJETIVOS} />
        </div>

        <div className="mt-8 flex flex-wrap gap-x-10">
          <EnlaceFlecha href="/soluciones">Ver soluciones empresariales</EnlaceFlecha>
        </div>
      </Seccion>

      <Seccion id="servicios" fondo="papel">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div id="nosotros">
            <h2 className="titular titular-lg">Un solo responsable para todo el proyecto</h2>
            <p className="cuerpo mt-5 text-gris">
              RED AI lidera el proyecto y responde por la coordinación, la calidad y la comunicación
              contigo.
            </p>
            <p className="cuerpo mt-4 text-gris">
              Combinamos ejecución propia con especialistas aliados. Cuando un aliado realiza una
              parte, te lo decimos en la cotización.
            </p>
          </div>
          <PanelOperacion />
        </div>

        <div className="mt-20 grid gap-x-12 gap-y-12 lg:grid-cols-3">
          {SERVICIOS.map((g) => (
            <div key={g.grupo}>
              <h3 className="titular border-b-2 border-azul pb-4 text-2xl">{g.grupo}</h3>
              <ul>
                {g.servicios.map((x) => (
                  <li key={x.href} className="border-b border-borde py-5">
                    <h4 className="text-lg font-bold">
                      <Link
                        href={x.href}
                        className="inline-flex min-h-8 items-center underline-offset-4 hover:text-cian-oscuro hover:underline"
                      >
                        {x.nombre}
                      </Link>
                    </h4>
                    <p className="mt-0.5 mb-2 text-gris">
                      {x.destacado && (
                        <strong className="font-semibold text-azul">{x.destacado} </strong>
                      )}
                      {x.resumen}
                    </p>
                    <EtiquetaEstado estado={x.estado} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <dl className="mt-10 flex flex-col gap-x-10 gap-y-3 text-sm lg:flex-row lg:flex-wrap">
          {ESTADOS_SERVICIOS.map((e) => (
            <div key={e.estado} className="flex flex-wrap items-baseline gap-x-2">
              <dt>
                <EtiquetaEstado estado={e.estado} />
              </dt>
              <dd className="text-gris">{e.significado}</dd>
            </div>
          ))}
        </dl>
      </Seccion>

      <Seccion className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div>
          <h2 className="titular titular-lg">Agentes de IA, con su estado a la vista</h2>
          <p className="cuerpo mt-5 text-gris">
            Uno se puede ver en una demostración. Los demás siguen en desarrollo y no los ofrecemos
            como productos terminados.
          </p>
          <div className="mt-5">
            <EnlaceFlecha href="/inteligencia-artificial">Conocer cada agente</EnlaceFlecha>
          </div>
        </div>
        <ul className="border-t border-borde">
          {AGENTES.map((a) => (
            <li
              key={a.id}
              className="flex flex-col gap-1 border-b border-borde py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <div>
                <h3 className="text-lg font-bold">{a.nombre}</h3>
                <p className="mt-1 text-gris">{a.resumen}</p>
              </div>
              <div className="sm:shrink-0">
                <EtiquetaEstado estado={a.estado} etiqueta={a.etiqueta} />
              </div>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion
        id="resultados"
        fondo="noche"
        className="grid items-center gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16"
      >
        <div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-niebla">
            Proyecto propio de comercio digital
            <EtiquetaEstado estado="Publicado" oscuro />
          </p>
          <h2 className="titular titular-lg mt-4">Tu Tienda de la Salud</h2>
          <p className="cuerpo mt-5 text-niebla">
            Diseñamos y desarrollamos una tienda en línea que ayuda a encontrar el producto y
            deja la confirmación de cada pedido en manos de una persona.
          </p>
          <ul className="cuerpo mt-5 list-disc space-y-1.5 pl-5 marker:text-cian">
            {FUNCIONES_TIENDA.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:items-center">
            <Boton href="https://www.tutiendadelasalud.com.co" variante="contorno">
              Visitar la tienda
            </Boton>
            <EnlaceFlecha href="/proyectos/tu-tienda-de-la-salud" oscuro>
              Ver la ficha del proyecto
            </EnlaceFlecha>
          </div>
        </div>
        <Image
          src="/images/proyectos/tu-tienda-asistente.webp"
          alt="Sitio de Tu Tienda de la Salud con el asistente guiado abierto, que pregunta qué necesita el cliente"
          width={1420}
          height={1000}
          sizes="(max-width: 1024px) 100vw, 56vw"
          className="h-auto w-full rounded-lg"
        />
      </Seccion>

      {/* Accesos del sitio anterior que todavía pueden estar enlazados. */}
      <div id="como-funciona">
        <div id="precios">
          <ModeloTrabajo />
        </div>
      </div>

      <div id="faq">
        <CierreOrientacion
          titulo="Cuéntanos qué proceso quieres mejorar"
          texto="Revisamos tu caso y te decimos qué conviene construir, qué se puede integrar y qué no hace falta."
        />
      </div>
    </>
  );
}
