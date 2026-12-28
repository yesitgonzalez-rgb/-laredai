import type { Metadata } from "next";
import { CapasSistema } from "@/components/desarrollo/CapasSistema";
import { PanelReservas } from "@/components/desarrollo/PanelReservas";
import { AlcanceServicio, type Alcance } from "@/components/secciones/AlcanceServicio";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { Comparacion, type Opcion } from "@/components/secciones/Comparacion";
import { CostosSeparados } from "@/components/secciones/CostosSeparados";
import { NotaIntegraciones } from "@/components/secciones/NotaIntegraciones";
import { Pasos } from "@/components/secciones/Pasos";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Seccion } from "@/components/secciones/Seccion";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";

export const metadata: Metadata = {
  title: "Aplicaciones y sistemas",
  description:
    "Sistemas de gestión, reservas, portales privados y aplicaciones web o móviles, desarrollados según el proceso de cada empresa.",
  alternates: { canonical: "/aplicaciones" },
};

const ALCANCES: Alcance[] = [
  {
    nombre: "Sistema de gestión",
    estado: "Implementable",
    cuando:
      "Cuando el proceso ya no cabe en hojas de cálculo y varias áreas necesitan trabajar con los mismos datos.",
    incluye: ["Usuarios y permisos", "Clientes, órdenes o inventario", "Reportes"],
  },
  {
    nombre: "Reservas y citas",
    estado: "Implementable",
    cuando: "Cuando coordinar horarios por chat ocupa demasiado tiempo y se cruzan las citas.",
    incluye: ["Disponibilidad y servicios", "Confirmación y cambios", "Recordatorios"],
  },
  {
    nombre: "Portal privado",
    estado: "Implementable",
    cuando:
      "Cuando clientes, proveedores o empleados deben hacer una tarea desde cualquier dispositivo.",
    incluye: ["Acceso personal", "Formularios y consultas", "Avisos por correo"],
  },
  {
    nombre: "Aplicación móvil",
    estado: "Implementable",
    cuando: "Cuando el uso es diario o hacen falta funciones propias del teléfono.",
    incluye: ["Diseño para el teléfono", "Notificaciones", "Publicación en las tiendas"],
  },
  {
    nombre: "Datos e integraciones",
    estado: "Implementable",
    cuando: "Cuando la información está repartida y ninguna herramienta la muestra completa.",
    incluye: ["Base de datos central", "Conexión con otras herramientas", "Paso de datos"],
  },
];

const FORMATOS: Opcion[] = [
  {
    titulo: "Aplicación web",
    texto: "Se abre en el navegador, en computador o celular. Suele ser el mejor punto de partida.",
    puntos: [
      "No hay que instalar nada",
      "Una sola versión para mantener",
      "Los cambios llegan a todos al mismo tiempo",
    ],
  },
  {
    titulo: "Aplicación móvil",
    texto: "Se instala en el teléfono. Conviene si se usa a diario, sin conexión o con la cámara.",
    puntos: [
      "Apple y Google revisan y aprueban la publicación",
      "Necesita cuentas de desarrollador de la empresa",
      "Hay que mantenerla al ritmo de cada sistema",
    ],
  },
];

const CAMINOS: Opcion[] = [
  {
    titulo: "Usar un programa existente",
    texto: "El proceso es común, como contabilidad o nómina.",
    cierre: "Ayudamos a elegirlo, configurarlo y conectarlo.",
  },
  {
    titulo: "Conectar lo que ya hay",
    texto: "Las herramientas funcionan, pero no se comunican.",
    cierre: "Construimos la integración y los reportes que faltan.",
  },
  {
    titulo: "Desarrollar a medida",
    texto: "El proceso es propio y adaptarse a otro programa cuesta más.",
    cierre: "Diseñamos y construimos el sistema por etapas.",
  },
];

const PROCESO = [
  {
    titulo: "Entender el proceso",
    texto: "Hablamos con quienes hacen el trabajo y acordamos qué entra en el alcance y qué no.",
  },
  {
    titulo: "Diseñar antes de programar",
    texto: "Mostramos las pantallas y el recorrido para corregir cuando todavía es sencillo.",
  },
  {
    titulo: "Construir por entregas",
    texto: "Cada entrega se puede abrir y revisar. No hay que esperar al final para ver avances.",
  },
  {
    titulo: "Probar con el equipo",
    texto: "Revisamos permisos, errores y casos poco frecuentes con las personas que lo usarán.",
  },
  {
    titulo: "Poner en marcha y mantener",
    texto: "Pasamos los datos, capacitamos al equipo y acordamos el soporte que necesite.",
  },
];

export default function Aplicaciones() {
  return (
    <>
      <PortadaInterior
        titulo="Aplicaciones y sistemas a la medida del proceso"
        texto="Construimos sistemas de gestión, reservas, portales y aplicaciones para que la información esté en un solo lugar y cada persona sepa qué sigue."
        acciones={<BotonOrientacion />}
        lateral={<PanelReservas />}
      />

      <Seccion>
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">Qué desarrollamos y cuándo conviene</h2>
          <p className="cuerpo text-gris">
            Se construyen para cada empresa. No son productos terminados ni paquetes cerrados.
          </p>
        </div>
        <AlcanceServicio alcances={ALCANCES} />
        <NotaIntegraciones className="mt-10" />
      </Seccion>

      <Seccion fondo="papel">
        <h2 className="titular titular-lg mb-12 max-w-3xl">¿En el navegador o en el teléfono?</h2>
        <Comparacion opciones={FORMATOS} />
      </Seccion>

      <Seccion fondo="noche">
        <div className="mb-12 grid gap-6 lg:mb-14 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="titular titular-lg">La pantalla es solo una de las cinco capas</h2>
          <p className="cuerpo text-niebla">
            Un sistema confiable se diseña completo. Elige una capa para ver qué contiene y qué hay
            que decidir.
          </p>
        </div>
        <CapasSistema />
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg mb-12 max-w-3xl">No todo necesita un desarrollo nuevo</h2>
        <Comparacion opciones={CAMINOS} />
      </Seccion>

      <Seccion fondo="papel">
        <h2 className="titular titular-lg mb-12 max-w-2xl">Cómo se construye</h2>
        <Pasos pasos={PROCESO} />
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg max-w-3xl">Qué se paga y a quién</h2>
        <p className="cuerpo mt-5 mb-10 max-w-2xl text-gris">
          La implementación tiene una cotización personalizada. El soporte se acuerda por contrato y
          los módulos nuevos se cotizan aparte.
        </p>
        <CostosSeparados
          honorarios="Diagnóstico detallado, diseño, programación, integraciones, pruebas, paso de datos, capacitación y soporte, según el alcance acordado."
          terceros="Servidores, bases de datos, correo, cuentas de Apple y Google, y licencias. Se informan por separado."
        />
      </Seccion>

      <CierreOrientacion
        titulo="Cuéntanos qué necesitas construir"
        texto="No hace falta llegar con un documento técnico. Basta con explicar cómo trabajan hoy y qué quieren cambiar."
      />
    </>
  );
}
