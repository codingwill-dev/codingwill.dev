export type Locale = "en" | "es";
export type Theme = "dark" | "light";
export type StationId = "about" | "projects" | "writing" | "contact";

export interface LocalizedText {
  en: string;
  es: string;
}

export interface StationMeta {
  id: StationId;
  code: string;
  label: LocalizedText;
  shortDesc: LocalizedText;
  position: [number, number, number];
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  status: LocalizedText;
  summary: LocalizedText;
  stack: string[];
  url?: string;
  repo?: string;
}

export interface WritingItem {
  title: LocalizedText;
  summary: LocalizedText;
  url: string;
  tag: string;
}

export const DEFAULT_CAMERA = {
  position: [8.8, 6.6, 9.4] as [number, number, number],
  target: [0, 0.55, 0] as [number, number, number],
};

export const STATIONS: StationMeta[] = [
  {
    id: "about",
    code: "MOD-01",
    label: { en: "Identity & Philosophy", es: "Identidad y Filosofía" },
    shortDesc: {
      en: "Mechanical engineering to deterministic software",
      es: "De ingeniería mecánica a software determinista",
    },
    position: [-2.4, 0, -1.2],
    cameraPos: [-0.2, 2.5, 2.2],
    cameraTarget: [-2.4, 1.0, -1.2],
  },
  {
    id: "projects",
    code: "MOD-02",
    label: { en: "Projects & Systems", es: "Proyectos y Sistemas" },
    shortDesc: {
      en: "Products, ventures & business workflows",
      es: "Productos, emprendimientos y flujos de negocio",
    },
    position: [2.2, 0, -1.4],
    cameraPos: [0.4, 2.5, 2.1],
    cameraTarget: [2.2, 1.05, -1.4],
  },
  {
    id: "writing",
    code: "MOD-03",
    label: { en: "Field Notes & Blog", es: "Bitácora y Blog" },
    shortDesc: {
      en: "Deterministic AI engineering at blog.codingwill.dev",
      es: "Ingeniería de IA determinista en blog.codingwill.dev",
    },
    position: [-2.1, 0, 2.0],
    cameraPos: [0.2, 2.6, 5.0],
    cameraTarget: [-2.1, 0.75, 2.0],
  },
  {
    id: "contact",
    code: "MOD-04",
    label: { en: "Signal & Contact", es: "Señal y Contacto" },
    shortDesc: {
      en: "Direct channels & links",
      es: "Canales directos y enlaces",
    },
    position: [2.3, 0, 1.9],
    cameraPos: [0.3, 2.5, 4.9],
    cameraTarget: [2.3, 0.95, 1.9],
  },
];

export const PORTFOLIO = {
  brand: {
    name: "Will",
    handle: "@codingwill-dev",
    domain: "codingwill.dev",
    tagline: {
      en: "Mechanical Engineer → Entrepreneur → Deterministic AI & Software Builder",
      es: "Ingeniero Mecánico → Emprendedor → Constructor de Software e IA Determinista",
    },
    hint: {
      en: "Drag to orbit · Click any CAD module to inspect",
      es: "Arrastra para orbitar · Clic en un módulo CAD para inspeccionar",
    },
    resetView: {
      en: "Overview",
      es: "Vista general",
    },
  },
  about: {
    headline: {
      en: "Turning mental models into reliable machines.",
      es: "Convertir ideas de la mente en máquinas confiables.",
    },
    paragraphs: {
      en: [
        "I trained as a mechanical engineer, working in serial production and industrial maintenance — environments where tolerances, repeatability, and uptime are non-negotiable.",
        "As an entrepreneur, I moved into software development and now build software for a living. What draws me to both mechanical and software engineering is the same craft: extracting an idea from your head and making it real for the world.",
        "I don't like using AI the traditional black-box way. I design deterministic, reliable AI workflows with strict contracts and clear control flow, adapted to the real operational needs of different businesses.",
      ],
      es: [
        "Soy ingeniero mecánico de formación, con experiencia en producción en serie y mantenimiento industrial — entornos donde las tolerancias, la repetibilidad y la confiabilidad no se negocian.",
        "Como emprendedor di el salto al desarrollo de software y hoy vivo de construirlo. Lo que me apasiona de ambas ingenierías es lo mismo: extraer las ideas de la mente y materializarlas para mostrarlas al mundo.",
        "No me gusta trabajar con la IA de la forma tradicional tipo caja negra. Pienso y construyo soluciones donde la IA opera de forma determinista y confiable, adaptada a los flujos de trabajo reales de distintos negocios.",
      ],
    },
    pillars: [
      {
        code: "01",
        title: { en: "Industrial Discipline", es: "Disciplina Industrial" },
        desc: {
          en: "Serial production & maintenance mindset: predictable systems, observable failures, zero magic.",
          es: "Mentalidad de producción en serie y mantenimiento: sistemas predecibles, fallos observables, cero magia.",
        },
      },
      {
        code: "02",
        title: { en: "Deterministic AI", es: "IA Determinista" },
        desc: {
          en: "Strict schemas, bounded LLM steps, and verifiable pipelines built for real business workflows.",
          es: "Esquemas estrictos, pasos acotados de LLM y flujos verificables para procesos reales de negocio.",
        },
      },
      {
        code: "03",
        title: { en: "Entrepreneurial Craft", es: "Oficio Emprendedor" },
        desc: {
          en: "From rough concept to deployed product — shipping software that solves concrete problems.",
          es: "De concepto en la mente a producto en producción — software que resuelve problemas concretos.",
        },
      },
    ],
    stack: [
      "TypeScript",
      "Ruby on Rails",
      "Rust",
      "Python",
      "Go",
      "Bun",
      "Astro",
      "React / Three.js",
      "PostgreSQL",
      "Google Cloud Platform",
      "Cloudflare",
      "Docker",
    ],
  },
  projects: {
    intro: {
      en: "Selected systems, hardware bridges, and interactive builds. Structured as modular specs.",
      es: "Sistemas, puentes de hardware y construcciones interactivas seleccionadas. Estructuradas como fichas técnicas.",
    },
    items: [
      {
        id: "voice-assistant",
        code: "PRJ-01",
        name: "Voice Assistant Runtime",
        status: { en: "Private / Active", es: "Privado / Activo" },
        summary: {
          en: "Deterministic conversational voice and task runtime that decouples a business-agnostic LiveKit WebRTC & multi-turn DSL core from pluggable business domain satellites over gRPC (clients, inventory, quotes).",
          es: "Runtime determinista de voz y tareas que desacopla un núcleo inmutable (LiveKit WebRTC + DSL multi-turno) de satélites de negocio conectables por gRPC (clientes, inventario y cotizaciones).",
        },
        stack: [
          "Bun",
          "NestJS",
          "gRPC",
          "LiveKit",
          "PostgreSQL",
          "Redis",
          "React",
        ],
      },
      {
        id: "retro-bench",
        code: "PRJ-02",
        name: "RetroBench",
        status: { en: "Playable Demo · Live", es: "Demo Jugable · En línea" },
        summary: {
          en: "3D deductive disassembly and mechanical repair prototype. Separates a pure dependency-graph & emergent failure simulation core (SLR camera) from React Three Fiber, featuring X-Ray mode, threaded screw physics, and Web Audio synthesis.",
          es: "Prototipo 3D de desensamble deductivo y reparación mecánica. Separa un núcleo puro de grafo de dependencias y fallos físicos emergentes (cámara SLR) de React Three Fiber, con vista Rayos X, rosca de tornillos y síntesis Web Audio.",
        },
        stack: ["TypeScript", "React Three Fiber", "Three.js", "Bun", "Web Audio"],
        url: "https://retrobench.codingwill.dev",
        repo: "https://github.com/codingwill-dev/retro-bench",
      },
      {
        id: "switch2d",
        code: "PRJ-03",
        name: "switch2d",
        status: { en: "Open Source · GPL-3.0", es: "Open Source · GPL-3.0" },
        summary: {
          en: "High-performance Linux userspace Bluetooth Low Energy bridge and virtual gamepad daemon for Nintendo Switch 2 controllers. Bypasses BlueZ GATT for gaming stability, supports combined Joy-Con 2, rumble, and DSU/cemuhook gyro without root.",
          es: "Puente BLE en espacio de usuario y daemon de gamepad virtual en Linux para controles Nintendo Switch 2. Evita el stack BlueZ GATT para estabilidad en juego, soporta Joy-Con 2 combinados, vibración y giroscopio DSU/cemuhook sin root.",
        },
        stack: ["Rust", "Linux", "BLE", "uinput", "DSU"],
        repo: "https://github.com/williamrolando88/switch2d",
      },
      {
        id: "codingwill-hub",
        code: "PRJ-04",
        name: "codingwill.dev",
        status: { en: "Live", es: "En línea" },
        summary: {
          en: "Personal engineering monorepo pairing this interactive holographic CAD portfolio in React Three Fiber with blog.codingwill.dev, a technical publication on deterministic AI engineering.",
          es: "Monorepo personal de ingeniería que une este portafolio CAD holográfico en React Three Fiber con blog.codingwill.dev, publicación técnica sobre ingeniería de IA determinista.",
        },
        stack: ["Astro", "React Three Fiber", "Tailwind v4", "Cloudflare"],
        url: "https://blog.codingwill.dev",
        repo: "https://github.com/codingwill-dev",
      },
    ] satisfies ProjectItem[],
  },
  writing: {
    intro: {
      en: "Architecture patterns, strict contracts, and control flow for taking LLMs to production without breaking your systems.",
      es: "Patrones de arquitectura, contratos estrictos y control de flujo para llevar LLMs a producción sin romper tus sistemas.",
    },
    blogUrl: "https://blog.codingwill.dev",
    cta: {
      en: "Open blog.codingwill.dev",
      es: "Abrir blog.codingwill.dev",
    },
    featured: [
      {
        title: {
          en: "Hybrid Deterministic Architecture",
          es: "Arquitectura Híbrida Determinista",
        },
        summary: {
          en: "Separating probabilistic reasoning from deterministic state transitions so AI behaves like a reliable component.",
          es: "Separar el razonamiento probabilístico de las transiciones de estado deterministas para que la IA se comporte como un componente confiable.",
        },
        url: "https://blog.codingwill.dev",
        tag: "Architecture",
      },
    ] satisfies WritingItem[],
  },
  contact: {
    intro: {
      en: "Always open to exchanging ideas on deterministic AI, engineering systems, and building real products.",
      es: "Siempre abierto a intercambiar ideas sobre IA determinista, sistemas de ingeniería y construcción de productos reales.",
    },
    channels: [
      {
        label: "Email",
        value: "hola@codingwill.dev",
        href: "mailto:hola@codingwill.dev",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/william-morales-palma",
        href: "https://www.linkedin.com/in/william-morales-palma/",
      },
      {
        label: "GitHub (Personal)",
        value: "github.com/williamrolando88",
        href: "https://github.com/williamrolando88",
      },
      {
        label: "GitHub (Org)",
        value: "github.com/codingwill-dev",
        href: "https://github.com/codingwill-dev",
      },
      {
        label: "Blog",
        value: "blog.codingwill.dev",
        href: "https://blog.codingwill.dev",
      },
    ],
  },
} as const;
