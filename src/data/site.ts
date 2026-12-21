import type { NavLink } from "@/types";

export const site = {
  name: "Cristian Ibarra",
  tag: "Backend & Systems",
  status: "Disponible para proyectos",
  headline: "Construyo arquitecturas backend sólidas y productos que escalan.",
  subheadline:
    "Estudiante de Ingeniería en Informática enfocado en backend, APIs, automatización y liderazgo técnico. Basado en Rancagua, Chile.",
  email: "cris.ibarra211@gmail.com", // placeholder
  socials: {
    github: "https://github.com/WhosCris",
    linkedin: "https://www.linkedin.com/in/cristian-ibarra-a459bb22b/", // placeholder
    Instagram: "https://www.instagram.com/wh01scr1s/", // placeholder
    youtube: "https://www.youtube.com/@WhossCriss/featured", // placeholder
  },
  about: [
    "Priorizo código limpio y arquitecturas mantenibles: prefiero una solución simple que el equipo entienda y pueda evolucionar antes que una compleja que impresione. Cada decisión técnica la mido por su impacto en el negocio, no por la moda del momento.",
    "Como CTO y tech lead trabajo codo a codo con el equipo: defino estándares, reviso código, organizo el trabajo en Scrum/Kanban y me meto a implementar cuando hace falta. Me interesa tanto el producto como la infraestructura que lo sostiene.",
  ],
};

export const nav: NavLink[] = [
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Stack", href: "/#stack" },
  { label: "Experiencia", href: "/#experiencia" },
  { label: "Contacto", href: "#contacto" },
];
