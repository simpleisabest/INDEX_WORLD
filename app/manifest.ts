import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return {
    name: "INDEX WORLD™",
    short_name: "INDEX WORLD",
    description: "세상을 숫자로 보다. 세계 각국의 데이터를 탐색하는 글로벌 데이터 플랫폼.",
    id: `${basePath}/`,
    start_url: `${basePath}/`,
    scope: `${basePath}/`,
    // Android Chrome installs a standalone app (no address bar) only when display,
    // start_url, scope and both icon sizes are present and answer 200.
    display: "standalone",
    orientation: "any",
    background_color: "#f4f3ee",
    theme_color: "#f4f3ee",
    lang: "ko",
    icons: [
      {
        src: `${basePath}/icons/app-icon-192.png?v=20261219`,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `${basePath}/icons/app-icon-512.png?v=20261219`,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `${basePath}/icons/app-icon-maskable-192.png?v=20261219`,
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: `${basePath}/icons/app-icon-maskable-512.png?v=20261219`,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
