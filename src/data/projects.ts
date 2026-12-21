import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "tucarta3d",
    title: "TuCarta3D",
    role: "Co-founder, CTO & Backend Dev",
    url: "https://tucarta3d.cl",
    summary: {
      problem:
        "Los restaurantes no tienen una forma accesible de mostrar sus platos de manera realista antes de pedir.",
      solution:
        "SaaS de menú interactivo 3D con realidad aumentada (WebXR) que se abre desde un QR, sin instalar apps.",
    },
    stack: ["Next.js", "TypeScript", "MongoDB", "Three.js", "WebXR", "Vercel"],
    decisions: [
      {
        title: "WebXR sobre app nativa",
        detail:
          "Cero fricción para el comensal: escanea y ve el plato. Se sacrifica algo de soporte en dispositivos antiguos.",
      },
      {
        title: "MongoDB para el catálogo",
        detail:
          "Los menús cambian de forma y tamaño por restaurante; un modelo de documentos evita migraciones constantes.",
      },
      {
        title: "Vercel + Next.js",
        detail:
          "Despliegue simple y SSR/ISR para que el menú cargue rápido incluso con mala señal.",
      },
    ],
  },
  /*
  {
    slug: "aguacoop-api",
    title: "Aguacoop API",
    role: "Backend Developer (Práctica)",
    summary: {
      problem:
        "La gestión de fallas y el filtrado de boletas se hacía de forma manual y sin control de acceso claro.",
      solution:
        "API REST con validación estricta de entrada y permisos por rol para gestionar fallas y consultar boletas.",
    },
    stack: ["Next.js API Routes", "Prisma", "MySQL", "TypeScript"],
    decisions: [
      {
        title: "Validación en el borde",
        detail:
          "Todo input se valida antes de llegar a la lógica de negocio; la API rechaza lo inválido con errores consistentes.",
      },
      {
        title: "Permisos basados en roles",
        detail:
          "Autorización centralizada por rol, no repartida por endpoint, para que agregar roles no implique reescribir rutas.",
      },
      {
        title: "Prisma como capa de datos",
        detail:
          "Tipado de punta a punta con TypeScript y migraciones versionadas sobre MySQL.",
      },
    ],
  },
  */
  {
    slug: "workflow-tools",
    title: "Automated Workflow & Monitoring Tools",
    role: "Creator",
    summary: {
      problem:
        "Las notificaciones, la asistencia y la coordinación del equipo dependían de tareas manuales repetitivas.",
      solution:
        "Scripts y herramientas internas que automatizan avisos, lógica de asistencia y seguimiento del equipo.",
    },
    stack: ["Node.js", "Apps Script", "Git/GitHub", "Jira"],
    decisions: [
      {
        title: "Scripts pequeños y componibles",
        detail:
          "Cada herramienta hace una cosa; se combinan según el flujo en vez de un monolito difícil de mantener.",
      },
      {
        title: "Apps Script donde ya vive el equipo",
        detail:
          "Se integra con las herramientas existentes sin infraestructura extra que mantener.",
      },
    ],
  },
];
