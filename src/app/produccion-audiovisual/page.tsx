import type { Metadata } from "next";
import { Formatos } from "@/components/audiovisual/Formatos";
import { GuionGrafico } from "@/components/audiovisual/GuionGrafico";
import { AlcanceServicio, type Alcance } from "@/components/secciones/AlcanceServicio";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { CostosSeparados } from "@/components/secciones/CostosSeparados";
import { Pasos } from "@/components/secciones/Pasos";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Principios } from "@/components/secciones/Principios";
import { Seccion } from "@/components/secciones/Seccion";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { EnlaceFlecha } from "@/components/ui/EnlaceFlecha";
import { metadatos } from "@/lib/metadatos";

export const metadata: Metadata = metadatos({
  titulo: "Producción audiovisual para empresas",
  descripcion:
    "Videos comerciales y de producto, reels, fotografía, animación y piezas gráficas, con alcance y permisos definidos desde la cotización.",
  ruta: "/produccion-audiovisual",
});

const ALCANCES: Alcance[] = [
  {
    nombre: "Video comercial",
    estado: "Implementable",
    cuando: "Para presentar la empresa, un lanzamiento o un producto que se entiende mejor en uso.",
    incluye: ["Idea y guion", "Grabación", "Edición, sonido y subtítulos"],
  },
  {
    nombre: "Reels y TikToks",
    estado: "Implementable",
    cuando: "Para publicar con frecuencia piezas cortas que se entiendan incluso sin sonido.",
    incluye: ["Temas y guiones breves", "Grabación por jornadas", "Versión para cada red"],
  },
  {
    nombre: "Foto de producto",
    estado: "Implementable",
    cuando: "Para que el catálogo muestre tamaño, textura y presentación sin exagerar.",
    incluye: ["Fondo limpio o ambientado", "Retoque fiel al producto", "Archivos para web"],
  },
  {
    nombre: "Animación",
    estado: "Implementable",
    cuando: "Para explicar un proceso, un servicio o algo que no se puede grabar.",
    incluye: ["Textos y gráficos animados", "Explicaciones paso a paso", "Entradas y cierres"],
  },
  {
    nombre: "Piezas gráficas",
    estado: "Implementable",
    cuando: "Para que anuncios, publicaciones y catálogos se reconozcan como de la misma marca.",
    incluye: ["Diseño para redes y anuncios", "Plantillas", "Adaptación de tamaños"],
  },
  {
    nombre: "Contenido con IA",
    estado: "Implementable",
    cuando: "Para explorar ideas, preparar fondos o adaptar piezas con revisión de una persona.",
    incluye: ["Bocetos y variaciones", "Apoyo en edición", "Revisión antes de publicar"],
  },
];

const PROCESO = [
  {
    titulo: "Definir la idea",
    texto: "Acordamos para qué sirve la pieza, dónde se va a publicar y qué debe recordar quien la vea.",
  },
  {
    titulo: "Escribir y planear",
    texto: "Preparamos guion, lista de tomas, lugar, productos y permisos antes de grabar.",
  },
  {
    titulo: "Producir",
    texto: "Se graba, fotografía o anima según el plan. La cotización dice si participa un aliado.",
  },
  {
    titulo: "Editar y revisar",
    texto: "Compartes tus correcciones dentro de las rondas de cambios acordadas.",
  },
  {
    titulo: "Entregar",
    texto: "Recibes los archivos finales en los formatos definidos y con sus condiciones de uso.",
  },
];

const CUIDADOS = [
  {
    titulo: "El producto se ve como es",
    texto: "No se cambian tamaño, color ni resultado para que parezca algo distinto.",
  },
  {
    titulo: "Las personas autorizan",
    texto: "Quien aparece da su permiso por escrito. Con menores de edad, lo da su representante.",
  },
  {
    titulo: "La IA no inventa pruebas",
    texto: "No creamos clientes, testimonios ni resultados falsos, y avisamos qué se hizo con IA.",
  },
  {
    titulo: "Todo tiene licencia",
    texto: "Música, tipografías e imágenes se usan con permiso y dentro de sus condiciones.",
  },
];

export default function ProduccionAudiovisual() {
  return (
    <>
      <PortadaInterior
        titulo="Contenido que muestra bien lo que vendes"
        texto="Planeamos y producimos video, fotografía y piezas gráficas. Primero definimos qué debe entender la persona y después elegimos cómo contarlo."
        acciones={<BotonOrientacion />}
        lateral={<GuionGrafico />}
      />

      <Seccion>
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">Qué podemos producir</h2>
          <p className="cuerpo text-gris">
            Cada producción se arma según el proyecto, con ejecución propia o con especialistas
            aliados.
          </p>
        </div>
        <AlcanceServicio alcances={ALCANCES} />
      </Seccion>

      <Seccion fondo="noche">
        <div className="mb-14 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">
            El formato se decide antes de grabar
          </h2>
          <p className="cuerpo text-niebla">
            Una misma jornada puede servir para varios formatos si el encuadre se planea desde el
            principio.
          </p>
        </div>
        <Formatos />
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg mb-12 max-w-2xl">De la idea al archivo final</h2>
        <Pasos pasos={PROCESO} />
      </Seccion>

      <Seccion fondo="papel">
        <Principios titulo="Lo que cuidamos en cada pieza" principios={CUIDADOS} />
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg max-w-3xl">Qué se paga y a quién</h2>
        <p className="cuerpo mt-5 mb-10 max-w-2xl text-gris">
          La cotización depende de la cantidad de piezas, los días de grabación y los formatos. La
          producción periódica se acuerda por contrato.
        </p>
        <CostosSeparados
          honorarios="Idea, guion, coordinación, grabación, fotografía, animación, edición y diseño, según el alcance acordado."
          terceros="Lugares, modelos o locutores, transporte, alquiler de equipos y licencias de música o imágenes. Se informan por separado."
        />
        <div className="mt-6">
          <EnlaceFlecha href="/marketing-digital">Ver cómo se usa el contenido en una campaña</EnlaceFlecha>
        </div>
      </Seccion>

      <CierreOrientacion
        titulo="¿Qué le cuesta entender a tu cliente sobre tu producto?"
        texto="Con esa respuesta podemos pensar juntos la primera pieza y decirte qué haría falta para producirla."
      />
    </>
  );
}
