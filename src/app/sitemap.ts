import type { MetadataRoute } from "next";
import { PROYECTOS } from "@/content/proyectos";
import { GRUPOS, LEGALES, SITE } from "@/lib/site";

/* Las páginas salen del menú, las fichas de proyectos y los textos legales. */
export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    "",
    ...GRUPOS.flatMap((g) => g.enlaces.map((e) => e.href)),
    ...PROYECTOS.map((p) => `/proyectos/${p.slug}`),
    ...LEGALES.map((e) => e.href),
  ];
  return rutas.map((ruta) => ({ url: `${SITE.url}${ruta}` }));
}
