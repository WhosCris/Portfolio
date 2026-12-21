import { CameraIcon, CubeIcon, MoveIcon, OrbitIcon } from "./Icons";

function TuCarta3DWireframe() {
  return (
    <>
      <svg
        className="project-preview__svg"
        viewBox="0 0 380 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="plateGlow" cx="50%" cy="54%" r="36%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="phoneBody" x1="190" y1="26" x2="190" y2="232" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1e2026" stopOpacity="0.9" />
            <stop offset="1" stopColor="#101114" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="plateFill" x1="190" y1="115" x2="190" y2="178" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        {/* Perspective AR grid floor */}
        <g stroke="rgba(255,255,255,0.09)" strokeWidth="0.9">
          {/* Horizontals */}
          <line x1="78" y1="138" x2="302" y2="138" />
          <line x1="62" y1="152" x2="318" y2="152" />
          <line x1="44" y1="168" x2="336" y2="168" />
          <line x1="26" y1="186" x2="354" y2="186" />
          <line x1="12" y1="206" x2="368" y2="206" />
          <line x1="0" y1="228" x2="380" y2="228" />
          {/* Radials */}
          <line x1="190" y1="138" x2="190" y2="245" />
          <line x1="162" y1="138" x2="122" y2="245" />
          <line x1="134" y1="138" x2="54" y2="245" />
          <line x1="106" y1="138" x2="0" y2="226" />
          <line x1="218" y1="138" x2="258" y2="245" />
          <line x1="246" y1="138" x2="326" y2="245" />
          <line x1="274" y1="138" x2="380" y2="226" />
        </g>

        {/* Back ambient glow */}
        <ellipse cx="190" cy="144" rx="108" ry="62" fill="url(#plateGlow)" />

        {/* Smartphone body */}
        <rect
          x="138"
          y="26"
          width="104"
          height="202"
          rx="16"
          fill="url(#phoneBody)"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
        />
        <rect
          x="144"
          y="33"
          width="92"
          height="188"
          rx="11"
          fill="rgba(10,11,14,0.85)"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="0.9"
        />
        {/* Speaker notch */}
        <rect x="176" y="40" width="28" height="3.5" rx="2" fill="rgba(255,255,255,0.16)" />
        {/* Bottom camera shutter circle */}
        <circle cx="190" cy="204" r="9.5" fill="rgba(255,255,255,0.86)" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" />
        {/* Subtle vertical UI frame lines inside phone */}
        <line x1="154" y1="54" x2="154" y2="188" stroke="rgba(255,255,255,0.04)" />
        <line x1="226" y1="54" x2="226" y2="188" stroke="rgba(255,255,255,0.04)" />

        {/* Plate drop shadow onto screen */}
        <ellipse cx="190" cy="166" rx="58" ry="18" fill="#000" opacity="0.55" />

        {/* Floating 3D AR Plate */}
        <g>
          {/* Outer rim */}
          <ellipse
            cx="190"
            cy="144"
            rx="68"
            ry="32"
            fill="rgba(24,25,30,0.9)"
            stroke="rgba(255,255,255,0.52)"
            strokeWidth="1.15"
          />
          {/* Plate thickness / bottom bevel */}
          <path
            d="M122 144 C122 164, 152 180, 190 180 C228 180, 258 164, 258 144"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1"
          />
          {/* Inner concave dish */}
          <ellipse
            cx="190"
            cy="142"
            rx="56"
            ry="24"
            fill="url(#plateFill)"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="0.9"
          />
          <ellipse
            cx="190"
            cy="142"
            rx="44"
            ry="18"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="0.7"
            strokeDasharray="2.5 2.5"
          />

          {/* Wireframe Dish — Sliced steak / protein left */}
          <g stroke="rgba(255,255,255,0.62)" strokeWidth="0.9">
            <path
              d="M150 144 C148 134, 156 126, 170 125 C182 124, 190 130, 189 139 C188 148, 177 154, 165 153 C156 152, 151 149, 150 144 Z"
              fill="rgba(255,255,255,0.12)"
            />
            <path d="M155 135 C163 131, 174 130, 184 133" strokeOpacity="0.45" />
            <path d="M153 141 C162 137, 175 136, 186 139" strokeOpacity="0.45" />
            <path d="M156 147 C165 143, 176 142, 184 144" strokeOpacity="0.45" />
          </g>

          {/* Wireframe Dish — Sliced roll / garnish right */}
          <g stroke="rgba(255,255,255,0.68)" strokeWidth="0.9">
            <ellipse cx="199" cy="144" rx="10" ry="6.5" fill="rgba(255,255,255,0.15)" />
            <ellipse cx="208" cy="141" rx="9.5" ry="6" fill="rgba(255,255,255,0.14)" />
            <ellipse cx="216" cy="136" rx="9" ry="5.5" fill="rgba(255,255,255,0.13)" />
            <ellipse cx="222" cy="131" rx="8" ry="5" fill="rgba(255,255,255,0.12)" />
            {/* Side thickness ticks */}
            <path d="M189 144 v5 c0 3.5 4.5 6 10 6 s10-2.5 10-6 v-2" fill="rgba(255,255,255,0.06)" />
            <path d="M198 147 v4 c2 1.8 6 2 10 1" strokeOpacity="0.4" />
          </g>

          {/* Wireframe Garnish — top herbs & tomato sphere */}
          <g stroke="rgba(255,255,255,0.72)" strokeWidth="0.85">
            <circle cx="191" cy="124" r="5.5" fill="rgba(255,255,255,0.18)" />
            <path d="M186 124 c2 1.5 8 1.5 10 0" strokeOpacity="0.4" />
            <path d="M191 118.5 v-4" strokeOpacity="0.6" />
            <ellipse cx="203" cy="122" rx="6" ry="3.2" transform="rotate(-24 203 122)" fill="rgba(255,255,255,0.1)" />
            <ellipse cx="182" cy="120" rx="5.5" ry="2.8" transform="rotate(28 182 120)" fill="rgba(255,255,255,0.1)" />
            <ellipse cx="196" cy="116" rx="4.5" ry="2.4" transform="rotate(-8 196 116)" fill="rgba(255,255,255,0.12)" />
          </g>

          {/* Floating wireframe bounding brackets for AR feel */}
          <path d="M132 110 h-6 v6 M248 110 h6 v6 M132 178 h-6 v-6 M248 178 h6 v-6" stroke="rgba(255,255,255,0.16)" strokeWidth="0.9" />
        </g>
      </svg>

      <span className="preview-chip mono">
        <OrbitIcon /> WebXR
      </span>
      <span className="preview-icon-btn preview-icon-btn--tr" aria-hidden="true">
        <CubeIcon />
      </span>
      <span className="preview-icon-btn preview-icon-btn--bl" aria-hidden="true">
        <CameraIcon />
      </span>
      <span className="preview-icon-btn preview-icon-btn--br" aria-hidden="true">
        <MoveIcon />
      </span>
    </>
  );
}

function ApiArchitectureWireframe() {
  return (
    <>
      <svg
        className="project-preview__svg"
        viewBox="0 0 380 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="0.8">
          <line x1="0" y1="62" x2="380" y2="62" />
          <line x1="0" y1="125" x2="380" y2="125" />
          <line x1="0" y1="188" x2="380" y2="188" />
          <line x1="95" y1="0" x2="95" y2="250" />
          <line x1="190" y1="0" x2="190" y2="250" />
          <line x1="285" y1="0" x2="285" y2="250" />
        </g>

        {/* Connection paths */}
        <g stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" strokeDasharray="3 3">
          <path d="M104 125 H150" />
          <path d="M230 125 H268" />
          <path d="M190 95 V68 H268" />
          <path d="M190 155 V182 H268" />
        </g>

        {/* Client Node */}
        <rect x="34" y="100" width="70" height="50" rx="8" fill="#131519" stroke="rgba(255,255,255,0.28)" />
        <text x="69" y="122" textAnchor="middle" fill="#e4e4e7" fontSize="9.5" fontFamily="var(--font-mono), monospace">CLIENT</text>
        <text x="69" y="136" textAnchor="middle" fill="#71717a" fontSize="8" fontFamily="var(--font-mono), monospace">RBAC JWT</text>

        {/* Gateway Node */}
        <rect x="150" y="95" width="80" height="60" rx="9" fill="#181b20" stroke="rgba(255,255,255,0.48)" strokeWidth="1.2" />
        <circle cx="218" cy="107" r="3" fill="#4ade80" />
        <text x="190" y="122" textAnchor="middle" fill="#f4f4f5" fontSize="9.5" fontFamily="var(--font-mono), monospace">REST API</text>
        <text x="190" y="136" textAnchor="middle" fill="#8b929e" fontSize="7.5" fontFamily="var(--font-mono), monospace">validate()</text>

        {/* Right nodes */}
        <rect x="268" y="48" width="82" height="38" rx="7" fill="#131519" stroke="rgba(255,255,255,0.22)" />
        <text x="309" y="71" textAnchor="middle" fill="#d4d4d8" fontSize="8.5" fontFamily="var(--font-mono), monospace">/fallas</text>

        <rect x="268" y="106" width="82" height="38" rx="7" fill="#131519" stroke="rgba(255,255,255,0.22)" />
        <text x="309" y="129" textAnchor="middle" fill="#d4d4d8" fontSize="8.5" fontFamily="var(--font-mono), monospace">/boletas</text>

        <rect x="268" y="164" width="82" height="38" rx="7" fill="#131519" stroke="rgba(74,222,128,0.38)" />
        <text x="309" y="187" textAnchor="middle" fill="#6ee79a" fontSize="8.5" fontFamily="var(--font-mono), monospace">MySQL</text>
      </svg>

      <span className="preview-chip mono">REST + RBAC</span>
      <span className="preview-icon-btn preview-icon-btn--tr" aria-hidden="true">
        <CubeIcon />
      </span>
    </>
  );
}

function WorkflowWireframe() {
  return (
    <>
      <svg
        className="project-preview__svg"
        viewBox="0 0 380 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="0.8">
          <line x1="0" y1="62" x2="380" y2="62" />
          <line x1="0" y1="125" x2="380" y2="125" />
          <line x1="0" y1="188" x2="380" y2="188" />
          <line x1="95" y1="0" x2="95" y2="250" />
          <line x1="190" y1="0" x2="190" y2="250" />
          <line x1="285" y1="0" x2="285" y2="250" />
        </g>

        {/* Flow connectors */}
        <path d="M98 125 C128 125, 128 84, 158 84" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <path d="M98 125 C128 125, 128 166, 158 166" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <path d="M232 84 C258 84, 258 125, 282 125" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <path d="M232 166 C258 166, 258 125, 282 125" stroke="rgba(74,222,128,0.45)" strokeWidth="1.2" />

        {/* Nodes */}
        <rect x="34" y="102" width="64" height="46" rx="8" fill="#181b20" stroke="rgba(255,255,255,0.42)" />
        <text x="66" y="129" textAnchor="middle" fill="#f4f4f5" fontSize="9" fontFamily="var(--font-mono), monospace">CRON</text>

        <rect x="158" y="61" width="74" height="46" rx="8" fill="#131519" stroke="rgba(255,255,255,0.26)" />
        <text x="195" y="88" textAnchor="middle" fill="#d4d4d8" fontSize="8.5" fontFamily="var(--font-mono), monospace">SCRIPT</text>

        <rect x="158" y="143" width="74" height="46" rx="8" fill="#131519" stroke="rgba(255,255,255,0.26)" />
        <text x="195" y="170" textAnchor="middle" fill="#d4d4d8" fontSize="8.5" fontFamily="var(--font-mono), monospace">WEBHOOK</text>

        <rect x="282" y="102" width="66" height="46" rx="8" fill="#131519" stroke="rgba(74,222,128,0.45)" />
        <circle cx="336" cy="113" r="3" fill="#4ade80" />
        <text x="315" y="129" textAnchor="middle" fill="#6ee79a" fontSize="8.5" fontFamily="var(--font-mono), monospace">ALERTS</text>
      </svg>

      <span className="preview-chip mono">Automation</span>
      <span className="preview-icon-btn preview-icon-btn--tr" aria-hidden="true">
        <CubeIcon />
      </span>
    </>
  );
}

export default function ProjectPreview({
  slug,
  className = "",
}: {
  slug: string;
  className?: string;
}) {
  return (
    <div className={`project-preview ${className}`.trim()}>
      {slug === "tucarta3d" && <TuCarta3DWireframe />}
      {/* Aguacoop preview temporarily disabled while the project is in development. */}
      {/* {slug === "aguacoop-api" && <ApiArchitectureWireframe />} */}
      {slug !== "tucarta3d" && <WorkflowWireframe />}
    </div>
  );
}
