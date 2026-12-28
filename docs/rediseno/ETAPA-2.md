# Rediseño RED AI · Etapa 2

Estructura compartida: encabezado, pie y componentes comunes. Trabajo local en la rama
`rediseno-red-ai`, sin commits, push ni despliegue. Respaldo y vista previa: ver `ETAPA-1.md`.

## Una sola fuente para cada cosa

| Qué cambiar | Dónde |
|---|---|
| Páginas, menú, grupos del pie, legales y redes | `src/lib/site.ts` |
| Texto y enlace del botón principal | `ORIENTACION` en `src/lib/site.ts` |
| Colores, tipografía y ancho del menú completo | `src/app/globals.css` |
| Logotipo | `src/components/layout/Logo.tsx` |

El ancho `--breakpoint-nav` se repite en `Encabezado.tsx`. Si cambia uno, cambia el otro.

## Componentes para armar una página

| Componente | Uso |
|---|---|
| `PortadaInterior` | Título, texto, botones y un bloque lateral opcional |
| `Seccion` | Fondo (`blanco`, `papel`, `azul`, `noche`), ancho y márgenes |
| `PresentacionSoluciones` | Qué se busca, qué pasa hoy y qué se construye |
| `Pasos` | Proceso numerado |
| `CierreOrientacion` | Bloque final con el botón principal y qué se cobra |
| `Boton`, `BotonOrientacion`, `EnlaceFlecha` | Acciones y enlaces |
| `EtiquetaEstado` | Funcional, Demostración o Concepto |

Cada página usa una `PortadaInterior`, varias `Seccion` y un `CierreOrientacion`.

## Decisiones

- Botón principal en todo el sitio: «Solicitar orientación gratuita». Mismo número de WhatsApp,
  con el mensaje inicial ajustado.
- Facebook se comprobó: abre la página RED AI. Instagram no aparece hasta tener el perfil correcto.
- El menú completo aparece desde 1160 px; por debajo se usa el menú móvil.
- La esquina inferior izquierda queda libre en el pie para el botón del chat.
