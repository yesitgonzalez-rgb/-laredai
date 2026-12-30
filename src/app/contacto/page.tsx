import type { Metadata } from "next";
import { FormularioWhatsApp } from "@/components/contacto/FormularioWhatsApp";
import { Pasos } from "@/components/secciones/Pasos";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Seccion } from "@/components/secciones/Seccion";
import { Boton } from "@/components/ui/Boton";
import { IconoRed } from "@/components/ui/IconoRed";
import { metadatos } from "@/lib/metadatos";
import { REDES, SITE, enlaceWhatsApp } from "@/lib/site";

export const metadata: Metadata = metadatos({
  titulo: "Contacto y orientación gratuita",
  descripcion:
    "Escríbele a RED AI por WhatsApp o prepara tu mensaje con un formulario corto. La orientación inicial es gratuita.",
  ruta: "/contacto",
});

const DESPUES = [
  { titulo: "Leemos tu mensaje", texto: "Si falta algo para entender el caso, te lo preguntamos por WhatsApp." },
  { titulo: "Te orientamos", texto: "Te decimos si podemos ayudarte y por dónde conviene empezar. No tiene costo." },
  { titulo: "Cotizamos, si hace falta", texto: "El diagnóstico detallado y la implementación tienen una cotización según el alcance." },
];

export default function Contacto() {
  return (
    <>
      <PortadaInterior
        titulo="Cuéntanos qué necesita tu empresa"
        texto="La forma más directa es WhatsApp. Si prefieres ordenar primero las ideas, completa el formulario y preparamos el mensaje por ti."
        acciones={
          <Boton href={enlaceWhatsApp("Hola, RED AI. Quiero hablar con ustedes.")}>
            Escribir por WhatsApp
          </Boton>
        }
        lateral={
          <dl className="border-t border-linea">
            <div className="border-b border-linea py-5">
              <dt className="text-sm text-niebla">WhatsApp</dt>
              <dd className="mt-1 text-lg font-bold">{SITE.telefono}</dd>
            </div>
            <div className="border-b border-linea py-5">
              <dt className="text-sm text-niebla">Correo</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${SITE.correo}`}
                  className="inline-flex min-h-8 items-center text-lg font-bold break-all underline underline-offset-4 hover:text-cian"
                >
                  {SITE.correo}
                </a>
              </dd>
            </div>
            <div className="border-b border-linea py-5">
              <dt className="text-sm text-niebla">Redes sociales</dt>
              <dd className="mt-1">
                <ul className="flex flex-wrap gap-x-6">
                  {REDES.map((r) => (
                    <li key={r.href}>
                      <a
                        href={r.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 text-lg font-bold underline underline-offset-4 hover:text-cian"
                      >
                        <IconoRed red={r.red} />
                        {r.texto}
                        <span className="sr-only"> (se abre en otra pestaña)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        }
      />

      <Seccion fondo="papel" className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 className="titular titular-lg">Prepara tu mensaje</h2>
          <p className="cuerpo mt-5 text-gris">
            Al terminar se abre WhatsApp con el texto escrito. Puedes revisarlo y cambiarlo; nada se
            envía hasta que tú lo decidas.
          </p>
          <p className="cuerpo mt-4 text-gris">
            Este formulario no guarda tus respuestas en el sitio. Al continuar, el texto pasa a
            WhatsApp, que tiene sus propias condiciones.
          </p>
        </div>
        <FormularioWhatsApp />
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg mb-12 max-w-2xl">Qué pasa después</h2>
        <Pasos pasos={DESPUES} />
      </Seccion>
    </>
  );
}
