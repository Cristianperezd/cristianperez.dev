export const site = {
  name: "Cristian Pérez Díaz",
  role: "Embedded software engineer",
  location: "Barcelona",
  links: [
    { label: "GitHub", href: "https://github.com/Cristianperezd" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/cristianperezdiaz" },
  ],
};

export const experience = [
  {
    from: "2026",
    to: "now",
    role: "Embedded Software Engineer",
    company: "Radiantis",
    note: "Firmware and control software for laser and optical instruments. Leading the redesign of an embedded control system on STM32 and FreeRTOS.",
  },
  {
    from: "2023",
    to: "2026",
    role: "Embedded Software Developer",
    company: "SCHUNK",
    note: "Firmware for industrial devices on STM32 and netX90. Bootloaders with signed updates (SHA-256, RSA-PSS), PROFINET and EtherNet/IP, a port from TI C2000 to STM32H7.",
  },
  {
    from: "2023",
    to: "2023",
    role: "Software Developer",
    company: "Nadico",
    note: "Python automation and Grafana dashboards on Elasticsearch, after a short internship building SharePoint sites.",
  },
];

export const education = {
  degree: "BSc Computer Engineering, software specialization",
  school: "Universitat Autònoma de Barcelona",
  years: "2019 – 2023",
};

export const toolbox = [
  { label: "Languages", items: "C, C++, Python, Rust, Bash, SQL" },
  { label: "Targets", items: "STM32, ARM Cortex-M, netX90, FreeRTOS, embedded Linux" },
  { label: "Buses", items: "SPI, I²C, UART, CAN, USB, Ethernet, PROFINET, EtherNet/IP" },
  { label: "Bench", items: "J-Link, GDB, Git, GitLab, Azure DevOps" },
];

// Newest first. Add a line whenever the site changes in a way worth noting.
export const revisions = [
  { rev: "1.0", date: "2026-12-11", note: "First release." },
];
