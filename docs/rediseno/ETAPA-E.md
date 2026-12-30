# Etapa E: mapa del sitio, imagen social y metadatos

Solo en local (2026-12-30). Respaldo: `2026-12-30_antes-etapa-E`. El contenido visible de las páginas no cambia.

- **Mapa del sitio:** `sitemap.ts` toma las rutas del menú y de las fichas de proyectos (16). Privacidad y Términos no están porque son borradores: hay que agregarlos al aprobarlos.
- **Imagen para compartir:** `public/images/red-ai-compartir.png`, 1200 × 630. Usa el logo provisional, el lema y la ilustración de la portada. Hay que rehacerla cuando llegue el logo definitivo.
- **Metadatos:** `src/lib/metadatos.ts` arma título, descripción, dirección canónica e imagen de cada página pública. Una página nueva debe usarlo; si define `openGraph` por su cuenta, pierde la imagen.
- **Página no encontrada:** enviaba dos órdenes opuestas a los buscadores. Se quitó del layout la orden de indexar, que ya es el valor normal.

## Detectado, sin corregir
- `robots.ts` bloquea `/_next/`, donde están los estilos, el código y las imágenes optimizadas. Los buscadores podrían no ver las páginas como las ve una persona.
