import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://blog.codingwill.dev/",
    title: "codingwill.dev",
    description:
      "Ingeniería de IA Determinista. Patrones de arquitectura, contratos estrictos y control de flujo para llevar LLMs a producción sin romper tus sistemas.",
    author: "codingwill",
    profile: "https://blog.codingwill.dev/about/",
    ogImage: "default-og.jpg",
    lang: "es",
    timezone: "UTC",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/codingwill-dev" },
    { name: "mail", url: "mailto:hola@codingwill.dev" },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "mail", url: "mailto:?subject=Mira%20este%20art%C3%ADculo&body=" },
  ],
});
