import Link from "next/link";
import { GRUPOS, LEGALES, REDES, SITE, enlaceWhatsApp } from "@/lib/site";
import { IconoRed } from "@/components/ui/IconoRed";
import { Logo } from "./Logo";

const ENLACE = "inline-block py-2.5 leading-6 text-niebla hover:text-white";

/* En pantallas angostas el correo se parte antes de la arroba. */
const [USUARIO, DOMINIO] = SITE.correo.split("@");

const COLUMNAS = [...GRUPOS, { titulo: "Legal", enlaces: LEGALES }];

export function PiePagina() {
  return (
    <footer className="sobre-oscuro bg-noche text-white">
      <div className="contenedor grid gap-x-16 gap-y-12 py-16 lg:grid-cols-[1fr_2fr] lg:py-20">
        <div>
          <Logo />
          <p className="cuerpo mt-3 max-w-xs text-niebla">
            {SITE.lema}.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3">
          {COLUMNAS.map((c) => (
            <nav key={c.titulo} aria-label={c.titulo}>
              <h2 className="font-semibold">{c.titulo}</h2>
              <ul className="mt-2">
                {c.enlaces.map((e) => (
                  <li key={e.href}>
                    <Link href={e.href} className={ENLACE}>
                      {e.texto}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="font-semibold">Contacto</h2>
            <ul className="mt-2">
              <li>
                <a
                  href={enlaceWhatsApp("Hola, RED AI. Quiero hablar con ustedes.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ENLACE}
                >
                  WhatsApp <span className="whitespace-nowrap">{SITE.telefono}</span>
                  <span className="sr-only"> (se abre en otra pestaña)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.correo}`} className={ENLACE}>
                  {USUARIO}
                  <wbr />@{DOMINIO}
                </a>
              </li>
              {REDES.map((r) => (
                <li key={r.href}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 py-2.5 leading-6 text-niebla hover:text-white"
                  >
                    <IconoRed red={r.red} />
                    {r.texto}
                    <span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-linea/50">
        {/* A la derecha y con altura suficiente: el botón del chat ocupa la esquina izquierda. */}
        <p className="contenedor flex min-h-24 items-center justify-end text-sm text-niebla">
          © {new Date().getFullYear()} {SITE.nombre}. {SITE.ciudad}
        </p>
      </div>
    </footer>
  );
}
