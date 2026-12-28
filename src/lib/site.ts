export const SITE = {
  nombre: "RED AI",
  url: "https://www.laredai.agency",
  lema: "Tecnología, creatividad e inteligencia para transformar empresas",
  descripcion:
    "Diseñamos, desarrollamos e integramos soluciones digitales que ayudan a las empresas a vender, comunicar, operar y crecer.",
  ciudad: "Bogotá, Colombia",
  telefono: "+57 320 335 8826",
} as const;

/* Solo perfiles comprobados. Instagram falta: el enlace anterior no llevaba al perfil. */
export const REDES = [
  { texto: "Facebook", href: "https://www.facebook.com/profile.php?id=61586467695359" },
];

const WHATSAPP = "https://wa.me/573203358826";

export function enlaceWhatsApp(mensaje: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

/* Acción principal del sitio. Se usa a través de <BotonOrientacion />. */
export const ORIENTACION = {
  texto: "Solicitar orientación gratuita",
  href: enlaceWhatsApp("Hola, RED AI. Quiero solicitar una orientación gratuita para mi empresa."),
} as const;

export type Enlace = { texto: string; href: string; detalle?: string };
export type EntradaMenu = Enlace | { texto: string; hijos: Enlace[] };

const PROYECTOS: Enlace = { texto: "Proyectos", href: "/proyectos" };

/* Encabezado en escritorio */
export const MENU: EntradaMenu[] = [
  {
    texto: "Soluciones",
    hijos: [
      {
        texto: "Soluciones empresariales",
        href: "/soluciones",
        detalle: "Ventas, atención, operación y comercio",
      },
      {
        texto: "Inteligencia artificial",
        href: "/inteligencia-artificial",
        detalle: "Agentes y asistentes, con su estado real",
      },
      {
        texto: "Automatización",
        href: "/automatizacion",
        detalle: "Procesos y herramientas conectadas",
      },
    ],
  },
  {
    texto: "Desarrollo digital",
    hijos: [
      {
        texto: "Desarrollo web",
        href: "/desarrollo-web",
        detalle: "Sitios corporativos, comerciales y portales",
      },
      {
        texto: "Tiendas online",
        href: "/tiendas-online",
        detalle: "Catálogo, carrito y pedidos",
      },
      {
        texto: "Aplicaciones",
        href: "/aplicaciones",
        detalle: "Sistemas de gestión, reservas y apps",
      },
      {
        texto: "Soporte",
        href: "/soporte",
        detalle: "Mantenimiento y mejoras por contrato",
      },
    ],
  },
  {
    texto: "Marketing y creatividad",
    hijos: [
      {
        texto: "Marketing digital",
        href: "/marketing-digital",
        detalle: "Estrategia, campañas y prospectos",
      },
      {
        texto: "Producción audiovisual",
        href: "/produccion-audiovisual",
        detalle: "Video, fotografía y piezas gráficas",
      },
    ],
  },
  PROYECTOS,
  {
    texto: "Empresa",
    hijos: [
      { texto: "Nosotros", href: "/nosotros", detalle: "Cómo trabaja RED AI" },
      { texto: "Contacto", href: "/contacto", detalle: "Cuéntanos qué necesita tu empresa" },
    ],
  },
];

/* Menú móvil y pie de página: los mismos grupos, con Proyectos dentro de Empresa. */
export const GRUPOS = MENU.flatMap((e) =>
  "hijos" in e
    ? [{ titulo: e.texto, enlaces: e.texto === "Empresa" ? [PROYECTOS, ...e.hijos] : e.hijos }]
    : []
);

export const LEGALES: Enlace[] = [
  { texto: "Privacidad", href: "/privacidad" },
  { texto: "Términos de uso", href: "/terminos" },
];

/* Páginas aprobadas que se construyen en la etapa D. Al crear la página
   real, se quita su entrada de aquí. */
export const PAGINAS_PENDIENTES: Record<string, string> = {
  proyectos: "Proyectos y portafolio",
  nosotros: "Nosotros",
  contacto: "Contacto",
  privacidad: "Política de privacidad",
  terminos: "Términos de uso",
};
