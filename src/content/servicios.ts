import type { EstadoServicio } from "./estados";

type Servicio = {
  nombre: string;
  /* Comienzo del resumen que se muestra resaltado. */
  destacado?: string;
  resumen: string;
  href: string;
  estado: EstadoServicio;
};

/* «Disponible» exige un trabajo que se pueda mostrar. Sin esa evidencia, el
   servicio es «Implementable». */
export const SERVICIOS: { grupo: string; servicios: Servicio[] }[] = [
  {
    grupo: "Soluciones",
    servicios: [
      {
        nombre: "Inteligencia artificial",
        resumen: "Agentes y asistentes con una tarea definida.",
        href: "/inteligencia-artificial",
        estado: "Implementable",
      },
      {
        nombre: "Automatización e integración",
        resumen: "Las herramientas de la empresa, conectadas entre sí.",
        href: "/automatizacion",
        estado: "Implementable",
      },
    ],
  },
  {
    grupo: "Desarrollo digital",
    servicios: [
      {
        nombre: "Desarrollo web",
        resumen: "Sitios corporativos, páginas comerciales y portales.",
        href: "/desarrollo-web",
        estado: "Disponible",
      },
      {
        nombre: "Tiendas online",
        resumen: "Catálogo, carrito y pedidos por WhatsApp.",
        href: "/tiendas-online",
        estado: "Disponible",
      },
      {
        nombre: "Apps y sistemas",
        destacado: "Aplicaciones móviles para Android y iPhone,",
        resumen:
          "plataformas web y sistemas empresariales a la medida para gestionar clientes, inventarios, pedidos y procesos.",
        href: "/aplicaciones",
        estado: "Implementable",
      },
      {
        nombre: "Soporte y mantenimiento",
        resumen: "Correcciones, actualizaciones y mejoras por contrato.",
        href: "/soporte",
        estado: "Implementable",
      },
    ],
  },
  {
    grupo: "Marketing y creatividad",
    servicios: [
      {
        nombre: "Marketing digital",
        resumen: "Estrategia, campañas y captación de prospectos.",
        href: "/marketing-digital",
        estado: "Implementable",
      },
      {
        nombre: "Producción audiovisual",
        resumen: "Video, fotografía de producto y piezas gráficas.",
        href: "/produccion-audiovisual",
        estado: "Implementable",
      },
    ],
  },
];
