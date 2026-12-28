import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Rutas de las primeras etapas del rediseño, ya reemplazadas. */
  async redirects() {
    return [
      { source: "/agentes-ia", destination: "/inteligencia-artificial", permanent: false },
      { source: "/desarrollo", destination: "/desarrollo-web", permanent: false },
    ];
  },
};

export default nextConfig;
