# Cierre de datos del rediseño (2026-12-30)

Respaldo: `2026-12-30_antes-cierre-datos`. Reemplaza la lista de datos sin confirmar de `ETAPA-D.md`.

- **Datos aprobados por el propietario:** correo, fundador, cargo y WhatsApp están en `src/lib/site.ts`. Por decisión suya no se publican NIT ni domicilio.
- **Nosotros:** solo nombre y cargo. Trayectoria y fotografía no se publican sin datos ni autorización.
- **Muebles Isaías:** la ficha conserva su contenido y no indica quién hizo cada parte.
- **Privacidad y Términos:** describen lo comprobado y no prometen plazos de eliminación.

## Antes de publicar en producción
`DocumentoLegal` todavía detiene la compilación de producción. Al aprobar los textos hay que retirar esa llamada, quitar `noindex` de las dos páginas y agregarlas a `sitemap.ts`.
