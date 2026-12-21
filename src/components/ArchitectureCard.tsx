"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { stack } from "@/data/stack";

type Tab = "json" | "metrics";

export default function ArchitectureCard({
  readyToTalk = false,
}: {
  readyToTalk?: boolean;
}) {
  const [tab, setTab] = useState<Tab>("json");
  const stackSummary = stack
    .flatMap((group) => group.items)
    .filter((item) => ["Node.js", "TypeScript", "Python"].includes(item))
    .join(" / ");

  return (
    <div className="arch-card" aria-label="Arquitectura del sistema">
      <div className="arch-card__bar">
        <div className="arch-card__bar-left">
          <div className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <button
            type="button"
            className={`arch-tab mono${tab === "json" ? " is-active" : ""}`}
            onClick={() => setTab("json")}
            aria-pressed={tab === "json"}
          >
            system_architecture.json
          </button>
        </div>
        <button
          type="button"
          className={`arch-tab mono${tab === "metrics" ? " is-active" : ""}`}
          onClick={() => setTab("metrics")}
          aria-pressed={tab === "metrics"}
        >
          metrics.sh
        </button>
      </div>

      <div className="arch-card__body">
        {tab === "json" ? (
          <pre className="arch-code mono">
            <code>
              <span className="tok-punc">{"{"}</span>
              {"\n  "}
              <span className="tok-key">&quot;status&quot;</span>
              <span className="tok-punc">: </span>
              <span className="tok-str">
                &quot;{readyToTalk ? "200 OK · ready_to_talk" : "operational"}&quot;
              </span>
              <span className="tok-punc">,</span>
              {"\n  "}
              <span className="tok-key">&quot;profile&quot;</span>
              <span className="tok-punc">: </span>
              <span className="tok-str">&quot;{site.name} · {site.tag}&quot;</span>
              <span className="tok-punc">,</span>
              {"\n  "}
              <span className="tok-key">&quot;uptime&quot;</span>
              <span className="tok-punc">: </span>
              <span className="tok-str">&quot;99.99%&quot;</span>
              <span className="tok-punc">,</span>
              {"\n  "}
              <span className="tok-key">&quot;architecture&quot;</span>
              <span className="tok-punc">: </span>
              <span className="tok-str">&quot;Next.js + Microservices&quot;</span>
              <span className="tok-punc">,</span>
              {"\n  "}
              <span className="tok-key">&quot;db&quot;</span>
              <span className="tok-punc">: [</span>
              <span className="tok-str">&quot;MySQL&quot;</span>
              <span className="tok-punc">, </span>
              <span className="tok-str">&quot;MongoDB&quot;</span>
              <span className="tok-punc">],</span>
              {"\n  "}
              <span className="tok-key">&quot;stack&quot;</span>
              <span className="tok-punc">: </span>
              <span className="tok-str arch-code__stack">&quot;{stackSummary}&quot;</span>
              <span className="tok-punc">,</span>
              {"\n  "}
              <span className="tok-key">&quot;latency&quot;</span>
              <span className="tok-punc">: </span>
              <span className="tok-str">&quot;24ms&quot;</span>
              {"\n"}
              <span className="tok-punc">{"}"}</span>
            </code>
          </pre>
        ) : (
          <pre className="arch-code mono">
            <code>
              <span className="tok-punc">$ </span>
              <span className="tok-cmd">./metrics.sh --region scl1</span>
              {"\n"}
              <span className="tok-punc">────────────────────────────────</span>
              {"\n"}
              <span className="tok-key">api_gateway     </span>
              <span className="tok-str">HEALTHY</span>
              <span className="tok-punc">   p95 </span>
              <span className="tok-num">24ms</span>
              {"\n"}
              <span className="tok-key">mysql_primary   </span>
              <span className="tok-str">HEALTHY</span>
              <span className="tok-punc">   pool </span>
              <span className="tok-num">6/20</span>
              {"\n"}
              <span className="tok-key">mongodb_atlas   </span>
              <span className="tok-str">HEALTHY</span>
              <span className="tok-punc">   rep </span>
              <span className="tok-num">11ms</span>
              {"\n"}
              <span className="tok-key">webhooks_queue  </span>
              <span className="tok-str">ACTIVE</span>
              <span className="tok-punc">    lag </span>
              <span className="tok-num">0</span>
              {"\n"}
              <span className="tok-punc">uptime 365d · error_rate </span>
              <span className="tok-str">0.01%</span>
            </code>
          </pre>
        )}

        <div className="arch-telemetry" aria-hidden="true">
          <div className="telemetry-top">
            <div className="telemetry-row">
              <div className="telemetry-lines">
                <span />
                <span />
              </div>
              <span className="status-dot status-dot--pulse" />
            </div>
            <div className="telemetry-lines">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="telemetry-bottom">
            <span className="telemetry-latency mono">24ms</span>
            <div className="telemetry-charts">
              <svg width="46" height="22" viewBox="0 0 46 22" fill="none">
                <path
                  d="M1 16L8 12L15 15L22 9L29 14L36 7L45 10V21H1V16Z"
                  fill="url(#sparkGrad)"
                  opacity="0.28"
                />
                <path
                  d="M1 16L8 12L15 15L22 9L29 14L36 7L45 10"
                  stroke="#4ade80"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient id="sparkGrad" x1="23" y1="7" x2="23" y2="21" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4ade80" stopOpacity="0.6" />
                    <stop offset="1" stopColor="#4ade80" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
                <rect x="1" y="13" width="3" height="8" rx="1" fill="rgba(255,255,255,0.22)" />
                <rect x="6.5" y="7" width="3" height="14" rx="1" fill="rgba(255,255,255,0.34)" />
                <rect x="12" y="10" width="3" height="11" rx="1" fill="rgba(255,255,255,0.26)" />
                <rect x="17" y="4" width="3" height="17" rx="1" fill="rgba(74,222,128,0.65)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
