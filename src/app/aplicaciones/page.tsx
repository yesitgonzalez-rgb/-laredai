import type { Metadata } from "next";
import { CapasSistema } from "@/components/desarrollo/CapasSistema";
import { TelefonoEjemplo } from "@/components/desarrollo/TelefonoEjemplo";
import { AlcanceServicio, type Alcance } from "@/components/secciones/AlcanceServicio";
import { CierreOrientacion } from "@/components/secciones/CierreOrientacion";
import { Comparacion, type Opcion } from "@/components/secciones/Comparacion";
import { CostosSeparados } from "@/components/secciones/CostosSeparados";
import { NotaIntegraciones } from "@/components/secciones/NotaIntegraciones";
import { Pasos } from "@/components/secciones/Pasos";
import { PortadaInterior } from "@/components/secciones/PortadaInterior";
import { Seccion } from "@/components/secciones/Seccion";
import { BotonOrientacion } from "@/components/ui/BotonOrientacion";
import { EtiquetaEstado } from "@/components/ui/EtiquetaEstado";
import { SITE } from "@/lib/site";

const DESCRIPCION =
  "Apps móviles para Android y iPhone, plataformas web y sistemas de gestión a la medida de cada empresa, según evaluación y alcance.";

export const metadata: Metadata = {
  title: "Apps y sistemas",
  description: DESCRIPCION,
  alternates: { canonical: "/aplicaciones" },
  openGraph: {
    title: "Apps y sistemas a la medida de tu empresa | RED AI",
    description: DESCRIPCION,
    url: "/aplicaciones",
    siteName: SITE.nombre,
    locale: "es_CO",
    type: "website",
  },
};

const ALCANCES: Alcance[] = [
  {
    nombre: "App móvil",
    estado: "Implementable",
    cuando:
      "Cuando tus clientes o tu equipo la usarán a menudo, o hacen falta la cámara, la ubicación o los avisos del teléfono.",
    incluye: ["Diseño para Android y iPhone", "Notificaciones", "Preparación y envío a las tiendas"],
  },
  {
    nombre: "Plataforma web",
    estado: "Implementable",
    cuando:
      "Cuando ofreces un servicio en línea y tus usuarios deben entrar desde el navegador, sin instalar nada.",
    incluye: ["Uso en computador y celular", "Varios tipos de usuario", "Módulos por etapas"],
  },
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
    nombre: "Datos e integraciones",
    estado: "Implementable",
    cuando: "Cuando la información está repartida y ninguna herramienta la muestra completa.",
    incluye: ["Base de datos central", "Conexión con otras herramientas", "Paso de datos"],
  },
];

const TELEFONOS: Opcion[] = [
  {
    titulo: "Android",
    texto: "Se publica en Google Play y funciona en teléfonos de muchas marcas y tamaños.",
    puntos: [
      "Se define qué versiones y pantallas debe cubrir",
      "La cuenta de Google Play tiene un pago único",
      "Google revisa la app antes de publicarla",
    ],
  },
  {
    titulo: "iPhone",
    texto: "Se publica en la App Store, la tienda de Apple.",
    puntos: [
      "Se define desde qué versión debe funcionar",
      "La cuenta de Apple se renueva cada año",
      "Apple revisa la app y cada actualización",
    ],
  },
  {
    titulo: "Los dos",
    texto: "A veces se comparte parte del trabajo. Depende de las funciones y del uso que haga de cada teléfono.",
    puntos: [
      "Los teléfonos de prueba se acuerdan en el alcance",
      "Cada tienda tiene su propio envío y revisión",
      "Se puede empezar por uno y sumar el otro",
    ],
  },
];

const FORMATOS: Opcion[] = [
  {
    titulo: "App móvil",
    texto: "Se instala en el teléfono. Conviene si se usa a diario, sin conexión o con la cámara.",
    puntos: [
      "Queda a mano en la pantalla del teléfono",
      "Puede enviar avisos y usar funciones del equipo",
      "Hay que mantenerla al ritmo de Android y iPhone",
    ],
  },
  {
    titulo: "Plataforma web",
    texto: "Se abre en el navegador, en computador o celular. Suele ser la forma más sencilla de empezar.",
    puntos: [
      "No hay que instalar nada",
      "Una sola versión para mantener",
      "Los cambios llegan a todos al mismo tiempo",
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
        titulo="Apps y sistemas a la medida de tu empresa"
        texto="Desarrollamos apps móviles para Android y iPhone, y también plataformas web, sistemas de gestión, reservas y portales. Cada proyecto parte de lo que necesitan tus clientes y tu equipo."
        acciones={
          <div className="flex w-full flex-col gap-6 sm:items-start">
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-niebla">
              <EtiquetaEstado estado="Implementable" oscuro />
              Se puede desarrollar, según evaluación y alcance.
            </p>
            <BotonOrientacion />
          </div>
        }
        lateral={<TelefonoEjemplo />}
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
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">Tu app para Android y iPhone</h2>
          <p className="cuerpo text-gris">
            Las cuentas de las tiendas quedan a nombre de tu empresa. Google y Apple deciden si
            aprueban la publicación.
          </p>
        </div>
        <Comparacion opciones={TELEFONOS} />
      </Seccion>

      <Seccion>
        <h2 className="titular titular-lg mb-12 max-w-3xl">¿App móvil o plataforma web?</h2>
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
        <div className="mb-12 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="titular titular-lg max-w-2xl">Cómo se construye</h2>
          <p className="cuerpo text-gris">
            RED AI lidera y coordina el proyecto. Si hace falta, participan especialistas aliados, y
            la cotización lo indica.
          </p>
        </div>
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
