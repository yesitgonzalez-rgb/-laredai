import type { Metadata } from "next";
import Image from "next/image";
import { AlcanceServicio, type Alcance } from "@/components/secciones/AlcanceServicio";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { Comparacion, type Opcion } from "@/components/secciones/Comparacion";
import { CostosSeparados } from "@/components/secciones/CostosSeparados";
import { NotaIntegraciones } from "@/components/secciones/NotaIntegraciones";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Principios } from "@/components/secciones/Principios";
import { Seccion } from "@/components/secciones/Seccion";
import { Boton } from "@/components/ui/Boton";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { EnlaceFlecha } from "@/components/ui/EnlaceFlecha";
import { metadatos } from "@/lib/metadatos";

export const metadata: Metadata = metadatos({
  titulo: "Tiendas online con pedidos por WhatsApp",
  descripcion:
    "Tiendas con catálogo, buscador, carrito y pedidos por WhatsApp. Pagos en línea e inventario se implementan según cada proyecto.",
  ruta: "/tiendas-online",
});

const RECORRIDO = [
  { titulo: "Encontrar", texto: "Un catálogo por líneas y un buscador con sugerencias." },
  { titulo: "Orientarse", texto: "Un asistente guiado hace preguntas y lleva a la categoría. No usa IA." },
  { titulo: "Armar el pedido", texto: "El carrito reúne los productos y las cantidades." },
  { titulo: "Confirmar", texto: "El pedido llega escrito a WhatsApp y una persona lo confirma." },
];

const CIERRES: Opcion[] = [
  {
    titulo: "Pedido por WhatsApp",
    estado: "Disponible",
    texto: "El cliente envía el pedido y una persona confirma existencias, entrega y pago.",
    puntos: [
      "Conviene cuando la venta necesita asesoría",
      "Permite empezar sin contratar una pasarela",
      "Requiere que alguien responda a tiempo",
    ],
  },
  {
    titulo: "Pago en línea",
    estado: "Implementable",
    texto: "El cliente paga en la tienda con la pasarela que contrate la empresa.",
    puntos: [
      "Conviene con precios e inventario al día",
      "La pasarela aprueba la cuenta y cobra su comisión",
      "Requiere políticas de entrega, cambios y devoluciones",
    ],
  },
];

const ALCANCES: Alcance[] = [
  {
    nombre: "Catálogo y carrito",
    estado: "Disponible",
    cuando: "La base de la tienda: que el producto se encuentre y el pedido quede claro.",
    incluye: ["Categorías y fichas de producto", "Buscador", "Carrito y pedido por WhatsApp"],
  },
  {
    nombre: "Asistente guiado",
    estado: "Disponible",
    cuando: "Ayuda a elegir con preguntas y opciones definidas por la empresa.",
    incluye: ["Preguntas por necesidad", "Enlace a la categoría", "Paso a una persona"],
  },
  {
    nombre: "Pagos e inventario",
    estado: "Implementable",
    cuando: "Cuando el volumen de pedidos ya no permite confirmar cada uno a mano.",
    incluye: ["Pasarela de pagos", "Existencias actualizadas", "Estado del pedido"],
  },
  {
    nombre: "Conexión comercial",
    estado: "Implementable",
    cuando: "Cuando los datos de la tienda deben llegar a otras herramientas de la empresa.",
    incluye: ["Facturación", "CRM o registro de clientes", "Transportadoras"],
  },
];

const PREPARAR = [
  { titulo: "Productos", texto: "Nombre, descripción, presentación y precio de cada uno, revisados." },
  { titulo: "Fotografías", texto: "Imágenes propias o con permiso del fabricante, con buena luz y fondo limpio." },
  { titulo: "Condiciones", texto: "Zonas de entrega, tiempos, medios de pago, cambios y devoluciones." },
  { titulo: "Responsable", texto: "Una persona que atienda pedidos y mantenga la información al día." },
];

export default function TiendasOnline() {
  return (
    <>
      <PortadaInterior
        titulo="Tiendas que ayudan a encontrar y pedir"
        texto="Construimos tiendas con catálogo, buscador y carrito. Puedes empezar con pedidos por WhatsApp y agregar pagos en línea cuando la operación esté lista."
        acciones={
          <>
            <BotonOrientacion />
            <Boton href="https://www.tutiendadelasalud.com.co" variante="contorno">
              Ver una tienda publicada
            </Boton>
          </>
        }
        lateral={
          <figure>
            <div className="relative pr-6 pb-8">
              <Image
                src="/images/proyectos/tu-tienda-lineas.webp"
                alt="Líneas de producto de Tu Tienda de la Salud en computador"
                width={1420}
                height={900}
                sizes="(max-width: 1024px) 90vw, 40vw"
                loading="eager"
                className="h-auto w-full rounded-lg"
              />
              <Image
                src="/images/proyectos/tu-tienda-movil.webp"
                alt="Asistente guiado de la misma tienda en un celular"
                width={520}
                height={1040}
                sizes="180px"
                loading="eager"
                className="absolute right-0 bottom-0 h-auto w-[27%] rounded-lg border-4 border-noche"
              />
            </div>
            <figcaption className="mt-3 text-sm text-niebla">
              Pantallas reales de Tu Tienda de la Salud, proyecto propio de RED AI.
            </figcaption>
          </figure>
        }
      />

      <Seccion fondo="azul" className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="titular titular-lg">El recorrido de una tienda que ya funciona</h2>
          <ol className="mt-8 border-t border-linea">
            {RECORRIDO.map((r) => (
              <li
                key={r.titulo}
                className="grid gap-x-6 gap-y-1 border-b border-linea py-5 sm:grid-cols-[10rem_1fr]"
              >
                <h3 className="text-lg font-bold text-cian">{r.titulo}</h3>
                <p className="cuerpo text-niebla">{r.texto}</p>
              </li>
            ))}
          </ol>
        </div>
        <figure>
          <Image
            src="/images/proyectos/tu-tienda-busqueda.webp"
            alt="Buscador de Tu Tienda de la Salud con sugerencias como colágeno, cocina y mascotas"
            width={820}
            height={560}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-4 text-sm text-niebla">
            Buscador de Tu Tienda de la Salud. La tienda no tiene pagos en línea.
          </figcaption>
        </figure>
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg mb-12 max-w-2xl">Dos formas de cerrar la venta</h2>
        <Comparacion opciones={CIERRES} />
      </Seccion>

      <Seccion fondo="papel">
        <h2 className="titular titular-lg mb-12 max-w-2xl">Qué puede incluir tu tienda</h2>
        <AlcanceServicio alcances={ALCANCES} />
        <NotaIntegraciones className="mt-10" />
        <div className="mt-6">
          <EnlaceFlecha href="/inteligencia-artificial#diferencias">
            Asistente guiado y agente de IA: en qué se diferencian
          </EnlaceFlecha>
        </div>
      </Seccion>

      <Seccion>
        <Principios titulo="Qué conviene tener listo" principios={PREPARAR} />
      </Seccion>

      <Seccion fondo="papel">
        <h2 className="titular titular-lg max-w-3xl">Qué se paga y a quién</h2>
        <p className="cuerpo mt-5 mb-10 max-w-2xl text-gris">
          La cotización depende de la cantidad de productos, las integraciones y quién prepara el
          contenido.
        </p>
        <CostosSeparados
          fondo="blanco"
          honorarios="Diseño, desarrollo, carga inicial acordada, integraciones, pruebas y soporte, según el alcance."
          terceros="Dominio, hosting, comisiones de la pasarela, envíos, licencias y publicidad. Se informan por separado."
        />
      </Seccion>

      <CierreOrientacion
        titulo="Cuéntanos qué vendes y cómo recibes pedidos hoy"
        texto="Con eso podemos decirte si conviene empezar por WhatsApp, agregar pagos en línea o mejorar la tienda que ya tienes."
      />
    </>
  );
}
