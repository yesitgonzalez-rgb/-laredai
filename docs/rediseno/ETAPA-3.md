# Rediseño RED AI · Etapa 3

Páginas comerciales: Soluciones, Agentes de IA, Desarrollo y Automatización. Trabajo local en la
rama `rediseno-red-ai`, sin commits, push ni despliegue. Respaldo y vista previa: ver `ETAPA-1.md`.

## Páginas

| Ruta | Contenido propio |
|---|---|
| `/soluciones` | Cinco frentes, cada uno con problema, qué se puede construir, qué hace falta y una interfaz |
| `/agentes-ia` | Seis agentes con capacidades, requisitos, integraciones posibles, estado y traspaso a una persona |
| `/desarrollo` | Cinco tipos de desarrollo, capas de un sistema, cuándo no hace falta desarrollar y proceso |
| `/automatizacion` | Cuatro flujos interactivos, formas de conexión, canales, seguimiento y manejo de fallas |

## Componentes nuevos

- `secciones/`: `ModeloTrabajo` (etapas y qué se paga), `CostosSeparados`, `Principios`.
- `ui/`: `Ventana` (marco de interfaces de ejemplo) y `usePestanas` (pestañas con teclado).
- `soluciones/Paneles`, `desarrollo/CapasSistema`, `automatizacion/ExploradorFlujos`.

## Reglas de contenido

- Estados de agentes en `src/content/agentes.ts`: demostración funcional, demostración y concepto.
  Un agente cambia de estado solo después de probarlo.
- «Integraciones posibles» no significa integraciones hechas.
- Toda interfaz inventada dice «Ejemplo ilustrativo». Las capturas de Tu Tienda de la Salud son
  reales, sin precios ni promociones.
- Sin precios, plazos de entrega, métricas ni promesas de resultado.

## Para la etapa 5

- Agregar las páginas nuevas a `sitemap.ts`, que todavía es el del sitio anterior.
