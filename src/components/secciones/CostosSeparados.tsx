type Props = { honorarios?: string; terceros?: string; fondo?: "papel" | "blanco" };

export function CostosSeparados({
  honorarios = "Diagnóstico detallado, diseño, desarrollo, producción, integración y coordinación, según el alcance acordado.",
  terceros = "Hosting, dominios, licencias, API, modelos de IA, mensajería, comisiones de pago e inversión publicitaria. Se informan por separado.",
  fondo = "papel",
}: Props) {
  return (
    <div className={`grid rounded-xl md:grid-cols-2 ${fondo === "papel" ? "bg-papel" : "bg-white"}`}>
      <div className="p-7 lg:p-9">
        <h3 className="text-lg font-bold">Honorarios de RED AI</h3>
        <p className="cuerpo mt-2 text-gris">
          {honorarios} La cotización indica qué realiza RED AI y qué realiza un aliado.
        </p>
      </div>
      <div className="border-t border-borde p-7 md:border-t-0 md:border-l lg:p-9">
        <h3 className="text-lg font-bold">Costos de terceros</h3>
        <p className="cuerpo mt-2 text-gris">{terceros}</p>
      </div>
    </div>
  );
}
