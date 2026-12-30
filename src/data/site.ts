export const languages = ["en", "es"] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = "en";

export const site = {
  name: "Cristian Pérez Díaz",
  links: [
    { label: "GitHub", href: "https://github.com/Cristianperezd" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/cristianperezdiaz" },
  ],
};

/** "/projects/x/" -> "/es/projects/x/" for Spanish, unchanged for English. */
export function localePath(lang: Lang, path: string) {
  return lang === defaultLang ? path : `/${lang}${path}`;
}

/** Strips the language prefix: "/es/projects/x/" -> "/projects/x/". */
export function basePath(pathname: string) {
  const m = pathname.match(/^\/(es)(\/.*)?$/);
  return m ? m[2] || "/" : pathname;
}

export const ui = {
  en: {
    role: "Embedded software engineer",
    description: "Cristian Pérez Díaz, embedded software engineer in Barcelona.",
    lede: [
      "I write firmware for laser and optical instruments at Radiantis. Before that, bootloaders, signed firmware updates and industrial Ethernet at SCHUNK.",
      "I also build and maintain open-source desktop tools in Rust.",
    ],
    sections: { projects: "Projects", lab: "Small things", work: "Work", toolbox: "Toolbox", revisions: "Revision history" },
    revCols: ["Rev", "Date", "Change"],
    now: "now",
    allProjects: "All projects",
    meta: { year: "Year", stack: "Stack", source: "Source" },
    colophon: "Static HTML, built with Astro, served by Cloudflare. Set in Public Sans and IBM Plex Mono.",
    source: "Source",
    theme: { light: "Light", dark: "Dark", label: "Color theme" },
    langLabel: "Language",
    location: "Barcelona, Spain",
    entries: (n: number) => `${String(n).padStart(2, "0")} ${n === 1 ? "entry" : "entries"}`,
    fig: {
      pinout: "Pinout, top view. Not to scale.",
      timing: "Timing diagram. A high level means active.",
    },
    notFound: { title: "Not found", heading: "Nothing at this address.", body: "The page may have moved.", back: "Back to the start" },
    experience: [
      {
        years: "2026–now",
        role: "Embedded Software Engineer",
        company: "Radiantis",
        note: "Firmware and control software for laser and optical instruments. Leading the redesign of an embedded control system on STM32 and FreeRTOS.",
      },
      {
        years: "2023–2026",
        role: "Embedded Software Developer",
        company: "SCHUNK",
        note: "Firmware for industrial devices on STM32 and netX90. Bootloaders with signed updates (SHA-256, RSA-PSS), PROFINET and EtherNet/IP, a port from TI C2000 to STM32H7.",
      },
      {
        years: "2023",
        role: "Software Developer",
        company: "Nadico",
        note: "Python automation and Grafana dashboards on Elasticsearch, after a short internship building SharePoint sites.",
      },
    ],
    education: {
      years: "2019–2023",
      degree: "BSc Computer Engineering, software specialization",
      school: "Universitat Autònoma de Barcelona",
    },
    toolbox: [
      { label: "Languages", items: "C, C++, Python, Rust, Bash, SQL" },
      { label: "Targets", items: "STM32, ARM Cortex-M, netX90, FreeRTOS, embedded Linux" },
      { label: "Buses", items: "SPI, I²C, UART, CAN, USB, Ethernet, PROFINET, EtherNet/IP" },
      { label: "Bench", items: "J-Link, GDB, Git, GitLab, Azure DevOps" },
    ],
  },
  es: {
    role: "Ingeniero de software embebido",
    description: "Cristian Pérez Díaz, ingeniero de software embebido en Barcelona.",
    lede: [
      "Escribo firmware para instrumentos láser y ópticos en Radiantis. Antes, bootloaders, actualizaciones de firmware firmadas y Ethernet industrial en SCHUNK.",
      "También desarrollo y mantengo herramientas de escritorio de código abierto en Rust.",
    ],
    sections: { projects: "Proyectos", lab: "Cosas pequeñas", work: "Experiencia", toolbox: "Herramientas", revisions: "Historial de revisiones" },
    revCols: ["Rev", "Fecha", "Cambio"],
    now: "actual",
    allProjects: "Todos los proyectos",
    meta: { year: "Año", stack: "Tecnologías", source: "Código" },
    colophon: "HTML estático, hecho con Astro y servido por Cloudflare. Tipografías Public Sans e IBM Plex Mono.",
    source: "Código fuente",
    theme: { light: "Claro", dark: "Oscuro", label: "Tema de color" },
    langLabel: "Idioma",
    location: "Barcelona, España",
    entries: (n: number) => `${String(n).padStart(2, "0")} ${n === 1 ? "entrada" : "entradas"}`,
    fig: {
      pinout: "Patillaje, vista superior. Sin escala.",
      timing: "Diagrama de tiempos. Nivel alto significa activo.",
    },
    notFound: { title: "No encontrado", heading: "No hay nada en esta dirección.", body: "Puede que la página se haya movido.", back: "Volver al inicio" },
    experience: [
      {
        years: "2026–actual",
        role: "Ingeniero de software embebido",
        company: "Radiantis",
        note: "Firmware y software de control para instrumentos láser y ópticos. Lidero el rediseño de un sistema de control embebido sobre STM32 y FreeRTOS.",
      },
      {
        years: "2023–2026",
        role: "Desarrollador de software embebido",
        company: "SCHUNK",
        note: "Firmware para dispositivos industriales sobre STM32 y netX90. Bootloaders con actualizaciones firmadas (SHA-256, RSA-PSS), PROFINET y EtherNet/IP, y una migración de TI C2000 a STM32H7.",
      },
      {
        years: "2023",
        role: "Desarrollador de software",
        company: "Nadico",
        note: "Automatización con Python y dashboards de Grafana sobre Elasticsearch, después de unas prácticas cortas haciendo sitios de SharePoint.",
      },
    ],
    education: {
      years: "2019–2023",
      degree: "Grado en Ingeniería Informática, mención en Ingeniería del Software",
      school: "Universitat Autònoma de Barcelona",
    },
    toolbox: [
      { label: "Lenguajes", items: "C, C++, Python, Rust, Bash, SQL" },
      { label: "Plataformas", items: "STM32, ARM Cortex-M, netX90, FreeRTOS, Linux embebido" },
      { label: "Buses", items: "SPI, I²C, UART, CAN, USB, Ethernet, PROFINET, EtherNet/IP" },
      { label: "Banco", items: "J-Link, GDB, Git, GitLab, Azure DevOps" },
    ],
  },
} satisfies Record<Lang, unknown>;

/** Lanes of the timing diagram (Fig. 2). Dates are "YYYY-MM"; end null means ongoing. */
export const timeline = {
  from: "2019-01",
  to: "2027-06",
  lanes: [
    { label: "UAB", start: "2019-09", end: "2023-06" },
    { label: "Nadico", start: "2023-07", end: "2023-10" },
    { label: "SCHUNK", start: "2023-10", end: "2026-04" },
    { label: "Radiantis", start: "2026-04", end: null },
  ],
};

/** Pins of the chip drawing (Fig. 1): left side top to bottom, right side top to bottom. */
export const pinout = {
  left: ["C", "C++", "Python", "Rust", "Bash", "SQL"],
  right: ["STM32", "FreeRTOS", "CAN", "SPI", "I²C", "USB"],
};

// Newest first. Add a line whenever the site changes in a way worth noting.
export const revisions = [
  { rev: "1.5", date: "2026-12-30", note: { en: "New section for small things: a music quiz and a bingo.", es: "Nueva sección de cosas pequeñas: un juego musical y un bingo." } },
  { rev: "1.4", date: "2026-12-25", note: { en: "Snake updated: Safe A* agent, new results and the new browser version.", es: "Snake actualizado: agente Safe A*, resultados nuevos y la nueva versión web." } },
  { rev: "1.3", date: "2026-12-21", note: { en: "Pulsepad added. REM83 LED updated with profiles and a new screenshot.", es: "Añadido Pulsepad. REM83 LED actualizado con perfiles y una captura nueva." } },
  { rev: "1.2", date: "2026-12-11", note: { en: "Pinout and timing diagrams. Numbered figures for every project.", es: "Diagramas de patillaje y de tiempos. Figuras numeradas en todos los proyectos." } },
  { rev: "1.1", date: "2026-12-11", note: { en: "Light and dark themes. Spanish version.", es: "Temas claro y oscuro. Versión en español." } },
  { rev: "1.0", date: "2026-12-11", note: { en: "First release.", es: "Primera versión." } },
];
