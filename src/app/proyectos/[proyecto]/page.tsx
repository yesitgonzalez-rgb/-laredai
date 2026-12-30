import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Seccion } from "@/components/secciones/Seccion";
import { Boton } from "@/components/ui/Boton";
import { EnlaceFlecha } from "@/components/ui/EnlaceFlecha";
import { EtiquetaEstado } from "@/components/ui/EtiquetaEstado";
import { Pendiente } from "@/components/ui/Pendiente";
import { PROYECTOS } from "@/content/proyectos";
import { metadatos } from "@/lib/metadatos";

export const dynamicParams = false;

type Props = { params: Promise<{ proyecto: string }> };

export function generateStaticParams() {
  return PROYECTOS.map((p) => ({ proyecto: p.slug }));
}

async function buscar(params: Props["params"]) {
  const { proyecto } = await params;
  return PROYECTOS.find((p) => p.slug === proyecto);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await buscar(params);
  if (!p) return {};
  return metadatos({
    titulo: `${p.nombre}: proyecto digital`,
    descripcion: p.resumen,
    ruta: `/proyectos/${p.slug}`,
  });
}

export default async function FichaProyecto({ params }: Props) {
  const p = await buscar(params);
  if (!p) notFound();

  const historia = [
    ["Contexto", p.contexto],
    ["Necesidad", p.necesidad],
    ["Solución", p.solucion],
  ];

  return (
    <>
      <PortadaInterior
        titulo={p.nombre}
        texto={p.resumen}
        acciones={
          <>
            {p.enlace && <Boton href={p.enlace.url}>{p.enlace.accion}</Boton>}
            <Boton href="/proyectos" variante="contorno">
              Todos los proyectos
            </Boton>
          </>
        }
        lateral={
          <dl className="border-t border-linea">
            <div className="border-b border-linea py-5">
              <dt className="text-sm text-niebla">Relación con RED AI</dt>
              <dd className="mt-1 text-lg font-bold">{p.relacion}</dd>
            </div>
            <div className="border-b border-linea py-5">
              <dt className="text-sm text-niebla">Estado</dt>
              <dd className="mt-1">
                <EtiquetaEstado estado={p.estado} oscuro />
                <p className="mt-2 text-niebla">{p.notaEstado}</p>
              </dd>
            </div>
          </dl>
        }
      />

      <Seccion>
        <Image
          {...p.portada}
          alt={p.portada.alt}
          loading="eager"
          sizes="(max-width: 1280px) 100vw, 1200px"
          className="h-auto w-full rounded-lg border border-borde"
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-14">
          {historia.map(([titulo, texto]) => (
            <div key={titulo}>
              <h2 className="titular text-2xl">{titulo}</h2>
              <p className="cuerpo mt-3 text-gris">{texto}</p>
            </div>
          ))}
        </div>
        <p className="cuerpo mt-12 border-t border-borde pt-8">
          <strong>Participación de RED AI.</strong>{" "}
          {p.participacion ?? <Pendiente>{p.participacionPendiente}</Pendiente>}
        </p>
      </Seccion>

      <Seccion fondo="papel" className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <h2 className="titular titular-lg">Lo que funciona hoy</h2>
          <dl className="mt-8 border-t border-borde">
            {p.funciones.map((f) => (
              <div key={f.titulo} className="border-b border-borde py-5">
                <dt className="text-lg font-bold">{f.titulo}</dt>
                <dd className="cuerpo mt-1 text-gris">{f.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <figure>
            <Image
              {...p.detalle}
              alt={p.detalle.alt}
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="h-auto w-full rounded-lg border border-borde"
            />
            <figcaption className="mt-3 text-sm text-gris">{p.pieDetalle}</figcaption>
          </figure>
          <h2 className="mt-10 text-xl font-bold">Lo que no incluye</h2>
          <ul className="cuerpo mt-3 list-disc space-y-1.5 pl-5 text-gris marker:text-cian-oscuro">
            {p.limites.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <div className="mt-6">
            <EnlaceFlecha href="/tiendas-online">Ver cómo hacemos tiendas online</EnlaceFlecha>
          </div>
        </div>
      </Seccion>

      <CierreOrientacion
        titulo="¿Tu empresa necesita algo así?"
        texto="Cuéntanos qué vendes y cómo recibes hoy los pedidos o las solicitudes. Partimos de ahí."
      />
    </>
  );
}
