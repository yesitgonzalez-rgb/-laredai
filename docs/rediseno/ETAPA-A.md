# Etapa A: base del nuevo posicionamiento

Fecha: 2026-12-27. Rama `rediseno-red-ai`, sin commits, push ni despliegue.

Respaldo previo: `RED AI/RESPALDOS LAREDAI WEB/2026-12-27_antes-etapa-A` (instrucciones en `LEEME.txt`, verificación en `SHA256SUMS.txt`).

## Cambios
- **Mensaje:** lema y descripción nuevos en portada, pie, título, datos para buscadores y redes. Viven en `src/lib/site.ts`.
- **Menú:** Soluciones, Desarrollo digital, Marketing y creatividad, Proyectos y Empresa.
- **Estados:** `src/content/estados.ts` separa los de servicios, agentes y proyectos.
- **Servicios:** `src/content/servicios.ts` reúne los ocho servicios con su estado. «Disponible» exige un trabajo que se pueda mostrar.
- **Modelo de ejecución:** ejecución propia y especialistas aliados, identificados en la cotización.
- **Modelo comercial:** implementación, servicios recurrentes según contrato y evolución. Los costos de terceros incluyen modelos de IA, comisiones de pago e inversión publicitaria.
- **Color:** azul medio `#16315F`. Contraste: blanco 12,82; texto secundario 6,45; cian 7,09.
- **Sector salud:** se retiró la página temporal `/sector-salud` y sus enlaces.
- **Accesos antiguos:** `#servicios`, `#precios`, `#nosotros`, `#resultados`, `#como-funciona` y `#faq` siguen teniendo destino en Inicio.

## Pendiente para la etapa B
- Mover `/agentes-ia` a `/inteligencia-artificial`.
- Repartir `/desarrollo` entre `/desarrollo-web`, `/tiendas-online` y `/aplicaciones`. Mientras tanto se llega a ella desde esas tres páginas temporales.
- Agregar salud, marketing, creatividad y transformación digital a `/soluciones`.
