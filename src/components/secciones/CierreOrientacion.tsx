import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { Seccion } from "./Seccion";

export function CierreOrientacion({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <Seccion fondo="azul" className="grid items-end gap-8 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <h2 className="titular titular-lg max-w-2xl">{titulo}</h2>
        <p className="cuerpo mt-5 max-w-xl text-niebla">{texto}</p>
      </div>
      <div className="lg:justify-self-end">
        <BotonOrientacion className="w-full sm:w-auto" />
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-niebla">
          La conversación es por WhatsApp. El diagnóstico detallado y la implementación se cotizan
          según el alcance.
        </p>
      </div>
    </Seccion>
  );
}
