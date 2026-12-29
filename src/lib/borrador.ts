/* Protección para contenido sin confirmar: la compilación de producción de
   Vercel se detiene mientras alguna página dependa de datos pendientes. */
export function impedirPublicacion(pagina: string) {
  if (process.env.VERCEL_ENV === "production") {
    throw new Error(`«${pagina}» tiene datos pendientes y no se puede publicar.`);
  }
}
