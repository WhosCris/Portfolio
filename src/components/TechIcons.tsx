import type { ReactNode } from "react";

const iconProps = {
  width: 14,
  height: 14,
  viewBox: "0 0 24 24",
  fill: "none",
  "aria-hidden": true as const,
};

const dot = (color: string) => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="5" fill={color} />
  </svg>
);

export const techIcons: Record<string, ReactNode> = {
  "Node.js": (
    <svg {...iconProps}>
      <path d="M12 2.5L20.5 7.4V17.2L12 22L3.5 17.2V7.4L12 2.5Z" fill="#4ade80" fillOpacity="0.18" stroke="#4ade80" strokeWidth="1.7" />
      <circle cx="12" cy="12.2" r="2.2" fill="#4ade80" />
    </svg>
  ),
  "Next.js": (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" fill="#18181b" stroke="#e4e4e7" strokeWidth="1.6" />
      <path d="M9 16V8L17 18" stroke="#e4e4e7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 8V12.5" stroke="#e4e4e7" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  TypeScript: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#3178c6" fillOpacity="0.24" stroke="#60a5fa" strokeWidth="1.5" />
      <text x="12" y="15.8" textAnchor="middle" fill="#93c5fd" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace">TS</text>
    </svg>
  ),
  Python: (
    <svg {...iconProps}>
      <rect x="4" y="4" width="10" height="8" rx="3" fill="#60a5fa" fillOpacity="0.35" stroke="#60a5fa" strokeWidth="1.4" />
      <rect x="10" y="12" width="10" height="8" rx="3" fill="#facc15" fillOpacity="0.32" stroke="#facc15" strokeWidth="1.4" />
    </svg>
  ),
  PHP: (
    <svg {...iconProps}>
      <ellipse cx="12" cy="12" rx="9.5" ry="6" fill="#a78bfa" fillOpacity="0.2" stroke="#a78bfa" strokeWidth="1.5" />
      <text x="12" y="14.5" textAnchor="middle" fill="#c4b5fd" fontSize="6.8" fontWeight="700" fontFamily="ui-monospace, monospace">PHP</text>
    </svg>
  ),
  "C#/.NET": (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#c084fc" fillOpacity="0.18" stroke="#c084fc" strokeWidth="1.5" />
      <text x="12" y="15.5" textAnchor="middle" fill="#d8b4fe" fontSize="9" fontWeight="700" fontFamily="ui-monospace, monospace">C#</text>
    </svg>
  ),
  MySQL: (
    <svg {...iconProps}>
      <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="#38bdf8" strokeWidth="1.6" />
      <path d="M5 6.5V17.5C5 19.16 8.13 20.5 12 20.5C15.87 20.5 19 19.16 19 17.5V6.5" stroke="#38bdf8" strokeWidth="1.6" />
      <path d="M5 12C5 13.66 8.13 15 12 15C15.87 15 19 13.66 19 12" stroke="#38bdf8" strokeWidth="1.4" strokeOpacity="0.7" />
    </svg>
  ),
  MongoDB: (
    <svg {...iconProps}>
      <path d="M12 3C12 3 17.5 8 17.5 13.2C17.5 16.5 15 19 12 21C9 19 6.5 16.5 6.5 13.2C6.5 8 12 3 12 3Z" fill="#4ade80" fillOpacity="0.2" stroke="#4ade80" strokeWidth="1.5" />
      <path d="M12 7V20" stroke="#4ade80" strokeWidth="1.3" />
    </svg>
  ),
  Prisma: (
    <svg {...iconProps}>
      <path d="M12 3L20 18.5L11.5 21L4 17L12 3Z" fill="#e4e4e7" fillOpacity="0.1" stroke="#e4e4e7" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 3L11.5 21" stroke="#e4e4e7" strokeWidth="1.2" strokeOpacity="0.6" />
    </svg>
  ),
  "Git/GitHub": (
    <svg {...iconProps}>
      <circle cx="7" cy="6" r="2.2" stroke="#f97316" strokeWidth="1.6" />
      <circle cx="7" cy="18" r="2.2" stroke="#f97316" strokeWidth="1.6" />
      <circle cx="17" cy="12" r="2.2" stroke="#f97316" strokeWidth="1.6" />
      <path d="M7 8.2V15.8M9 7C12.5 7 12.5 12 14.8 12" stroke="#f97316" strokeWidth="1.5" />
    </svg>
  ),
  Vercel: (
    <svg {...iconProps}>
      <path d="M12 4L21 19.5H3L12 4Z" fill="#f4f4f5" />
    </svg>
  ),
  "Linux (Fedora/Debian)": (
    <svg {...iconProps}>
      <rect x="4" y="5" width="16" height="14" rx="2.5" stroke="#a1a1aa" strokeWidth="1.5" />
      <path d="M8 10L10.5 12L8 14M12.5 14H16" stroke="#e4e4e7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "REST APIs": (
    <svg {...iconProps}>
      <circle cx="6" cy="12" r="2.5" stroke="#f87171" strokeWidth="1.6" />
      <circle cx="18" cy="7" r="2.5" stroke="#f87171" strokeWidth="1.6" />
      <circle cx="18" cy="17" r="2.5" stroke="#f87171" strokeWidth="1.6" />
      <path d="M8.4 11L15.6 8M8.4 13L15.6 16" stroke="#f87171" strokeWidth="1.4" />
    </svg>
  ),
  MVC: (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="4.5" rx="1.2" stroke="#cbd5e1" strokeWidth="1.4" />
      <rect x="3" y="10" width="18" height="4.5" rx="1.2" stroke="#cbd5e1" strokeWidth="1.4" />
      <rect x="3" y="16" width="18" height="4.5" rx="1.2" stroke="#cbd5e1" strokeWidth="1.4" />
    </svg>
  ),
  SOLID: (
    <svg {...iconProps}>
      <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" fill="#4ade80" fillOpacity="0.16" stroke="#4ade80" strokeWidth="1.5" />
      <path d="M12 12L20 7.5M12 12V21M12 12L4 7.5" stroke="#4ade80" strokeWidth="1.2" strokeOpacity="0.6" />
    </svg>
  ),
  "Scrum/Kanban": (
    <svg {...iconProps}>
      <rect x="3" y="4" width="5" height="16" rx="1.2" fill="#facc15" fillOpacity="0.2" stroke="#facc15" strokeWidth="1.4" />
      <rect x="9.5" y="4" width="5" height="11" rx="1.2" fill="#facc15" fillOpacity="0.2" stroke="#facc15" strokeWidth="1.4" />
      <rect x="16" y="4" width="5" height="14" rx="1.2" fill="#facc15" fillOpacity="0.2" stroke="#facc15" strokeWidth="1.4" />
    </svg>
  ),
  Jira: (
    <svg {...iconProps}>
      <path d="M12 3L21 12L12 21L3 12L12 3Z" fill="#3b82f6" fillOpacity="0.2" stroke="#60a5fa" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.2" fill="#93c5fd" />
    </svg>
  ),
  "OSINT & Security fundamentals": (
    <svg {...iconProps}>
      <path d="M12 3L19.5 6V11.8C19.5 16.3 16.2 19.6 12 21C7.8 19.6 4.5 16.3 4.5 11.8V6L12 3Z" fill="#38bdf8" fillOpacity="0.18" stroke="#38bdf8" strokeWidth="1.5" />
      <path d="M9 12L11 14L15.2 9.8" stroke="#7dd3fc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function getTechIcon(name: string): ReactNode {
  return techIcons[name] ?? dot("#8b929e");
}
