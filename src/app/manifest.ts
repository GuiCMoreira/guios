import type { MetadataRoute } from "next";

// PWA: o GuiOS pode ser instalado como app de verdade. 😎
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GuiOS | Guilherme Moreira",
    short_name: "GuiOS",
    description:
      "Portfólio de Guilherme Moreira, desenvolvedor web fullstack, com um sistema operacional interativo.",
    start_url: "/",
    display: "standalone",
    background_color: "#07080c",
    theme_color: "#07080c",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
