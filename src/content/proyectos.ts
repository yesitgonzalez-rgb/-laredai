import type { EstadoProyecto } from "./estados";

export type ImagenProyecto = { src: string; alt: string; width: number; height: number };

export type Proyecto = {
  slug: string;
  nombre: string;
  relacion: string;
  estado: EstadoProyecto;
  notaEstado: string;
  resumen: string;
  contexto: string;
  necesidad: string;
  solucion: string;
  /* Sin confirmar: qué hizo RED AI y qué hizo un tercero. */
  participacion?: string;
  participacionPendiente?: string;
  funciones: { titulo: string; texto: string }[];
  limites: string[];
  /* Sin enlace cuando la dirección no se puede abrir de forma pública. */
  enlace?: { url: string; accion: string };
  portada: ImagenProyecto;
  detalle: ImagenProyecto;
  pieDetalle: string;
};

/* Solo proyectos con autorización confirmada y funciones comprobadas en el
   navegador el 2026-12-28. No añadir otros sin permiso y participación claros. */
export const PROYECTOS: Proyecto[] = [
  {
    slug: "tu-tienda-de-la-salud",
    nombre: "Tu Tienda de la Salud",
    relacion: "Proyecto propio de RED AI",
    estado: "Publicado",
    notaEstado: "Está en línea con su propio dominio y recibe pedidos por WhatsApp.",
    resumen:
      "Una tienda en línea que ayuda a encontrar el producto y deja la confirmación de cada pedido en manos de una persona.",
    contexto:
      "Es una tienda de productos de bienestar, cuidado personal y hogar. La creamos y la operamos como proyecto propio, por eso no la presentamos como trabajo para un cliente.",
    necesidad:
      "El catálogo reúne líneas muy distintas. Quien llega sin saber el nombre del producto necesita orientación, y cada pedido requiere que alguien confirme existencias y entrega.",
    solucion:
      "Organizamos el catálogo por líneas, agregamos un buscador y un asistente que guía con preguntas, y llevamos el pedido ya escrito a WhatsApp.",
    participacion: "RED AI diseñó y desarrolló la tienda.",
    funciones: [
      { titulo: "Catálogo por líneas", texto: "Los productos se agrupan por línea y categoría." },
      { titulo: "Buscador", texto: "Sugiere resultados mientras la persona escribe." },
      {
        titulo: "Asistente guiado",
        texto: "Hace preguntas y lleva a la categoría adecuada. Sigue reglas; no usa IA.",
      },
      {
        titulo: "Carrito con pedido por WhatsApp",
        texto: "Reúne productos y cantidades en un mensaje que confirma una persona.",
      },
    ],
    limites: [
      "No recibe pagos en línea.",
      "El asistente orienta en el catálogo. No da consejo médico.",
    ],
    enlace: { url: "https://www.tutiendadelasalud.com.co", accion: "Visitar la tienda" },
    portada: {
      src: "/images/proyectos/tu-tienda-asistente.webp",
      alt: "Sitio de Tu Tienda de la Salud con el asistente guiado abierto, que pregunta qué necesita el cliente",
      width: 1420,
      height: 1000,
    },
    detalle: {
      src: "/images/proyectos/tu-tienda-lineas.webp",
      alt: "Líneas de producto de Tu Tienda de la Salud en computador",
      width: 1420,
      height: 900,
    },
    pieDetalle: "Líneas de producto en la tienda publicada.",
  },
  {
    slug: "muebles-isaias",
    nombre: "Muebles Isaías",
    relacion: "Se muestra con autorización",
    estado: "Demostración",
    notaEstado:
      "Se puede recorrer en una dirección provisional. No la presentamos como versión definitiva.",
    resumen:
      "Un catálogo de muebles por ambiente y estilo, con un carrito que prepara la solicitud de cotización.",
    contexto:
      "Muebles Isaías fabrica y restaura muebles. El sitio presenta salas, comedores y alcobas, y dedica una página a la restauración.",
    necesidad:
      "Un mueble a la medida no se vende con un precio fijo. El sitio debe mostrar estilos y ayudar a pedir una cotización sin perder de vista qué le interesó a la persona.",
    solucion:
      "El catálogo se recorre por ambiente y por estilo. El carrito no cobra: reúne lo elegido en un mensaje de WhatsApp para pedir la cotización.",
    participacionPendiente: "qué partes realizó RED AI y cuáles realizó otra persona",
    funciones: [
      {
        titulo: "Catálogo por ambiente",
        texto: "Salas, comedores y alcobas, con líneas moderna, clásica y lineal.",
      },
      {
        titulo: "Carrito de cotización",
        texto: "Guarda lo elegido y las cantidades mientras la persona sigue mirando.",
      },
      {
        titulo: "Solicitud por WhatsApp",
        texto: "Prepara el mensaje con lo que hay en el carrito.",
      },
      {
        titulo: "Página de restauración",
        texto: "Explica el servicio y muestra una comparación de antes y después.",
      },
    ],
    limites: [
      "No recibe pagos en línea ni muestra precios.",
      "La sección de ofertas todavía no está disponible.",
      "Desde la portada, el acceso a las salas modernas aparece como «Próximamente».",
    ],
    enlace: { url: "https://muebles-isaias.vercel.app", accion: "Ver la demostración" },
    portada: {
      src: "/images/proyectos/muebles-isaias-inicio.webp",
      alt: "Portada del sitio de Muebles Isaías con una alcoba moderna y el menú de salas, comedores, alcobas y restauración",
      width: 1404,
      height: 890,
    },
    detalle: {
      src: "/images/proyectos/muebles-isaias-comedores.webp",
      alt: "Catálogo de comedores modernos de Muebles Isaías",
      width: 1404,
      height: 890,
    },
    pieDetalle: "Catálogo de comedores modernos en la demostración.",
  },
  {
    slug: "joyeria-los-andes",
    nombre: "Joyería Los Andes",
    relacion: "Se muestra con autorización",
    estado: "En desarrollo",
    notaEstado:
      "El nuevo sitio funciona en una versión de revisión. Aquí lo mostramos con capturas porque todavía no está publicado.",
    resumen:
      "Una joyería en línea que organiza las piezas por material y tipo, y lleva cada pedido a WhatsApp para confirmarlo.",
    contexto:
      "Joyería Los Andes trabaja joyas en oro y plata, muchas con esmeralda colombiana. Atiende en su local del Centro Comercial La Esmeralda, en Bogotá.",
    necesidad:
      "Elegir una joya toma tiempo. La persona necesita ver bien cada pieza, comparar materiales y resolver dudas antes de decidir.",
    solucion:
      "Organizamos las colecciones en oro, plata y esmeraldas, agregamos un buscador y una asesora que orienta según lo que busca la persona, y el carrito prepara el pedido para WhatsApp.",
    participacion: "RED AI desarrolló el proyecto.",
    funciones: [
      {
        titulo: "Colecciones con filtros",
        texto: "La colección de esmeraldas se filtra por tipo de joya y por material.",
      },
      { titulo: "Buscador de joyas", texto: "Encuentra piezas por tipo de joya y material." },
      {
        titulo: "EVA, asesora guiada",
        texto: "Pregunta qué busca la persona y la lleva a esa colección. Sigue reglas; no usa IA.",
      },
      {
        titulo: "Carrito con pedido por WhatsApp",
        texto: "Suma las piezas con precio y separa las que necesitan cotización.",
      },
    ],
    limites: [
      "Todavía no recibe pagos en línea.",
      "Algunas piezas tienen nombre provisional o precio por consultar.",
      "La nueva versión aún no tiene una dirección abierta al público.",
    ],
    portada: {
      src: "/images/proyectos/joyeria-los-andes-esmeraldas.webp",
      alt: "Colección de esmeraldas colombianas en el nuevo sitio de Joyería Los Andes, con filtros por tipo de joya y material",
      width: 1388,
      height: 890,
    },
    detalle: {
      src: "/images/proyectos/joyeria-los-andes-catalogo.webp",
      alt: "Anillos de mujer en el catálogo de Joyería Los Andes, debajo de los filtros",
      width: 1388,
      height: 592,
    },
    pieDetalle: "Catálogo de anillos en la versión de revisión.",
  },
];
