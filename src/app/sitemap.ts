import type { MetadataRoute } from "next";
import { PROYECTOS } from "@/content/proyectos";
import { GRUPOS, SITE } from "@/lib/site";

/* Las páginas salen del menú y de las fichas de proyectos. Los textos legales
   no están mientras sean borradores: se agregan al aprobarlos. */
export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    "",
    ...GRUPOS.flatMap((g) => g.enlaces.map((e) => e.href)),
    ...PROYECTOS.map((p) => `/proyectos/${p.slug}`),
  ];
  return rutas.map((ruta) => ({ url: `${SITE.url}${ruta}` }));
}
