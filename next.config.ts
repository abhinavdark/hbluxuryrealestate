import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [64, 96, 128, 256, 384, 512],
    qualities: [72, 80, 88],
  },
  async redirects() {
    return [
      { source: "/imoveis", destination: "/pt/properties", permanent: true },
      { source: "/servicos", destination: "/pt/services", permanent: true },
      { source: "/contactos", destination: "/pt/contact", permanent: true },
      { source: "/quem-somos", destination: "/pt/about", permanent: true },
      { source: "/en-gb", destination: "/en", permanent: true },
      { source: "/en-gb/properties", destination: "/en/properties", permanent: true },
      { source: "/en-gb/services", destination: "/en/services", permanent: true },
      { source: "/en-gb/about-us", destination: "/en/about", permanent: true },
      { source: "/en-gb/contacts", destination: "/en/contact", permanent: true },
      { source: "/en-gb/list-a-property", destination: "/en/sell", permanent: true },
      { source: "/fr-fr", destination: "/fr", permanent: true },
      { source: "/fr-fr/services", destination: "/fr/services", permanent: true },
      { source: "/fr-fr/contacts", destination: "/fr/contact", permanent: true },
      { source: "/es-es", destination: "/es", permanent: true },
      { source: "/es-es/services", destination: "/es/services", permanent: true },
      { source: "/es-es/contacts", destination: "/es/contact", permanent: true },
    ];
  },
};

export default nextConfig;
