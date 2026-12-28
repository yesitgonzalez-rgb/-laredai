# Etapa B: desarrollo e inteligencia artificial

Fecha: 2026-12-27. Rama `rediseno-red-ai`, sin commits, push ni despliegue.

Respaldo previo: `RED AI/RESPALDOS LAREDAI WEB/2026-12-27_antes-etapa-B` (instrucciones en `LEEME.txt`, verificación en `SHA256SUMS.txt`).

## Páginas
- **Nuevas:** `/desarrollo-web`, `/tiendas-online`, `/aplicaciones`. Reparten y amplían el contenido de `/desarrollo`, que deja de existir.
- **Trasladada:** `/agentes-ia` pasa a `/inteligencia-artificial`, con la diferencia entre asistente guiado, agente de IA y automatización, y otros usos de la IA.
- **Soluciones:** seis frentes con su estado, sector salud (`#salud`) y transformación digital (`#transformacion`).
- **Automatización:** oferta con estados y estado de cada canal.
- **Redirecciones temporales** en `next.config.ts`: `/agentes-ia` y `/desarrollo`. Nunca se publicaron; solo protegen enlaces locales.

## Componentes
- `AlcanceServicio`: partes de un servicio con su estado, cuándo conviene y qué incluye.
- `Comparacion`: dos o tres opciones lado a lado.
- `NotaIntegraciones`: condición común a las integraciones con terceros.
- `CostosSeparados`: siempre indica que la cotización distingue RED AI y aliado.

## Criterio de estados
«Disponible» solo donde hay algo que mostrar: sitio corporativo (este sitio) y catálogo, buscador, carrito, asistente guiado y pedido por WhatsApp (Tu Tienda de la Salud). El resto es «Implementable» o «En desarrollo».
