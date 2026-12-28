/* Condición común a cualquier integración con plataformas de terceros. */
export function NotaIntegraciones({ className = "" }: { className?: string }) {
  return (
    <p className={`cuerpo max-w-3xl border-l-2 border-cian-oscuro pl-5 text-gris ${className}`}>
      <strong className="text-tinta">Las integraciones dependen de cada plataforma.</strong> Hace
      falta que permita conectarse, que la cuenta de la empresa tenga los permisos y que se acepten
      sus condiciones y costos, que pueden cambiar. Lo revisamos antes de cotizar.
    </p>
  );
}
