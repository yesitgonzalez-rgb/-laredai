import type { Metadata } from "next";
import { PaginaEjemplo } from "@/components/desarrollo/PaginaEjemplo";
import { AlcanceServicio, type Alcance } from "@/components/secciones/AlcanceServicio";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { Comparacion } from "@/components/secciones/Comparacion";
import { CostosSeparados } from "@/components/secciones/CostosSeparados";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Principios } from "@/components/secciones/Principios";
import { Seccion } from "@/components/secciones/Seccion";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { EnlaceFlecha } from "@/components/ui/EnlaceFlecha";
import { metadatos } from "@/lib/metadatos";

export const metadata: Metadata = metadatos({
  titulo: "Desarrollo web para empresas",
  descripcion:
    "Sitios corporativos, páginas comerciales, portales y plataformas web, con el estado real de cada servicio y cotización personalizada.",
  ruta: "/desarrollo-web",
});

const ALCANCES: Alcance[] = [
  {
    nombre: "Sitio corporativo",
    estado: "Disponible",
    cuando:
      "Para explicar qué hace la empresa y recibir solicitudes. Este sitio es un ejemplo de ese trabajo.",
    incluye: ["Diseño propio para la marca", "Versión para celular", "Bases para buscadores"],
  },
  {
    nombre: "Página comercial",
    estado: "Implementable",
    cuando: "Para presentar un solo producto, servicio o campaña, con una acción clara.",
    incluye: ["Mensaje y estructura", "Formulario o WhatsApp", "Medición de solicitudes"],
  },
  {
    nombre: "Portal empresarial",
    estado: "Implementable",
    cuando: "Para que clientes, proveedores o empleados consulten información con su propio acceso.",
    incluye: ["Usuarios y permisos", "Documentos y consultas", "Administración de contenidos"],
  },
  {
    nombre: "Plataforma web",
    estado: "Implementable",
    cuando: "Para ofrecer un servicio completo en línea, con reglas propias y varios tipos de usuario.",
    incluye: ["Módulos por etapas", "Base de datos", "Conexión con otras herramientas"],
  },
];

const PREGUNTAS = [
  {
    titulo: "¿Qué hacen y para quién?",
    texto: "Se entiende en la primera pantalla, sin frases que podría usar cualquier empresa.",
  },
  {
    titulo: "¿Por qué confiar?",
    texto: "Muestra trabajos, personas y condiciones reales. Si falta una prueba, no se inventa.",
  },
  {
    titulo: "¿Qué hago ahora?",
    texto: "Hay una acción principal, y la persona sabe qué pasará después de usarla.",
  },
  {
    titulo: "¿Funciona en mi celular?",
    texto: "Se lee sin ampliar, los botones se alcanzan con el dedo y también se navega con teclado.",
  },
];

const PARTICIPACION = [
  {
    titulo: "Lo que aporta tu empresa",
    texto: "Con esto podemos escribir y diseñar sin suponer nada.",
    puntos: [
      "Servicios, condiciones y datos de contacto vigentes",
      "Logo, colores y fotografías con permiso de uso",
      "Acceso al dominio y al sitio actual, si existe",
      "Una persona que revise y apruebe",
    ],
  },
  {
    titulo: "Lo que preparamos",
    texto: "El alcance exacto queda escrito en la cotización.",
    puntos: [
      "Estructura de páginas y textos para revisión",
      "Diseño para computador y celular",
      "Desarrollo, pruebas y publicación",
      "Indicaciones para los cambios frecuentes",
    ],
  },
];

export default function DesarrolloWeb() {
  return (
    <>
      <PortadaInterior
        titulo="Sitios web que explican bien lo que haces"
        texto="Diseñamos y desarrollamos sitios, páginas comerciales y portales. Empezamos por lo que tu cliente necesita entender antes de escribirte."
        acciones={<BotonOrientacion />}
        lateral={<PaginaEjemplo />}
      />

      <Seccion>
        <h2 className="titular titular-lg mb-12 max-w-2xl lg:mb-16">
          Qué tipo de sitio necesita tu empresa
        </h2>
        <AlcanceServicio alcances={ALCANCES} />
        <div className="mt-8 flex flex-wrap gap-x-10">
          <EnlaceFlecha href="/tiendas-online">Vender productos en línea</EnlaceFlecha>
          <EnlaceFlecha href="/aplicaciones">Organizar un proceso interno</EnlaceFlecha>
        </div>
      </Seccion>

      <Seccion fondo="papel">
        <Principios titulo="Un buen sitio responde cuatro preguntas" principios={PREGUNTAS} />
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg mb-12 max-w-2xl">Quién pone cada parte</h2>
        <Comparacion opciones={PARTICIPACION} />
      </Seccion>

      <Seccion fondo="papel">
        <h2 className="titular titular-lg max-w-3xl">Qué se paga y a quién</h2>
        <p className="cuerpo mt-5 mb-10 max-w-2xl text-gris">
          El sitio tiene una cotización personalizada. El mantenimiento se acuerda por contrato y las
          secciones nuevas se cotizan aparte.
        </p>
        <CostosSeparados
          fondo="blanco"
          honorarios="Estructura, textos, diseño, desarrollo, pruebas, publicación y mantenimiento, según el alcance acordado."
          terceros="Dominio, hosting, correo, tipografías o fotografías con licencia y herramientas de terceros. Se informan por separado."
        />
      </Seccion>

      <CierreOrientacion
        titulo="¿Qué debería entender alguien al abrir tu sitio?"
        texto="Cuéntanos eso y envíanos el sitio actual, si ya tienes uno. Te decimos si conviene mejorarlo o empezar de nuevo."
      />
    </>
  );
}
