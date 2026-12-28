# Rediseño RED AI · Etapa 1

Sistema visual, navegación, inicio y página interior de referencia (`/agentes-ia`).
Trabajo local en la rama `rediseno-red-ai`, sin commits, push ni despliegue.

## Respaldo

`RED AI/RESPALDOS LAREDAI WEB/2026-12-27_antes-rediseno/`

- `laredai-web/`: copia idéntica del proyecto antes de los cambios.
- `laredai-web.bundle`: historial completo de Git (punto de partida `b142ce0`).

Para volver a la versión anterior sin perder nada, abrir la copia del respaldo.

## Organización

| Ruta | Contenido |
|---|---|
| `src/app/globals.css` | Colores, tipografía y movimiento |
| `src/lib/site.ts` | Datos de la empresa, WhatsApp, menú y páginas pendientes |
| `src/content/agentes.ts` | Textos y estado de cada agente |
| `src/components/layout` | Encabezado, pie y logotipo |
| `src/components/ui` | Botón, enlace y etiqueta de estado |
| `src/components/secciones` | Bloques comunes de página (ver `ETAPA-2.md`) |
| `src/components/home` | Recorrido isométrico y panel de ejemplo |
| `src/components/agentes` | Explorador de agentes |
| `src/app/[seccion]` | Página temporal de las secciones pendientes (no publicar) |

## Decisiones

- Un agente es «Funcional» solo si está probado e integrado. Hoy ninguno lo es; atención al
  cliente es «Demostración funcional en Telegram».
- Orientación inicial gratuita. Diagnóstico detallado e implementación, con cotización.
- Tu Tienda de la Salud es el proyecto destacado, con una vista sin precios y sin métricas.
- El logotipo tipográfico es provisional. Se espera el oficial en SVG o PDF; el CDR no se toca.
- Sin precios, cifras de resultados ni promesas de plazo.
- Un solo número de WhatsApp en el código, el que ya usaba la mayoría de los botones.
- El enlace de Instagram anterior no llevaba al perfil; se omite hasta tener el correcto.
- Queda un solo chat (Forja). Los otros dos no se incluyen en el diseño nuevo.
- Las imágenes anteriores siguen en `public/images`, sin uso.

## Pendientes antes de publicar

- Logotipo oficial, cuando se entregue el SVG o PDF.
- Reemplazar las páginas temporales.
- Ampliar `sitemap.ts`, crear la imagen para redes y la política de datos.
- Etapa 0: seguridad de dependencias, enlaces y datos comerciales.

## Vista previa local

Desde esta carpeta: `npm run dev -- -p 3100 -H 127.0.0.1` y abrir <http://localhost:3100>.
