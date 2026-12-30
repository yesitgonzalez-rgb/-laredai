import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { SectorSalud } from "@/components/soluciones/SectorSalud";
import { ModeloTrabajo } from "@/components/secciones/ModeloTrabajo";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Seccion } from "@/components/secciones/Seccion";
import {
  PanelAtencion,
  PanelContenido,
  PanelIntegracion,
  PanelOperaciones,
  PanelVentas,
} from "@/components/soluciones/Paneles";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { EnlaceFlecha } from "@/components/ui/EnlaceFlecha";
import { EtiquetaEstado } from "@/components/ui/EtiquetaEstado";
import type { EstadoServicio } from "@/content/estados";
import { metadatos } from "@/lib/metadatos";

export const metadata: Metadata = metadatos({
  titulo: "Soluciones digitales para empresas",
  descripcion:
    "Soluciones digitales para vender, comunicar, atender, operar e integrar herramientas, con una sección para el sector salud.",
  ruta: "/soluciones",
});

type Bloque = {
  id: string;
  nombre: string;
  estado: EstadoServicio;
  titulo: string;
  problema: string;
  construimos: string[];
  requiere: string;
  enlace: { texto: string; href: string };
  imagen: ReactNode;
  fondo: "blanco" | "papel" | "noche";
};

const BLOQUES: Bloque[] = [
  {
    id: "ventas",
    fondo: "blanco",
    nombre: "Ventas y captación de prospectos",
    estado: "Implementable",
    titulo: "Que ninguna oportunidad dependa de la memoria de alguien",
    problema:
      "Los prospectos llegan por varios canales y cada vendedor los anota a su manera. Nadie sabe cuántos hay ni en qué quedaron.",
    construimos: [
      "Registro único de prospectos y clientes",
      "Formularios que llegan directo al vendedor",
      "Cotizadores con las condiciones de la empresa",
      "Tareas de seguimiento con fecha y responsable",
    ],
    requiere: "Definir las etapas de venta y quién atiende cada una.",
    enlace: { texto: "Ver el asistente comercial, en desarrollo", href: "/inteligencia-artificial#agentes" },
    imagen: <PanelVentas />,
  },
  {
    id: "comunicacion",
    fondo: "papel",
    nombre: "Marketing y contenido",
    estado: "Implementable",
    titulo: "Que se note afuera lo que la empresa hace bien",
    problema:
      "Las publicaciones se improvisan, cada pieza se ve distinta y nadie sabe qué mensaje se está repitiendo.",
    construimos: [
      "Plan de comunicación con temas y fechas",
      "Campañas en Meta Ads y Google Ads",
      "Videos, fotografías y piezas gráficas",
      "Páginas que reciben a los interesados",
    ],
    requiere:
      "Acordar el objetivo y el presupuesto de publicidad, que se paga aparte a cada plataforma.",
    enlace: { texto: "Ver marketing digital", href: "/marketing-digital" },
    imagen: <PanelContenido />,
  },
  {
    id: "atencion",
    fondo: "blanco",
    nombre: "Atención al cliente",
    estado: "Implementable",
    titulo: "Responder lo repetido y pasar lo importante a una persona",
    problema:
      "El equipo contesta las mismas preguntas todos los días, mientras los reclamos esperan en la misma bandeja.",
    construimos: [
      "Bandeja compartida con responsable y estado",
      "Agentes que responden con información aprobada",
      "Portales donde el cliente consulta su caso",
      "Reglas claras para pasar a una persona",
    ],
    requiere: "Tener respuestas, horarios y políticas revisados y vigentes.",
    enlace: { texto: "Ver agentes de IA y su estado", href: "/inteligencia-artificial#agentes" },
    imagen: <PanelAtencion />,
  },
  {
    id: "operaciones",
    fondo: "papel",
    nombre: "Operaciones internas",
    estado: "Implementable",
    titulo: "Procesos que se pueden seguir sin preguntar por ellos",
    problema:
      "Las aprobaciones se piden por chat, los formatos se repiten y para saber cómo va algo hay que llamar a alguien.",
    construimos: [
      "Solicitudes y aprobaciones con historial",
      "Control de inventario, órdenes o servicios",
      "Permisos según el cargo",
      "Paneles y reportes con datos del día",
    ],
    requiere: "Una persona que conozca el proceso y pueda decidir cambios.",
    enlace: { texto: "Ver apps y sistemas", href: "/aplicaciones" },
    imagen: <PanelOperaciones />,
  },
  {
    id: "comercio",
    fondo: "noche",
    nombre: "Comercio digital",
    estado: "Disponible",
    titulo: "Una tienda que ayuda a encontrar el producto",
    problema:
      "El catálogo vive en fotos y archivos sueltos. El cliente pregunta por cada producto y el pedido se arma a mano.",
    construimos: [
      "Catálogo por líneas y categorías",
      "Buscador y asistente guiado",
      "Carrito con pedido por WhatsApp",
      "Pagos en línea, por implementar con la pasarela que elija la empresa",
    ],
    requiere: "Fotos, descripciones y precios actualizados.",
    enlace: { texto: "Ver tiendas online", href: "/tiendas-online" },
    imagen: (
      <figure>
        <Image
          src="/images/proyectos/tu-tienda-busqueda.webp"
          alt="Buscador de Tu Tienda de la Salud con sugerencias como colágeno, cocina y mascotas"
          width={820}
          height={560}
          sizes="(max-width: 1024px) 100vw, 56vw"
          className="h-auto w-full rounded-xl"
        />
        <figcaption className="mt-4 text-sm text-niebla">
          Pantalla real de Tu Tienda de la Salud, proyecto propio de RED AI. Recibe pedidos por
          WhatsApp; no tiene pagos en línea.
        </figcaption>
      </figure>
    ),
  },
  {
    id: "integracion",
    fondo: "blanco",
    nombre: "Integración de herramientas",
    estado: "Implementable",
    titulo: "Escribir cada dato una sola vez",
    problema:
      "La misma información se copia entre el correo, la hoja de cálculo y el programa contable. Cada copia puede traer un error.",
    construimos: [
      "Conexión entre CRM, tienda y facturación",
      "Sincronización de clientes e inventario",
      "Reportes que reúnen varias fuentes",
      "Avisos cuando una conexión falla",
    ],
    requiere: "Que las herramientas permitan conectarse. Lo revisamos en el diagnóstico.",
    enlace: { texto: "Ver automatización e integraciones", href: "/automatizacion" },
    imagen: <PanelIntegracion />,
  },
];

const TRANSFORMACION = [
  ["Evaluar", "Revisamos cómo se trabaja hoy y dónde se pierde tiempo o información."],
  ["Priorizar", "Ordenamos las oportunidades por utilidad, esfuerzo y dependencia."],
  ["Elegir", "Comparamos herramientas existentes con un desarrollo propio."],
  ["Acompañar", "Planeamos la implementación y ajustamos con quienes la van a usar."],
];

const INDICE = [
  ...BLOQUES.map(({ id, nombre }) => ({ id, nombre })),
  { id: "salud", nombre: "Sector salud" },
  { id: "transformacion", nombre: "Transformación digital" },
];

export default function Soluciones() {
  return (
    <>
      <PortadaInterior
        titulo="Soluciones para la forma en que trabaja tu empresa"
        texto="Reunimos tecnología, creatividad e inteligencia artificial en seis frentes del negocio. Se puede empezar por uno y agregar los demás cuando hagan falta."
        acciones={<BotonOrientacion />}
        lateral={
          <nav aria-label="Soluciones en esta página">
            <ul className="border-t border-linea">
              {INDICE.map((b) => (
                <li key={b.id} className="border-b border-linea">
                  <a
                    href={`#${b.id}`}
                    className="flex min-h-13 items-center font-semibold hover:text-cian"
                  >
                    {b.nombre}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      {BLOQUES.map((b, i) => {
        const oscuro = b.fondo === "noche";
        const tono = oscuro ? "text-niebla" : "text-gris";
        return (
          <Seccion
            key={b.id}
            id={b.id}
            fondo={b.fondo}
            className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
          >
            <div className={i % 2 ? "lg:order-last" : ""}>
              <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className={`font-semibold ${oscuro ? "text-white" : "text-tinta"}`}>
                  {b.nombre}
                </span>
                <EtiquetaEstado estado={b.estado} oscuro={oscuro} />
              </p>
              <h2 className="titular titular-lg mt-3">{b.titulo}</h2>
              <p className={`cuerpo mt-5 ${tono}`}>{b.problema}</p>
              <h3 className="mt-8 text-lg font-bold">Qué podemos construir</h3>
              <ul
                className={`cuerpo mt-3 list-disc space-y-1.5 pl-5 ${
                  oscuro ? "marker:text-cian" : "marker:text-cian-oscuro"
                }`}
              >
                {b.construimos.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className={`cuerpo mt-6 ${tono}`}>
                <strong className={oscuro ? "text-white" : "text-tinta"}>Para empezar:</strong>{" "}
                {b.requiere}
              </p>
              <div className="mt-4">
                <EnlaceFlecha href={b.enlace.href} oscuro={oscuro}>
                  {b.enlace.texto}
                </EnlaceFlecha>
              </div>
            </div>
            <div className="min-w-0">{b.imagen}</div>
          </Seccion>
        );
      })}

      <SectorSalud />

      <Seccion id="transformacion" fondo="noche">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">
            ¿No sabes por dónde empezar? Primero ordenamos el panorama
          </h2>
          <p className="cuerpo text-niebla">
            El acompañamiento en transformación digital sirve cuando hay varios problemas a la vez. La
            primera orientación es gratuita y el diagnóstico detallado se cotiza.
          </p>
        </div>
        <dl className="mt-12 grid gap-x-10 border-t border-linea sm:grid-cols-2 lg:grid-cols-4">
          {TRANSFORMACION.map(([nombre, texto]) => (
            <div key={nombre} className="pt-7">
              <dt className="text-xl font-bold text-cian">{nombre}</dt>
              <dd className="cuerpo mt-2 text-niebla">{texto}</dd>
            </div>
          ))}
        </dl>
      </Seccion>

      <ModeloTrabajo />

      <CierreOrientacion
        titulo="¿Por cuál de estos frentes empezarías?"
        texto="Cuéntanos qué está frenando a tu equipo. Te decimos si conviene un sistema nuevo, una integración o ajustar lo que ya tienes."
      />
    </>
  );
}
