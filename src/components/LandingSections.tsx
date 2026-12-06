"use client";

import { useEffect, useState } from "react";
import anime from "animejs";
import {
  Copy,
  Check,
  Search,
  Workflow,
  GitCommitHorizontal,
  History,
  Network,
  Database,
  Lock,
  Sparkles,
  Boxes,
  Menu,
  X,
  Github,
  ArrowRight,
  Cpu,
  ShieldCheck,
  GitBranch,
  Terminal,
  Play,
} from "lucide-react";
import { HeroGraph } from "@/components/HeroGraph";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LIFECYCLE_STEPS, MCP_TOOLS, QUICKSTART_TABS, FAQS } from "@/data/rustgraph";

export function LandingPageClient() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lifecycleIdx, setLifecycleIdx] = useState(0);
  const [toolCat, setToolCat] = useState<"all" | "context" | "write" | "temporal" | "hygiene">("all");
  const [toolQuery, setToolQuery] = useState("");
  const [qTab, setQTab] = useState<"local" | "ide" | "auth">("local");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    anime({
      targets: ".hero-stagger",
      translateY: [20, 0],
      opacity: [0, 1],
      delay: anime.stagger(85),
      duration: 700,
      easing: "easeOutCubic",
    });
  }, []);

  useEffect(() => {
    const step = LIFECYCLE_STEPS[lifecycleIdx];
    anime({
      targets: "#lifecycle-progress-line",
      x2: step.progressX,
      duration: 500,
      easing: "easeOutCubic",
    });
    anime({
      targets: "#lifecycle-signal",
      cx: [65, step.progressX],
      duration: 600,
      easing: "easeOutCubic",
    });
  }, [lifecycleIdx]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const filteredTools = MCP_TOOLS.filter((t) => {
    const matchCat = toolCat === "all" || t.cat === toolCat;
    const q = toolQuery.trim().toLowerCase();
    const matchText = !q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  const activeLifecycle = LIFECYCLE_STEPS[lifecycleIdx];
  const activeQuickstart = QUICKSTART_TABS[qTab];

  return (
    <div id="top" className="min-h-screen bg-vault-bg text-vault-cream">
      <SiteHeader />

      <main className="relative bg-grid-pattern overflow-x-clip">
        <div className="vault-glow absolute inset-x-0 top-0 h-[560px] pointer-events-none" />

        {/* Hero */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6">
              <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-vault-surface/90 border border-vault-stone/30 text-xs font-mono text-vault-sand">
                <span className="w-2 h-2 rounded-full bg-vault-rust animate-pulse" />
                <span>MIT Open Source &bull; Single Rust Binary + SQLite + MCP</span>
              </div>

              <h1 className="hero-stagger font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-vault-cream leading-[1.1] break-words">
                Long-Term Memory for <span className="text-vault-rust">AI Coding Assistants.</span>
              </h1>

              <p className="hero-stagger text-base sm:text-lg text-vault-taupe leading-relaxed max-w-xl">
                Stop re-explaining your codebase every new chat. <strong className="text-vault-cream font-semibold">RustGraph</strong> is a self-hosted bitemporal knowledge graph over <code className="font-mono text-vault-sand bg-vault-surface px-1.5 py-0.5 rounded text-sm">POST /mcp</code> that remembers modules, decisions, bugs, and session history&mdash;what is true now, and what was true two months ago.
              </p>

              <div className="hero-stagger flex flex-wrap gap-2.5 text-xs font-mono text-vault-sand">
                <span className="px-3 py-1.5 rounded-lg bg-vault-card border border-vault-stone/25 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-vault-rust" /> 1 Core &bull; 128 MB RAM
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-vault-card border border-vault-stone/25 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-vault-rust" /> Zero Server LLM
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-vault-card border border-vault-stone/25 flex items-center gap-1.5">
                  <GitBranch className="w-3.5 h-3.5 text-vault-rust" /> Cursor &amp; Claude Code
                </span>
              </div>

              <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-2">
                <a href="#quickstart" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-vault-rust hover:bg-vault-rustHover text-vault-cream shadow-xl shadow-vault-rust/25 transition-all">
                  <Terminal className="w-4 h-4" />
                  <span>Run Local Vault</span>
                </a>
                <a href="#mcp-playground" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-vault-surface hover:bg-vault-card border border-vault-stone/35 text-vault-cream transition-all">
                  <Play className="w-4 h-4 text-vault-rust" />
                  <span>Test MCP Graph Live</span>
                </a>
              </div>

              <div className="hero-stagger pt-2">
                <div className="code-surface rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3 w-full max-w-xl min-w-0">
                  <code className="font-mono text-xs sm:text-sm text-vault-sand truncate min-w-0 flex-1">
                    <span className="text-vault-rust select-none">$ </span>cargo run -p rustgraph -- serve --config config/default.toml --db rustgraph.sqlite
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy("hero-cli", "cargo run -p rustgraph -- serve --config config/default.toml --db rustgraph.sqlite")}
                    className="shrink-0 px-2.5 py-1.5 rounded-lg bg-vault-surface hover:bg-vault-border text-vault-cream text-xs font-mono flex items-center gap-1.5 transition-colors"
                  >
                    {copiedId === "hero-cli" ? <Check className="w-3.5 h-3.5 text-vault-rust" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === "hero-cli" ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0 hero-stagger">
              <HeroGraph />
            </div>
          </div>
        </section>

        {/* Resource Footprint Strip */}
        <section className="border-y border-vault-stone/20 bg-vault-deep/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Minimum RAM", val: "128", unit: "MB", note: "One lightweight Rust process, 1 CPU core." },
              { label: "Disk Footprint", val: "100", unit: "MB", note: "Binary, SQLite vault & 7 rolling backups." },
              { label: "MCP Toolset", val: "25", unit: "+", note: "Native JSON-RPC tools over Streamable HTTP." },
              { label: "Server-Side LLMs", val: "0", unit: "required", note: "No API keys on server; optional local Ollama." },
            ].map((m) => (
              <div key={m.label} className="p-4 rounded-xl bg-vault-bg/60 border border-vault-stone/15">
                <div className="font-mono text-xs text-vault-taupe uppercase tracking-wider">{m.label}</div>
                <div className="font-display text-3xl sm:text-4xl font-bold text-vault-cream mt-1">
                  {m.val} <span className="text-vault-rust text-xl">{m.unit}</span>
                </div>
                <p className="text-xs text-vault-stone mt-1">{m.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Automated Lifecycle */}
        <section id="lifecycle" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">Zero-Friction Automation</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-vault-cream mt-2">
              Context That Loads &amp; Saves Itself Automatically
            </h2>
            <p className="text-vault-taupe mt-3 leading-relaxed">
              RustGraph wires directly into <strong className="text-vault-cream">Claude Code</strong> and <strong className="text-vault-cream">Cursor</strong> using zero-dependency Python 3 hooks.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 min-w-0 space-y-3">
              {LIFECYCLE_STEPS.map((s, idx) => (
                <button
                  key={s.file}
                  type="button"
                  onClick={() => setLifecycleIdx(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all ${
                    lifecycleIdx === idx
                      ? "bg-vault-surface border-vault-rust/70 shadow-lg"
                      : "bg-vault-card/60 border-vault-stone/25 hover:border-vault-stone/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-semibold ${lifecycleIdx === idx ? "text-vault-rust" : "text-vault-sand"}`}>{s.stepLabel}</span>
                    <code className="font-mono text-[11px] text-vault-taupe">{s.file.replace("scripts/", "")}</code>
                  </div>
                  <h3 className="font-display text-lg font-bold text-vault-cream mt-1.5">{s.shortTitle}</h3>
                  <p className="text-sm text-vault-taupe mt-1">{s.shortDesc}</p>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 min-w-0 card-surface rounded-2xl p-4 sm:p-6 space-y-5 max-w-full">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-vault-stone/20 pb-3">
                <div className="flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-vault-rust" />
                  <span className="font-display font-semibold text-vault-cream text-sm">{activeLifecycle.panelTitle}</span>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-vault-deep text-vault-sand border border-vault-stone/25">{activeLifecycle.file}</span>
              </div>

              <svg viewBox="0 0 560 90" className="w-full h-auto" aria-hidden="true">
                <line x1="65" y1="45" x2="495" y2="45" stroke="#3a3228" strokeWidth="3" strokeLinecap="round" />
                <line id="lifecycle-progress-line" x1="65" y1="45" x2="170" y2="45" stroke="#e25b2a" strokeWidth="3" strokeLinecap="round" />
                <circle id="lifecycle-signal" cx="65" cy="45" r="6" fill="#e25b2a" />
                <g>
                  <circle cx="65" cy="45" r="18" fill="#2a241c" stroke="#e25b2a" strokeWidth="2.5" />
                  <text x="65" y="49" fill="#f4efe6" fontFamily="monospace" fontSize="11" fontWeight="600" textAnchor="middle">01</text>
                  <text x="65" y="80" fill="#b7aa98" fontSize="10.5" textAnchor="middle">Folder Match</text>
                </g>
                <g>
                  <circle cx="280" cy="45" r="18" fill="#2a241c" stroke="#d9cbb8" strokeWidth="2" />
                  <text x="280" y="49" fill="#f4efe6" fontFamily="monospace" fontSize="11" fontWeight="600" textAnchor="middle">02</text>
                  <text x="280" y="80" fill="#b7aa98" fontSize="10.5" textAnchor="middle">MCP Query</text>
                </g>
                <g>
                  <circle cx="495" cy="45" r="18" fill="#2a241c" stroke="#8d8274" strokeWidth="2" />
                  <text x="495" y="49" fill="#f4efe6" fontFamily="monospace" fontSize="11" fontWeight="600" textAnchor="middle">03</text>
                  <text x="495" y="80" fill="#b7aa98" fontSize="10.5" textAnchor="middle">FACTS: Sync</text>
                </g>
              </svg>

              <div className="code-surface rounded-xl p-4 font-mono text-xs text-vault-sand leading-relaxed">
                <pre className="whitespace-pre-wrap">{activeLifecycle.code}</pre>
              </div>

              <div className="p-3.5 rounded-xl bg-vault-deep/60 border border-vault-stone/20 text-xs text-vault-taupe flex items-start gap-2.5">
                <GitCommitHorizontal className="w-4 h-4 text-vault-rust shrink-0 mt-0.5" />
                <span>{activeLifecycle.note}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 25+ MCP Tools Explorer */}
        <section id="tools" className="border-t border-vault-stone/20 bg-vault-deep/40 py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">Model Context Protocol</span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-vault-cream mt-2">
                  25+ Purpose-Built MCP Memory Tools
                </h2>
                <p className="text-vault-taupe mt-2.5">
                  Read timelines, batch-write facts atomically, supersede outdated decisions, and clean up duplicate entities.
                </p>
              </div>
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-vault-stone absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={toolQuery}
                  onChange={(e) => setToolQuery(e.target.value)}
                  placeholder="Filter MCP tools..."
                  aria-label="Filter MCP tools"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-vault-card border border-vault-stone/30 text-sm text-vault-cream placeholder-vault-stone focus:outline-none focus:border-vault-rust"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {(["all", "context", "write", "temporal", "hygiene"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setToolCat(cat)}
                  className={`px-3.5 py-1.5 rounded-lg border text-xs font-mono capitalize transition-all ${
                    toolCat === cat
                      ? "bg-vault-rust text-vault-cream border-vault-rust"
                      : "bg-vault-surface/70 text-vault-sand border-vault-stone/30 hover:border-vault-sand/60"
                  }`}
                >
                  {cat === "all" ? "All Tools" : cat}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTools.map((t) => (
                <article key={t.name} className="card-surface rounded-xl p-4 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <code className="font-mono text-xs sm:text-sm font-semibold text-vault-cream break-all">{t.name}</code>
                      <span className="shrink-0 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-vault-deep text-vault-rust border border-vault-stone/25">{t.cat}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-vault-taupe leading-relaxed">{t.desc}</p>
                  </div>
                  <div className="pt-2 border-t border-vault-stone/15 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopy(t.name, t.name)}
                      className="text-[11px] font-mono text-vault-sand hover:text-vault-rust transition-colors"
                    >
                      {copiedId === t.name ? "Copied!" : "Copy tool name ->"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">12-Crate Rust Workspace</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-vault-cream mt-2">
              Engineered for Speed, Privacy &amp; Determinism
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: History, title: "Bitemporal Truth", body: "Facts are ended via memory_supersede rather than deleted, enabling exact as_of historical project reconstruction." },
              { icon: Network, title: "Embedded /ui Dashboard", body: "Served directly via rust-embed with force-directed graph visualization, neighbor focus, type filters, and 10s Live refresh." },
              { icon: Database, title: "Hybrid FTS5 + Vectors", body: "Meaning search works out of the box via SQLite FTS5 + AI-expanded terms, with optional local Ollama (nomic-embed-text)." },
              { icon: Lock, title: "Blake3 Bearer Auth", body: "Stores only the blake3 token digest in auth.token_blake3_hex. All routes except /v1/health and /ui require Bearer auth." },
              { icon: Sparkles, title: "Graph Hygiene & Undo", body: "Detect duplicates, contradictions, and 14-day stale todos via memory_cleanup_report, with safe memory_merge and undo." },
              { icon: Boxes, title: "Per-Project Groups", body: "Isolate each repo in its own group while personal facts live in default. Full JSONL export and import built in." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="card-surface rounded-2xl p-6 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-vault-surface border border-vault-rust/40 flex items-center justify-center text-vault-rust">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-vault-cream">{item.title}</h3>
                  <p className="text-sm text-vault-taupe leading-relaxed">{item.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Quickstart */}
        <section id="quickstart" className="border-t border-vault-stone/20 bg-vault-deep/50 py-20 lg:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">Deploy in Minutes</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-vault-cream mt-2">
                Start Your Self-Hosted Memory Vault
              </h2>
            </div>

            <div className="card-surface rounded-2xl overflow-hidden">
              <div className="flex flex-wrap border-b border-vault-stone/20 bg-vault-deep/70 px-3 pt-3 gap-2">
                {(["local", "ide", "auth"] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setQTab(key)}
                    className={`px-4 py-2.5 rounded-t-xl font-mono text-xs transition-colors ${
                      qTab === key
                        ? "font-semibold bg-vault-surface text-vault-cream border-t border-x border-vault-stone/30"
                        : "font-medium text-vault-taupe hover:text-vault-cream"
                    }`}
                  >
                    {QUICKSTART_TABS[key].label}
                  </button>
                ))}
              </div>
              <div className="p-4 sm:p-6 space-y-4 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm text-vault-taupe">{activeQuickstart.desc}</p>
                  <button
                    type="button"
                    onClick={() => handleCopy("qtab", activeQuickstart.code)}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-vault-rust hover:bg-vault-rustHover text-vault-cream text-xs font-mono flex items-center gap-1.5"
                  >
                    {copiedId === "qtab" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === "qtab" ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <pre className="code-surface rounded-xl p-4 font-mono text-xs sm:text-sm text-vault-sand overflow-x-auto leading-relaxed">
                  {activeQuickstart.code}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* AEO / GEO FAQ */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="text-center mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">Technical Q&amp;A</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-vault-cream mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="card-surface rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-display font-semibold text-vault-cream text-base">{item.q}</span>
                    <span className={`font-mono text-vault-rust text-lg shrink-0 transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-vault-taupe leading-relaxed">{item.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
