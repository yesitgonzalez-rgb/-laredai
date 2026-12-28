import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Script from "next/script";
import { Encabezado } from "@/components/layout/Encabezado";
import { PiePagina } from "@/components/layout/PiePagina";
import { REDES, SITE } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "RED AI | Tecnología, creatividad e inteligencia para empresas",
    template: "%s | RED AI",
  },
  description: SITE.descripcion,
  openGraph: {
    title: `RED AI | ${SITE.lema}`,
    description: SITE.descripcion,
    siteName: SITE.nombre,
    locale: "es_CO",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

const DATOS_EMPRESA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.nombre,
  alternateName: "La Red AI",
  url: SITE.url,
  slogan: SITE.lema,
  description: SITE.descripcion,
  telephone: "+573203358826",
  email: "yesitgonzalez@gmail.com",
  founder: { "@type": "Person", name: "Yesit González Pedraza" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bogotá",
    addressCountry: "CO",
  },
  areaServed: ["Bogotá", "Colombia", "Latinoamérica"],
  sameAs: REDES.map((r) => r.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={archivo.variable} data-scroll-behavior="smooth">
      <body className="antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold"
        >
          Saltar al contenido
        </a>
        <Encabezado />
        <main id="contenido">{children}</main>
        <PiePagina />
        <Script
          src="https://forja-starter-ff6dac.yesitgonzalez.workers.dev/widget.js"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(DATOS_EMPRESA) }}
        />
      </body>
    </html>
  );
}
