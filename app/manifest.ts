import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mana Jardin",
    short_name: "Mana Jardin",
    start_url: "/",
    display: "standalone",
    background_color: "#f1f4f2",
    theme_color: "#f1f4f2",
    icons: [
      { src: "/icons/mj-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/mj-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/mj-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
