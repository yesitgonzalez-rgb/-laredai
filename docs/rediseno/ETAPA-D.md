# Etapa D: proyectos, nosotros, contacto y textos legales

Estado: aprobada por el usuario el 2026-12-29, con Joyería Los Andes incluida.

Fecha: 2026-12-28. Rama `rediseno-red-ai`. Trabajo hecho en local; guardado en esta rama el 2026-12-29 por orden del usuario, sin publicar.

Respaldo previo: `RED AI/RESPALDOS LAREDAI WEB/2026-12-28_antes-etapa-D` (instrucciones en `LEEME.txt`, verificación en `SHA256SUMS.txt`).

## Páginas nuevas
- `/proyectos` y una ficha por proyecto: `tu-tienda-de-la-salud` (propio, publicado), `muebles-isaias` (con autorización, demostración) y `joyeria-los-andes` (con autorización, en desarrollo). El contenido está en `src/content/proyectos.ts`.
- `/nosotros`: qué resuelve RED AI, cómo trabaja, participación de aliados, evolución y compromisos.
- `/contacto`: WhatsApp y un formulario que prepara el mensaje sin guardar datos.
- `/privacidad` y `/terminos`: borradores sin vigencia, no indexables.

La página temporal `[seccion]` se retiró porque ya no quedan secciones pendientes.

## Datos sin confirmar
El componente `Pendiente` los marca a la vista. Mientras exista uno, o los textos legales sigan como borrador, `src/lib/borrador.ts` detiene la compilación de producción de Vercel (`VERCEL_ENV=production`). La compilación local no cambia. Al confirmar un dato se reemplaza su marca; al aprobar los textos legales se retira la llamada de `DocumentoLegal`.

Pendientes:
- Muebles Isaías: qué realizó RED AI y si la versión es definitiva.
- Joyería Los Andes: dirección pública de la nueva versión. La propuesta (`home-propuesta.html`, rama `propuesta-home`) pide iniciar sesión en Vercel, por eso la ficha no lleva enlace. El 2026-12-28 el propietario de RED AI confirmó la autorización del cliente y que RED AI desarrolló el proyecto.
- Nosotros: nombre, cargo, trayectoria y autorización de la fotografía.
- Contacto: correo, Instagram, dirección y horario. Se retiró el correo personal de los datos para buscadores.
- Legal: razón social, NIT, domicilio, correo para datos personales, plazos, proveedores, países y revisión de un abogado.
- Logo y favicon definitivos. No se modificaron.

## Chat de Forja: dependencias
El bot, su base de datos y sus plazos no se modificaron. Lo siguiente sale de su código y configuración locales, y debe comprobarse en el servicio activo:

| Aspecto | Situación | Pendiente |
|---|---|---|
| Carga | `layout.tsx` inserta el script del chat en todas las páginas | Nada |
| Navegador | Guarda el identificador `forja_web_session` al escribir | Explicarlo en la política final |
| Servidor | Cloudflare | Confirmar países y condiciones |
| Respuestas | La configuración local indica Google Gemini | Confirmar el proveedor activo |
| Mensajes | Se eliminan a los 90 días | Comprobar que la tarea se ejecuta |
| Contactos y casos | Sin plazo de eliminación | Decidir el plazo; requiere autorización para cambiar el bot |
| Acceso | Sin documentar | Definir quién puede leer conversaciones |
| Aviso de datos | El chat no enlaza la política | Decidirlo cuando la política esté vigente |
| Presentación | Usa el nombre «La Red AI Agency» y color verde; el botón puede tapar texto | Ajustarlo con autorización |
