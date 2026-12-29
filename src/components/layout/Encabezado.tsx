"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { GRUPOS, MENU } from "@/lib/site";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { Logo } from "./Logo";

const MOVIL = "menu-movil";

const idSubmenu = (texto: string) => `submenu-${texto.split(" ")[0]}`;

const enlaceBarra = (activo: boolean) =>
  `flex min-h-11 items-center gap-1 rounded-md px-3 text-[0.9375rem] font-medium whitespace-nowrap hover:text-cian ${
    activo ? "text-cian" : "text-white"
  }`;

export function Encabezado() {
  const ruta = usePathname();
  // Se guarda la ruta para que el menú se cierre solo al cambiar de página.
  const [panel, setPanel] = useState<{ id: string; ruta: string } | null>(null);
  const abierto = panel?.ruta === ruta ? panel.id : null;
  const movil = abierto === MOVIL;
  const barra = useRef<HTMLElement>(null);

  const cerrar = () => setPanel(null);
  const alternar = (id: string) => setPanel(abierto === id ? null : { id, ruta });

  useEffect(() => {
    if (!abierto) return;

    const alTeclear = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      barra.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
      setPanel(null);
    };
    const alPulsar = (e: PointerEvent) => {
      if (!barra.current?.contains(e.target as Node)) setPanel(null);
    };
    document.addEventListener("keydown", alTeclear);
    document.addEventListener("pointerdown", alPulsar);
    return () => {
      document.removeEventListener("keydown", alTeclear);
      document.removeEventListener("pointerdown", alPulsar);
    };
  }, [abierto]);

  // Con el menú móvil abierto, el resto de la página no se desplaza ni recibe el foco.
  useEffect(() => {
    if (!movil) return;

    const resto = document.querySelectorAll<HTMLElement>("#contenido, body > footer");
    const escritorio = window.matchMedia("(min-width: 72.5rem)");
    const alEnsanchar = () => setPanel(null);

    resto.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    escritorio.addEventListener("change", alEnsanchar);
    return () => {
      resto.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      escritorio.removeEventListener("change", alEnsanchar);
    };
  }, [movil]);

  return (
    <header
      ref={barra}
      className="sobre-oscuro sticky top-0 z-50 border-b border-linea/60 bg-noche text-white"
    >
      <div className="contenedor flex h-18 items-center gap-4">
        <Logo onClick={cerrar} />

        <nav aria-label="Principal" className="mx-auto hidden nav:block">
          <ul className="flex items-center">
            {MENU.map((entrada) =>
              "hijos" in entrada ? (
                <li
                  key={entrada.texto}
                  className="relative"
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) cerrar();
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={abierto === entrada.texto}
                    aria-controls={idSubmenu(entrada.texto)}
                    onClick={() => alternar(entrada.texto)}
                    className={enlaceBarra(entrada.hijos.some((h) => h.href === ruta))}
                  >
                    {entrada.texto}
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`transition-transform duration-150 ${
                        abierto === entrada.texto ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <ul
                    id={idSubmenu(entrada.texto)}
                    hidden={abierto !== entrada.texto}
                    className="absolute top-full left-0 mt-3 w-80 rounded-lg border border-linea bg-azul p-2 shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
                  >
                    {entrada.hijos.map((h) => (
                      <li key={h.href}>
                        <Link
                          href={h.href}
                          onClick={cerrar}
                          aria-current={h.href === ruta ? "page" : undefined}
                          className={`block rounded-md px-4 py-3 hover:bg-panel ${
                            h.href === ruta ? "text-cian" : ""
                          }`}
                        >
                          <span className="block font-semibold">{h.texto}</span>
                          <span className="mt-0.5 block text-sm text-niebla">{h.detalle}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={entrada.href}>
                  <Link
                    href={entrada.href}
                    onClick={cerrar}
                    aria-current={entrada.href === ruta ? "page" : undefined}
                    className={enlaceBarra(ruta.startsWith(entrada.href))}
                  >
                    {entrada.texto}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="ml-auto hidden sm:block nav:ml-0">
          <BotonOrientacion tamano="compacto" className="whitespace-nowrap" />
        </div>

        <button
          type="button"
          aria-expanded={movil}
          aria-controls={MOVIL}
          aria-label={movil ? "Cerrar menú" : "Abrir menú"}
          onClick={() => alternar(MOVIL)}
          className="-mr-2 ml-auto flex size-12 items-center justify-center rounded-md sm:ml-0 nav:hidden"
        >
          {movil ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </div>

      <nav
        id={MOVIL}
        aria-label="Menú"
        hidden={!movil}
        className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto border-t border-linea/60 bg-noche nav:hidden"
      >
        {/* El margen inferior deja libre el botón del chat. */}
        <div className="contenedor pt-6 pb-28">
          <BotonOrientacion className="w-full sm:hidden" />
          <div className="mt-6 grid gap-x-12 gap-y-7 sm:mt-0 sm:grid-cols-2">
            {GRUPOS.map((g) => (
              <div key={g.titulo}>
                <h2 className="text-sm font-semibold text-niebla">{g.titulo}</h2>
                <ul className="mt-1">
                  {g.enlaces.map((h) => (
                    <li key={h.href} className="border-b border-linea/50">
                      <Link
                        href={h.href}
                        onClick={cerrar}
                        aria-current={h.href === ruta ? "page" : undefined}
                        className={`flex min-h-12 items-center text-lg font-semibold ${
                          h.href === ruta || (h.href === "/proyectos" && ruta.startsWith("/proyectos/")) ? "text-cian" : ""
                        }`}
                      >
                        {h.texto}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
