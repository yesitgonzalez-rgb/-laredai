# Etapa F: seguridad y comparación con el sitio publicado

Fecha: 2026-12-29. Aprobada por el usuario el 2026-12-29, exclusivamente en local: sin commits, push ni despliegue.

Respaldo previo: `2026-12-29_antes-etapa-F`. Se restauró en una carpeta aparte y compiló bien.

## Actualización de seguridad
- `next` y `eslint-config-next`: de 16.2.7 a 16.5.3. La publicación oficial de seguridad de diciembre de 2026 pide 16.5.2 como mínimo.
- Dependencias indirectas: `npm audit fix`, sin `--force`. El cambio queda en `package-lock.json`.
- `npm audit`: de 19 avisos a 0. React, Tailwind y las demás dependencias directas no cambian.
- `next-env.d.ts` lo reescribe Next.js. No hubo que cambiar código del sitio.

## Pendiente, sin corregir
- El sitio publicado conserva la versión anterior de Next.js, otro WhatsApp en tres planes y un enlace de Instagram que no lleva a un perfil.
- Cabeceras de seguridad del sitio (por ejemplo, contra inserción en otras páginas): requieren autorización.
- El chat no se modificó.

## Decisiones y pendientes comerciales
- `AGENTS.md` lo genera `next dev` y se conserva; no se cambia `next.config.ts`.
- WhatsApp de los tres planes publicados (termina en 9006): confirmar si sigue activo o se reemplaza por el principal.
- Instagram: falta la dirección del perfil correcto.
- Cifras y promesas del sitio publicado: confirmar respaldo o retirarlas.
- Siguiente paso: plan aparte para corregir la seguridad y los enlaces del sitio publicado, con autorización expresa.
