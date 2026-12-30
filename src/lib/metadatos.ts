import type { Metadata } from "next";
import { SITE } from "./site";

/* Next.js reemplaza `openGraph` completo en cada página, sin combinarlo con el
   del layout. Por eso todas las páginas públicas usan esta función. */
const IMAGEN_SOCIAL = {
  url: "/images/red-ai-compartir.png",
  width: 1200,
  height: 630,
  alt: `${SITE.nombre}. ${SITE.lema}.`,
};

type Datos = { titulo: string; descripcion: string; ruta: string };

/** El título va sin la marca: aquí se agrega «| RED AI». El de la portada va completo. */
export function metadatos({ titulo, descripcion, ruta }: Datos): Metadata {
  const completo = ruta === "/" ? titulo : `${titulo} | ${SITE.nombre}`;
  return {
    title: { absolute: completo },
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      title: completo,
      description: descripcion,
      url: ruta,
      siteName: SITE.nombre,
      locale: "es_CO",
      type: "website",
      images: [IMAGEN_SOCIAL],
    },
    twitter: { card: "summary_large_image" },
  };
}
