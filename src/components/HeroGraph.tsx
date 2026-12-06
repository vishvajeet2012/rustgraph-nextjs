"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { MCP_SIMULATIONS, type McpSimulation } from "@/data/rustgraph";

export function HeroGraph() {
  const [timeMode, setTimeMode] = useState<"now" | "past">("now");
  const [activeSim, setActiveSim] = useState<McpSimulation>(MCP_SIMULATIONS[0]);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const pulseAnim = anime({
      targets: "#vault-pulse-ring",
      r: [24, 38],
      opacity: [0.6, 0],
      duration: 2400,
      loop: true,
      easing: "easeOutQuad",
    });

    const dashAnim = anime({
      targets: "#path-ide-vault",
      strokeDashoffset: [22, 0],
      duration: 1400,
      loop: true,
      easing: "linear",
    });

    return () => {
      pulseAnim.pause();
      dashAnim.pause();
    };
  }, []);

  useEffect(() => {
    const isPast = timeMode === "past";
    anime({
      targets: ["#node-decision-now", "#edge-decision", "#lbl-decision-now"],
      opacity: isPast ? 0.28 : 1,
      duration: 450,
      easing: "easeOutQuad",
    });
    anime({
      targets: ["#node-decision-old", "#edge-decision-old", "#lbl-decision-old"],
      opacity: isPast ? 1 : 0.4,
      duration: 450,
      easing: "easeOutQuad",
    });
  }, [timeMode]);

  const runSimulation = (sim: McpSimulation) => {
    setActiveSim(sim);
    const packet = svgRef.current?.querySelector("#mcp-packet");
    if (!packet) return;

    anime.remove(packet);
    const tl = anime.timeline({ easing: "easeInOutQuad" });
    tl.add({
      targets: packet,
      opacity: [0, 1],
      cx: sim.pathCoords[0].x,
      cy: sim.pathCoords[0].y,
      duration: 80,
    });
    for (let i = 1; i < sim.pathCoords.length; i++) {
      tl.add({
        targets: packet,
        cx: sim.pathCoords[i].x,
        cy: sim.pathCoords[i].y,
        duration: 360,
      });
    }
    tl.add({ targets: packet, opacity: [1, 0], duration: 240 });

    const targetEl = svgRef.current?.querySelector(sim.targetNode);
    if (targetEl) {
      anime({
        targets: targetEl,
        scale: [1, 1.14, 1],
        duration: 520,
        delay: 320,
        easing: "easeOutElastic(1, .6)",
        transformOrigin: "center center",
      });
    }
  };

  return (
    <div id="mcp-playground" className="card-surface rounded-2xl p-3.5 sm:p-5 shadow-2xl relative overflow-hidden min-w-0 max-w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-vault-stone/20">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-vault-rust" />
          <span className="font-mono text-xs font-semibold text-vault-cream">POST /mcp</span>
          <span className="text-xs font-mono text-vault-stone">&bull; group: rustgraph</span>
        </div>

        <div className="inline-flex items-center bg-vault-deep p-1 rounded-lg border border-vault-stone/25" role="group" aria-label="Bitemporal Time Travel">
          <button
            type="button"
            onClick={() => setTimeMode("now")}
            className={`px-3 py-1 rounded-md text-xs font-mono font-medium transition-colors ${
              timeMode === "now" ? "bg-vault-rust text-vault-cream" : "text-vault-taupe hover:text-vault-cream"
            }`}
          >
            Now (Current)
          </button>
          <button
            type="button"
            onClick={() => setTimeMode("past")}
            className={`px-3 py-1 rounded-md text-xs font-mono font-medium transition-colors ${
              timeMode === "past" ? "bg-vault-rust text-vault-cream" : "text-vault-taupe hover:text-vault-cream"
            }`}
          >
            as_of: 2 mo ago
          </button>
        </div>
      </div>

      <div className="relative my-4 rounded-xl bg-vault-deep/90 border border-vault-stone/20 p-2 overflow-hidden">
        <svg ref={svgRef} viewBox="0 0 600 320" className="w-full h-auto block" role="img" aria-label="Interactive MCP and Bitemporal Knowledge Graph">
          <defs>
            <filter id="rustGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="conduitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d9cbb8" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#e25b2a" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#d9cbb8" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          <g stroke="#2a241c" strokeWidth="1" opacity="0.6">
            <line x1="0" y1="80" x2="600" y2="80" />
            <line x1="0" y1="160" x2="600" y2="160" />
            <line x1="0" y1="240" x2="600" y2="240" />
            <line x1="150" y1="0" x2="150" y2="320" />
            <line x1="300" y1="0" x2="300" y2="320" />
            <line x1="450" y1="0" x2="450" y2="320" />
          </g>

          <path id="path-ide-vault" d="M 92 160 C 145 160, 165 160, 224 160" fill="none" stroke="url(#conduitGrad)" strokeWidth="2.5" strokeDasharray="6 5" />
          <path id="edge-module" d="M 250 160 L 380 78" fill="none" stroke="#d9cbb8" strokeWidth="2.5" strokeLinecap="round" />
          <path id="edge-feature" d="M 380 78 L 515 62" fill="none" stroke="#d9cbb8" strokeWidth="2.2" strokeLinecap="round" />
          <path id="edge-decision" d="M 250 160 L 405 162" fill="none" stroke="#e25b2a" strokeWidth="2.5" strokeLinecap="round" />
          <path id="edge-decision-old" d="M 250 160 L 442 246" fill="none" stroke="#8d8274" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" opacity="0.4" />
          <path id="edge-bug" d="M 405 162 L 525 180" fill="none" stroke="#8d8274" strokeWidth="2" strokeLinecap="round" />
          <path id="edge-episode" d="M 250 160 L 315 268" fill="none" stroke="#8d8274" strokeWidth="2" strokeLinecap="round" />

          <text x="158" y="147" fill="#b7aa98" fontFamily="monospace" fontSize="9.5" textAnchor="middle">JSON-RPC</text>
          <text x="295" y="102" fill="#8d8274" fontFamily="monospace" fontSize="9" textAnchor="middle">has_module</text>
          <text x="450" y="60" fill="#8d8274" fontFamily="monospace" fontSize="9" textAnchor="middle">has_feature</text>
          <text id="lbl-decision-now" x="332" y="153" fill="#e25b2a" fontFamily="monospace" fontSize="9" textAnchor="middle">decision (active)</text>
          <text id="lbl-decision-old" x="358" y="218" fill="#8d8274" fontFamily="monospace" fontSize="9" textAnchor="middle" opacity="0.55">superseded</text>

          <circle id="mcp-packet" cx="92" cy="160" r="5" fill="#e25b2a" filter="url(#rustGlow)" opacity="0" />

          <g id="node-ide">
            <rect x="20" y="128" width="76" height="64" rx="14" fill="#2a241c" stroke="#d9cbb8" strokeWidth="1.5" />
            <text x="58" y="155" fill="#f4efe6" fontSize="11" fontWeight="700" textAnchor="middle">AI IDE</text>
            <text x="58" y="171" fill="#b7aa98" fontFamily="monospace" fontSize="8.5" textAnchor="middle">Cursor/Claude</text>
          </g>

          <g id="node-vault">
            <circle id="vault-pulse-ring" cx="250" cy="160" r="30" fill="none" stroke="#e25b2a" strokeWidth="1.5" opacity="0.4" />
            <circle cx="250" cy="160" r="24" fill="#e25b2a" filter="url(#rustGlow)" />
            <text x="250" y="158" fill="#f4efe6" fontSize="10.5" fontWeight="700" textAnchor="middle">project</text>
            <text x="250" y="170" fill="#f4efe6" fontFamily="monospace" fontSize="8" textAnchor="middle" opacity="0.9">SQLite</text>
          </g>

          <g id="node-module">
            <circle cx="380" cy="78" r="16" fill="#2a241c" stroke="#d9cbb8" strokeWidth="2.5" />
            <circle cx="380" cy="78" r="5" fill="#d9cbb8" />
            <text x="380" y="53" fill="#f4efe6" fontFamily="monospace" fontSize="10" textAnchor="middle">auth-module</text>
          </g>

          <g id="node-feature">
            <circle cx="515" cy="62" r="14" fill="#2a241c" stroke="#d9cbb8" strokeWidth="2" />
            <circle cx="515" cy="62" r="4.5" fill="#d9cbb8" />
            <text x="515" y="39" fill="#d9cbb8" fontFamily="monospace" fontSize="9.5" textAnchor="middle">blake3-auth</text>
            <text x="515" y="90" fill="#b7aa98" fontFamily="monospace" fontSize="8.5" textAnchor="middle">status: live</text>
          </g>

          <g id="node-decision-now">
            <circle cx="405" cy="162" r="15" fill="#2a241c" stroke="#e25b2a" strokeWidth="2.5" />
            <circle cx="405" cy="162" r="5" fill="#e25b2a" />
            <text x="405" y="138" fill="#f4efe6" fontFamily="monospace" fontSize="9.5" textAnchor="middle">FTS5 + Ollama</text>
          </g>

          <g id="node-decision-old" opacity="0.45">
            <circle cx="442" cy="246" r="13" fill="#2a241c" stroke="#8d8274" strokeWidth="2" strokeDasharray="3 2" />
            <circle cx="442" cy="246" r="4" fill="#8d8274" />
            <text x="442" y="275" fill="#b7aa98" fontFamily="monospace" fontSize="9" textAnchor="middle">keyword-only (ended)</text>
          </g>

          <g id="node-bug">
            <circle cx="525" cy="180" r="13" fill="#2a241c" stroke="#d9cbb8" strokeWidth="2" />
            <circle cx="525" cy="180" r="4" fill="#e25b2a" />
            <text x="525" y="207" fill="#d9cbb8" fontFamily="monospace" fontSize="9" textAnchor="middle">bug #14 (fixed)</text>
          </g>

          <g id="node-episode">
            <circle cx="315" cy="268" r="12" fill="#2a241c" stroke="#8d8274" strokeWidth="2" />
            <circle cx="315" cy="268" r="3.5" fill="#8d8274" />
            <text x="295" y="272" fill="#b7aa98" fontFamily="monospace" fontSize="9" textAnchor="end">episode: session #42</text>
          </g>
        </svg>

        <div className="mt-2 px-3 py-1.5 rounded-lg bg-vault-surface/80 border border-vault-stone/20 flex flex-wrap items-center justify-between gap-1 text-[11px] font-mono">
          <span className="text-vault-sand">
            <strong className="text-vault-rust">{timeMode === "past" ? "TIME TRAVEL:" : "VIEW:"}</strong>{" "}
            {timeMode === "past" ? "Showing historical fact before supersede" : "Current active graph state"}
          </span>
          <span className="text-vault-taupe">{timeMode === "past" ? "as_of: 2026-10-06" : "valid_at: now"}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {MCP_SIMULATIONS.map((sim) => (
            <button
              key={sim.key}
              type="button"
              onClick={() => runSimulation(sim)}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                activeSim.key === sim.key
                  ? "bg-vault-rust text-vault-cream border-vault-rust"
                  : "bg-vault-surface/70 text-vault-sand border-vault-stone/30 hover:border-vault-sand/60"
              }`}
            >
              {sim.label}
            </button>
          ))}
        </div>

        <div className="code-surface rounded-xl p-3.5 font-mono text-xs overflow-x-auto">
          <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-vault-stone mb-2">
            <span>{activeSim.title}</span>
            <span className="text-vault-rust">{activeSim.badge}</span>
          </div>
          <pre className="text-vault-sand leading-relaxed whitespace-pre-wrap break-words">{activeSim.payload}</pre>
        </div>
      </div>
    </div>
  );
}
