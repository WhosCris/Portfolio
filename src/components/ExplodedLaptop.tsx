"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import ArchitectureCard from "./ArchitectureCard";
import useReducedMotionPreference from "./useReducedMotionPreference";

type LayerId = "top" | "pcb" | "data" | "infra";

interface LayerSpec {
  id: LayerId;
  label: string;
  tag: string;
  title: string;
  detail: string;
  accent: string;
}

const LAYERS: LayerSpec[] = [
  {
    id: "top",
    label: "UI / Client",
    tag: "01",
    title: "Frontend & WebXR",
    detail: "Next.js · React · Three.js · UI Systems",
    accent: "#e4e4e7",
  },
  {
    id: "pcb",
    label: "API / Logic",
    tag: "02",
    title: "Core Backend Engine",
    detail: "Node.js · TypeScript · REST APIs · Auth",
    accent: "#4ade80",
  },
  {
    id: "data",
    label: "Database",
    tag: "03",
    title: "Persistence & Cache",
    detail: "MySQL · MongoDB · Prisma · Migrations",
    accent: "#38bdf8",
  },
  {
    id: "infra",
    label: "Infra",
    tag: "04",
    title: "Runtime & DevOps",
    detail: "Linux · Vercel · Git/GitHub · Automation",
    accent: "#a78bfa",
  },
];

function PcbTexture() {
  const traces = useMemo(() => {
    const horizontal = [
      { y: 26, x1: 24, x2: 112, c: "rgba(255,255,255,0.22)" },
      { y: 34, x1: 30, x2: 104, c: "rgba(74,222,128,0.34)" },
      { y: 46, x1: 20, x2: 96, c: "rgba(255,255,255,0.16)" },
      { y: 146, x1: 22, x2: 102, c: "rgba(56,189,248,0.28)" },
      { y: 156, x1: 36, x2: 120, c: "rgba(255,255,255,0.18)" },
      { y: 30, x1: 196, x2: 286, c: "rgba(255,255,255,0.2)" },
      { y: 42, x1: 208, x2: 294, c: "rgba(74,222,128,0.32)" },
      { y: 144, x1: 202, x2: 292, c: "rgba(255,255,255,0.18)" },
      { y: 156, x1: 194, x2: 280, c: "rgba(56,189,248,0.28)" },
    ];
    const vertical = [
      { x: 44, y1: 18, y2: 72 },
      { x: 58, y1: 116, y2: 168 },
      { x: 84, y1: 22, y2: 84 },
      { x: 228, y1: 20, y2: 74 },
      { x: 248, y1: 112, y2: 166 },
      { x: 268, y1: 30, y2: 156 },
    ];
    const smds: { x: number; y: number; w: number; h: number }[] = [];
    for (let i = 0; i < 10; i++) {
      smds.push({ x: 28 + i * 9, y: 16, w: 5, h: 3 });
      smds.push({ x: 204 + i * 9, y: 16, w: 5, h: 3 });
      smds.push({ x: 28 + i * 9, y: 165, w: 5, h: 3 });
      smds.push({ x: 204 + i * 9, y: 165, w: 5, h: 3 });
    }
    return { horizontal, vertical, smds };
  }, []);

  return (
    <svg viewBox="0 0 320 186" className="slab-svg" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="cpuCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#4ade80" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pcbBase" x1="0" y1="0" x2="320" y2="186" gradientUnits="userSpaceOnUse">
          <stop stopColor="#12161b" />
          <stop offset="0.5" stopColor="#0d1115" />
          <stop offset="1" stopColor="#090c0f" />
        </linearGradient>
        <linearGradient id="heatPipe" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#262a33" />
          <stop offset="0.5" stopColor="#525866" />
          <stop offset="1" stopColor="#1f232a" />
        </linearGradient>
      </defs>

      <rect x="1" y="1" width="318" height="184" rx="13" fill="url(#pcbBase)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />

      <g stroke="rgba(255,255,255,0.035)" strokeWidth="0.6">
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={`v${i}`} x1={(i + 1) * 20} y1="6" x2={(i + 1) * 20} y2="180" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h${i}`} x1="6" y1={(i + 1) * 20} x2="314" y2={(i + 1) * 20} />
        ))}
      </g>

      {traces.horizontal.map((t, i) => (
        <line key={`th${i}`} x1={t.x1} y1={t.y} x2={t.x2} y2={t.y} stroke={t.c} strokeWidth="1" />
      ))}
      {traces.vertical.map((t, i) => (
        <line key={`tv${i}`} x1={t.x} y1={t.y1} x2={t.x} y2={t.y2} stroke="rgba(255,255,255,0.14)" strokeWidth="0.9" />
      ))}

      <g stroke="rgba(74,222,128,0.42)" strokeWidth="1.1">
        <path d="M128 76 H98 L82 60 H36" />
        <path d="M128 88 H86 L72 100 H30" />
        <path d="M128 102 H90 L76 116 H34" />
        <path d="M128 114 H104 L90 132 H42" />
        <path d="M192 76 H222 L238 60 H282" />
        <path d="M192 88 H232 L248 100 H288" />
        <path d="M192 102 H228 L244 116 H286" />
        <path d="M192 114 H216 L230 132 H276" />
      </g>
      <g stroke="rgba(56,189,248,0.34)" strokeWidth="1">
        <path d="M144 64 V42 L128 28" />
        <path d="M160 64 V22" />
        <path d="M176 64 V42 L192 28" />
        <path d="M144 122 V144 L128 158" />
        <path d="M160 122 V164" />
        <path d="M176 122 V144 L192 158" />
      </g>

      <rect x="26" y="88" width="268" height="7" rx="3.5" fill="url(#heatPipe)" opacity="0.65" />
      <rect x="52" y="99" width="216" height="5" rx="2.5" fill="url(#heatPipe)" opacity="0.48" />

      <g>
        <rect x="24" y="48" width="32" height="30" rx="4" fill="#181c22" stroke="rgba(255,255,255,0.22)" />
        <rect x="30" y="54" width="20" height="18" rx="2" fill="#0f1217" stroke="rgba(255,255,255,0.12)" />

        <rect x="24" y="112" width="44" height="24" rx="4" fill="#181c22" stroke="rgba(255,255,255,0.22)" />
        <rect x="78" y="116" width="26" height="18" rx="3" fill="#181c22" stroke="rgba(255,255,255,0.2)" />

        <rect x="262" y="48" width="34" height="28" rx="4" fill="#181c22" stroke="rgba(255,255,255,0.22)" />
        <rect x="218" y="114" width="32" height="20" rx="3" fill="#181c22" stroke="rgba(255,255,255,0.22)" />
        <rect x="258" y="110" width="38" height="26" rx="4" fill="#181c22" stroke="rgba(255,255,255,0.24)" />

        {[82, 102, 200, 220].map((x) => (
          <rect key={x} x={x} y="38" width="14" height="20" rx="2" fill="#1b2028" stroke="rgba(255,255,255,0.2)" />
        ))}
      </g>

      <g fill="#64748b" opacity="0.68">
        {traces.smds.map((s, i) => (
          <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx="0.6" />
        ))}
      </g>

      <g>
        {[
          [66, 44], [94, 74], [224, 74], [250, 44],
          [66, 144], [108, 138], [212, 138], [250, 144],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.2" fill={i % 2 === 0 ? "#4ade80" : "#38bdf8"} opacity="0.72" />
        ))}
      </g>

      <circle cx="160" cy="93" r="42" fill="url(#cpuCoreGlow)" className="cpu-glow-pulse" />

      <rect x="130" y="63" width="60" height="60" rx="7" fill="#14181e" stroke="rgba(103,232,249,0.75)" strokeWidth="1.4" />
      <rect x="137" y="70" width="46" height="46" rx="5" fill="#0c1116" stroke="rgba(74,222,128,0.5)" strokeWidth="1" />
      <rect x="146" y="79" width="28" height="28" rx="3" fill="rgba(103,232,249,0.24)" stroke="#67e8f9" strokeWidth="1.2" className="cpu-die-pulse" />
      <rect x="153" y="86" width="14" height="14" rx="2" fill="rgba(255,255,255,0.85)" opacity="0.75" />

      {[[14, 14], [306, 14], [14, 172], [306, 172]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3" fill="#272b33" stroke="rgba(255,255,255,0.32)" strokeWidth="0.9" />
      ))}
    </svg>
  );
}

function DataTexture() {
  return (
    <svg viewBox="0 0 320 186" className="slab-svg" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="318" height="184" rx="13" fill="#0d1014" stroke="rgba(56,189,248,0.28)" strokeWidth="1.2" />

      <g>
        <rect x="20" y="18" width="124" height="66" rx="6" fill="#13171d" stroke="rgba(255,255,255,0.18)" />
        {[29, 45, 61].map((y, i) => (
          <g key={y}>
            <rect x="30" y={y} width="104" height="11" rx="2.5" fill="#1a2029" stroke={i === 0 ? "rgba(56,189,248,0.5)" : "rgba(255,255,255,0.12)"} />
            <circle cx="38" cy={y + 5.5} r="2" fill={i === 0 ? "#38bdf8" : "#4ade80"} />
            <line x1="48" y1={y + 5.5} x2="112" y2={y + 5.5} stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        ))}

        <rect x="160" y="18" width="140" height="66" rx="6" fill="#13171d" stroke="rgba(255,255,255,0.18)" />
        {[174, 198, 222, 246, 270].map((x) => (
          <rect key={x} x={x} y="27" width="16" height="48" rx="2.5" fill="#1a2029" stroke="rgba(74,222,128,0.34)" />
        ))}
      </g>

      <g>
        <rect x="20" y="98" width="136" height="68" rx="7" fill="#12151a" stroke="rgba(255,255,255,0.14)" />
        <rect x="32" y="109" width="52" height="46" rx="5" fill="#181c24" stroke="rgba(56,189,248,0.32)" />
        <rect x="92" y="109" width="52" height="46" rx="5" fill="#181c24" stroke="rgba(255,255,255,0.14)" />
        <ellipse cx="58" cy="125" rx="14" ry="5" stroke="#38bdf8" strokeWidth="1.2" opacity="0.85" />
        <path d="M44 125v14c0 2.8 6.3 5 14 5s14-2.2 14-5v-14" stroke="#38bdf8" strokeWidth="1.2" opacity="0.7" />

        <rect x="166" y="98" width="134" height="68" rx="7" fill="#12151a" stroke="rgba(255,255,255,0.14)" />
        <rect x="178" y="110" width="110" height="44" rx="5" fill="#171b22" stroke="rgba(74,222,128,0.28)" />
        <path d="M190 142L208 128L226 134L246 118L276 126" stroke="#4ade80" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function InfraTexture() {
  return (
    <svg viewBox="0 0 320 186" className="slab-svg" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="318" height="184" rx="13" fill="#0d0e12" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
      <g fill="rgba(255,255,255,0.08)">
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={i} x={42 + i * 13} y="14" width="6" height="4" rx="1.5" />
        ))}
      </g>

      {[78, 242].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="66" r="29" fill="#14161b" stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" />
          <circle cx={cx} cy="66" r="22" fill="#0c0d10" stroke="rgba(255,255,255,0.1)" />
          <g className="fan-spin" style={{ transformOrigin: `${cx}px 66px` }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={i}
                x1={cx}
                y1="66"
                x2={cx + Math.cos((i * Math.PI) / 4) * 20}
                y2={66 + Math.sin((i * Math.PI) / 4) * 20}
                stroke="rgba(255,255,255,0.24)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            ))}
          </g>
          <circle cx={cx} cy="66" r="5.5" fill="#272930" stroke="rgba(255,255,255,0.35)" />
        </g>
      ))}

      <rect x="122" y="44" width="76" height="44" rx="6" fill="#14161b" stroke="rgba(167,139,250,0.35)" />
      <rect x="134" y="55" width="52" height="22" rx="3" fill="#0f1116" stroke="rgba(255,255,255,0.12)" />

      <rect x="26" y="110" width="268" height="56" rx="8" fill="#121419" stroke="rgba(255,255,255,0.14)" />
      {[38, 124, 210].map((x) => (
        <rect key={x} x={x} y="119" width="72" height="38" rx="4" fill="#181a20" stroke="rgba(255,255,255,0.1)" />
      ))}

      {[[22, 20], [298, 20], [22, 166], [298, 166]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="5.5" fill="#1c1e24" stroke="rgba(255,255,255,0.26)" />
      ))}
    </svg>
  );
}

function KeyboardTexture() {
  const rows = [
    Array.from({ length: 13 }),
    Array.from({ length: 13 }),
    Array.from({ length: 12 }),
    Array.from({ length: 11 }),
  ];

  return (
    <svg viewBox="0 0 320 186" className="slab-svg" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="deckMetal" x1="0" y1="0" x2="320" y2="186" gradientUnits="userSpaceOnUse">
          <stop stopColor="#202329" />
          <stop offset="0.5" stopColor="#16181d" />
          <stop offset="1" stopColor="#0f1014" />
        </linearGradient>
      </defs>

      <rect x="1" y="1" width="318" height="184" rx="13" fill="url(#deckMetal)" stroke="rgba(255,255,255,0.34)" strokeWidth="1.3" />
      <rect x="28" y="16" width="264" height="94" rx="7" fill="#0b0c0f" stroke="rgba(255,255,255,0.08)" />

      <g fill="rgba(255,255,255,0.12)">
        {Array.from({ length: 11 }).map((_, r) => (
          <g key={r}>
            <circle cx="14" cy={24 + r * 8} r="1.15" />
            <circle cx="19" cy={24 + r * 8} r="1.15" />
            <circle cx="301" cy={24 + r * 8} r="1.15" />
            <circle cx="306" cy={24 + r * 8} r="1.15" />
          </g>
        ))}
      </g>

      {rows.map((cols, rIdx) => {
        const y = 23 + rIdx * 17;
        const w = (248 - (cols.length - 1) * 3) / cols.length;
        return (
          <g key={rIdx}>
            {cols.map((_, cIdx) => (
              <rect
                key={cIdx}
                x={36 + cIdx * (w + 3)}
                y={y}
                width={w}
                height="13.5"
                rx="2.4"
                fill="#191c22"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="0.7"
              />
            ))}
          </g>
        );
      })}
      <g fill="#191c22" stroke="rgba(255,255,255,0.15)" strokeWidth="0.7">
        <rect x="36" y="91" width="24" height="13" rx="2.4" />
        <rect x="63" y="91" width="26" height="13" rx="2.4" />
        <rect x="92" y="91" width="128" height="13" rx="2.4" />
        <rect x="223" y="91" width="28" height="13" rx="2.4" />
        <rect x="254" y="91" width="30" height="13" rx="2.4" />
      </g>

      <rect x="108" y="120" width="104" height="54" rx="7" fill="#17191e" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
    </svg>
  );
}

export default function ExplodedLaptop() {
  const [mode, setMode] = useState<"hardware" | "terminal" | null>(null);
  const [autoMode, setAutoMode] = useState<"hardware" | "terminal">("terminal");
  const [readyToTalk, setReadyToTalk] = useState(false);
  const [manualExplode, setManualExplode] = useState<number | null>(null);
  const [activeLayer, setActiveLayer] = useState<LayerId | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPreference();
  const { scrollYProgress } = useScroll();
  const scrollExplode = useTransform(
    scrollYProgress,
    [0, 0.1, 0.85, 0.95, 1],
    [0, 0, 1, 0, 0]
  );
  const explodeMotion = useTransform(
    () => manualExplode ?? (reducedMotion ? 0 : scrollExplode.get())
  );
  const hardwareOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.94, 1],
    [0, 1, 1, 0]
  );
  const terminalOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.94, 1],
    [1, 0, 0, 1]
  );
  const hardwareScale = useTransform(
    scrollYProgress,
    [0, 0.1, 0.85, 0.95, 1],
    [0.94, 1, 1.04, 1, 0.94]
  );
  const terminalScale = useTransform(
    scrollYProgress,
    [0, 0.1, 0.94, 1],
    [1, 0.94, 0.94, 1]
  );
  const hardwareBlur = useTransform(hardwareOpacity, [0, 1], ["blur(4px)", "blur(0px)"]);
  const terminalBlur = useTransform(terminalOpacity, [0, 1], ["blur(4px)", "blur(0px)"]);

  const zFloorTransform = useTransform(explodeMotion, (value) => `translateZ(${-18 - value * 36}px)`);
  const zInfraTransform = useTransform(explodeMotion, (value) => `translateZ(${-2 - value * 26}px)`);
  const zDataTransform = useTransform(explodeMotion, (value) => `translateZ(${2 + value * 12}px)`);
  const zPcbTransform = useTransform(explodeMotion, (value) => `translateZ(${6 + value * 50}px)`);
  const zTopTransform = useTransform(explodeMotion, (value) => `translateZ(${10 + value * 88}px)`);
  const lidTransform = useTransform(explodeMotion, (value) => `rotateX(${108 + value * 6}deg)`);
  const rigTransform = useTransform(
    explodeMotion,
    (value) =>
      `translateY(${68 + value * 6}px) rotateX(${56 + tilt.y * 4}deg) rotateZ(${-32 + tilt.x * 5}deg)`
  );
  const pcbCalloutTransform = useTransform(explodeMotion, (value) => `translate3d(0, ${-value * 16}px, 0)`);
  const dataCalloutTransform = useTransform(explodeMotion, (value) => `translate3d(0, ${value * 10}px, 0)`);
  const infraCalloutTransform = useTransform(explodeMotion, (value) => `translate3d(0, ${value * 30}px, 0)`);
  const calloutOpacity = useTransform(explodeMotion, [0.14, 0.49], [0, 1]);
  const interconnectOpacity = useTransform(explodeMotion, [0.08, 0.69], [0, 0.85]);
  const interconnectHeight = useTransform(explodeMotion, (value) => `${12 + value * 114}px`);
  const interconnectTransform = useTransform(
    explodeMotion,
    (value) => `translateZ(${-2 - value * 26}px) rotateX(-90deg)`
  );
  const ambientOpacity = useTransform(explodeMotion, (value) => 0.45 + value * 0.55);
  const meterWidth = useTransform(explodeMotion, (value) => `${Math.round(value * 100)}%`);
  const meterLabel = useTransform(explodeMotion, (value) =>
    value < 0.12 ? "scroll ↓ para separar capas" : `arquitectura · ${Math.round(value * 100)}%`
  );
  const [showLabels, setShowLabels] = useState(false);
  const [isExploded, setIsExploded] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextMode = latest < 0.1 || latest >= 0.94 ? "terminal" : "hardware";
    setAutoMode((current) => (current === nextMode ? current : nextMode));
    const nextReady = latest >= 0.94;
    setReadyToTalk((current) => (current === nextReady ? current : nextReady));
  });

  useMotionValueEvent(explodeMotion, "change", (latest) => {
    const next = latest > 0.14;
    setShowLabels((current) => (current === next ? current : next));
    const exploded = latest > 0.5;
    setIsExploded((current) => (current === exploded ? current : exploded));
  });

  useEffect(() => {
    const current = scrollYProgress.get();
    setAutoMode(current < 0.1 || current >= 0.94 ? "terminal" : "hardware");
    setReadyToTalk(current >= 0.94);
    setShowLabels(explodeMotion.get() > 0.14);
    setIsExploded(explodeMotion.get() > 0.5);
  }, [explodeMotion, scrollYProgress]);
  const selectedSpec = LAYERS.find((l) => l.id === activeLayer) ?? null;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx, y: ny });
  };

  return (
    <aside className="sticky-stage" aria-label="Visualización de arquitectura en capas">
      <div className="stage-card">
        <div className="stage-controls">
          <div className="stage-tabs" role="tablist" aria-label="Modo de visualización">
            <button
              type="button"
              role="tab"
              aria-selected={(mode ?? autoMode) === "hardware"}
              className={`stage-tab mono${(mode ?? autoMode) === "hardware" ? " is-active" : ""}`}
              onClick={() => setMode("hardware")}
            >
              Hardware 3D
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={(mode ?? autoMode) === "terminal"}
              className={`stage-tab mono${(mode ?? autoMode) === "terminal" ? " is-active" : ""}`}
              onClick={() => setMode("terminal")}
            >
              system.json
            </button>
          </div>

          {!reducedMotion &&
            (mode === "hardware" || (mode === null && autoMode === "hardware")) && (
            <button
              type="button"
              className="stage-explode-btn mono"
              onClick={() =>
                setManualExplode((prev) => {
                  const current = prev ?? explodeMotion.get();
                  return current > 0.5 ? 0 : 1;
                })
              }
            >
              {isExploded ? "Ensamblar" : "Explotar"}
            </button>
            )}
        </div>

        <div className="stage-visuals">
          <motion.div
            className="stage-hardware-view"
            style={{
              opacity:
                mode === null
                  ? reducedMotion
                    ? 0
                    : hardwareOpacity
                  : undefined,
              scale: mode === null && !reducedMotion ? hardwareScale : undefined,
              filter: mode === null && !reducedMotion ? hardwareBlur : undefined,
              pointerEvents:
                mode === null
                  ? autoMode === "hardware"
                    ? "auto"
                    : "none"
                  : mode === "hardware"
                    ? "auto"
                    : "none",
            }}
            animate={
              mode === null
                ? undefined
                : {
                    opacity: mode === "hardware" ? 1 : 0,
                    scale: mode === "hardware" ? 1 : 0.94,
                    filter: mode === "hardware" ? "blur(0px)" : "blur(4px)",
                  }
            }
            transition={{
              duration: reducedMotion ? 0 : 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-hidden={mode === null ? autoMode !== "hardware" : mode !== "hardware"}
            inert={mode === null ? autoMode !== "hardware" : mode !== "hardware"}
          >
            <div
              ref={stageRef}
              className="laptop-viewport"
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setTilt({ x: 0, y: 0 })}
            >
              <motion.div
                className="laptop-ambient"
                style={{ opacity: ambientOpacity }}
                aria-hidden="true"
              />

              <motion.div
                className={`layer-callouts${showLabels ? " is-visible" : ""}`}
                style={{ opacity: calloutOpacity }}
              >
                <motion.button
                  type="button"
                  className={`callout-pill callout-pill--pcb mono${activeLayer === "pcb" ? " is-active" : ""}`}
                  style={{ transform: pcbCalloutTransform }}
                  onMouseEnter={() => setActiveLayer("pcb")}
                  onMouseLeave={() => setActiveLayer(null)}
                  onClick={() => setActiveLayer((v) => (v === "pcb" ? null : "pcb"))}
                >
                  <span className="callout-dot callout-dot--green" />
                  API / Logic
                </motion.button>

                <motion.button
                  type="button"
                  className={`callout-pill callout-pill--data mono${activeLayer === "data" ? " is-active" : ""}`}
                  style={{ transform: dataCalloutTransform }}
                  onMouseEnter={() => setActiveLayer("data")}
                  onMouseLeave={() => setActiveLayer(null)}
                  onClick={() => setActiveLayer((v) => (v === "data" ? null : "data"))}
                >
                  <span className="callout-dot callout-dot--cyan" />
                  Database
                </motion.button>

                <motion.button
                  type="button"
                  className={`callout-pill callout-pill--infra mono${activeLayer === "infra" ? " is-active" : ""}`}
                  style={{ transform: infraCalloutTransform }}
                  onMouseEnter={() => setActiveLayer("infra")}
                  onMouseLeave={() => setActiveLayer(null)}
                  onClick={() => setActiveLayer((v) => (v === "infra" ? null : "infra"))}
                >
                  <span className="callout-dot callout-dot--violet" />
                  Infra
                </motion.button>
              </motion.div>

              <div className="laptop-scene">
                <motion.div
                  className="laptop-rig"
                  style={{ transform: rigTransform }}
                >
                  {/* Layer 0: Perspective Grid Floor */}
                  <motion.div
                    className="iso-slab iso-floor"
                    style={{ transform: zFloorTransform }}
                    aria-hidden="true"
                  />

                  {/* Layer 1: Infra / Lower Chassis */}
                  <motion.div
                    className={`iso-slab iso-layer${activeLayer && activeLayer !== "infra" ? " is-dimmed" : ""}${activeLayer === "infra" ? " is-highlighted" : ""}`}
                    style={{ transform: zInfraTransform }}
                    onMouseEnter={() => setActiveLayer("infra")}
                    onMouseLeave={() => setActiveLayer(null)}
                  >
                    <div className="slab-thickness" />
                    <InfraTexture />
                  </motion.div>

                  {/* Layer 2: Database / Storage */}
                  <motion.div
                    className={`iso-slab iso-layer${activeLayer && activeLayer !== "data" ? " is-dimmed" : ""}${activeLayer === "data" ? " is-highlighted" : ""}`}
                    style={{ transform: zDataTransform }}
                    onMouseEnter={() => setActiveLayer("data")}
                    onMouseLeave={() => setActiveLayer(null)}
                  >
                    <div className="slab-thickness slab-thickness--cyan" />
                    <DataTexture />
                  </motion.div>

                  {/* Layer 3: Logic Board / PCB + Glowing CPU */}
                  <motion.div
                    className={`iso-slab iso-layer${activeLayer && activeLayer !== "pcb" ? " is-dimmed" : ""}${activeLayer === "pcb" ? " is-highlighted" : ""}`}
                    style={{ transform: zPcbTransform }}
                    onMouseEnter={() => setActiveLayer("pcb")}
                    onMouseLeave={() => setActiveLayer(null)}
                  >
                    <div className="slab-thickness slab-thickness--green" />
                    <PcbTexture />
                  </motion.div>

                  {/* Vertical interconnect beams */}
                    <motion.div
                      className="interconnects"
                      style={{ opacity: interconnectOpacity }}
                      aria-hidden="true"
                    >
                      {[
                        [40, 38],
                        [280, 38],
                        [40, 148],
                        [280, 148],
                      ].map(([x, y], i) => (
                        <motion.span
                          key={i}
                          className="beam-pin"
                          style={{
                            left: `${x}px`,
                            top: `${y}px`,
                            height: interconnectHeight,
                            transform: interconnectTransform,
                          }}
                        />
                      ))}
                    </motion.div>

                  {/* Layer 4: Upper Keyboard Deck + Hinged Open Screen Lid */}
                  <motion.div
                    className={`iso-slab iso-layer iso-top${activeLayer && activeLayer !== "top" ? " is-dimmed" : ""}${activeLayer === "top" ? " is-highlighted" : ""}`}
                    style={{ transform: zTopTransform }}
                    onMouseEnter={() => setActiveLayer("top")}
                    onMouseLeave={() => setActiveLayer(null)}
                  >
                    <div className="slab-thickness slab-thickness--metal" />
                    <KeyboardTexture />

                    {/* Hinged Display Lid opening UPWARDS (+rotateX) */}
                    <motion.div
                      className="laptop-lid"
                      style={{ transform: lidTransform }}
                    >
                      {/* Aluminum back shell facing away from keyboard (+Z local) */}
                      <div className="lid-face lid-back" aria-hidden="true">
                        <div className="lid-back__logo" />
                      </div>

                      {/* Screen face rotated around X by 180deg so it faces the user (-Z local) right-side up */}
                      <div className="lid-face lid-front">
                        <div className="lid-bezel">
                          <div className="lid-camera" />
                          <div className="lid-screen">
                            <div className="lid-screen__sheen" />
                            <div className="lid-screen__hud mono">
                              <div className="lid-hud-row">
                                <span className="status-dot status-dot--pulse" />
                                <span>operational</span>
                              </div>
                              <div className="lid-hud-lines">
                                <span>&quot;uptime&quot;: &quot;99.99%&quot;</span>
                                <span>&quot;latency&quot;: &quot;24ms&quot;</span>
                              </div>
                              <svg width="100%" height="26" viewBox="0 0 180 26" fill="none">
                                <path
                                  d="M2 20L28 14L54 18L82 8L114 15L146 6L178 10"
                                  stroke="#4ade80"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  opacity="0.88"
                                />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            <div className="stage-hud mono">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={mode ?? autoMode}
                  className="stage-hud__content"
                  initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.22,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {selectedSpec ? (
                    <div className="stage-spec">
                      <span className="stage-spec__tag" style={{ color: selectedSpec.accent }}>
                        [ {selectedSpec.tag} ] {selectedSpec.title}
                      </span>
                      <span className="muted">{selectedSpec.detail}</span>
                    </div>
                  ) : (
                    <div className="stage-meter">
                      <motion.span className="muted">{meterLabel}</motion.span>
                      <div className="stage-meter__track" aria-hidden="true">
                        <motion.div
                          className="stage-meter__fill"
                          style={{ width: meterWidth }}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            className="stage-json-view"
            style={{
              opacity:
                mode === null
                  ? reducedMotion
                    ? 1
                    : terminalOpacity
                  : undefined,
              scale: mode === null && !reducedMotion ? terminalScale : undefined,
              filter: mode === null && !reducedMotion ? terminalBlur : undefined,
              pointerEvents:
                mode === null
                  ? autoMode === "terminal"
                    ? "auto"
                    : "none"
                  : mode === "terminal"
                    ? "auto"
                    : "none",
            }}
            animate={
              mode === null
                ? undefined
                : {
                    opacity: mode === "terminal" ? 1 : 0,
                    scale: mode === "terminal" ? 1 : 0.94,
                    filter: mode === "terminal" ? "blur(0px)" : "blur(4px)",
                  }
            }
            transition={{
              duration: reducedMotion ? 0 : 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-hidden={mode === null ? autoMode !== "terminal" : mode !== "terminal"}
            inert={mode === null ? autoMode !== "terminal" : mode !== "terminal"}
          >
            <div className="stage-terminal-wrap">
              <ArchitectureCard readyToTalk={readyToTalk} />
            </div>
          </motion.div>
        </div>
      </div>
    </aside>
  );
}
