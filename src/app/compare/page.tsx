import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Compare RustGraph vs Markdown Files & Cloud AI Memory",
  description: "Architectural comparison of RustGraph (self-hosted Rust + SQLite + bitemporal MCP) vs static CLAUDE.md/Markdown files vs cloud-hosted LLM memory services.",
  alternates: { canonical: "/compare" },
};

const ROWS = [
  { dim: "Deployment Footprint", rg: "Single Rust binary + SQLite (1 core, 128 MB RAM)", md: "Static files in Git repo", cloud: "Managed cloud / multi-container stack" },
  { dim: "Server-Side LLM Required", rg: "No (llm_enabled is always false)", md: "No", cloud: "Typically requires LLM API keys for extraction" },
  { dim: "Bitemporal History (as_of)", rg: "Built-in (memory_supersede keeps full history)", md: "Manual Git history only", cloud: "Varies by provider" },
  { dim: "Protocol & IDE Support", rg: "25+ native MCP tools + Cursor & Claude Code hooks", md: "Manual prompt/file loading", cloud: "SDKs / REST / MCP wrappers" },
  { dim: "Semantic Meaning Search", rg: "SQLite FTS5 + AI terms + optional local Ollama", md: "Keyword grep only", cloud: "Cloud vector DB + hosted embeddings" },
  { dim: "Graph Hygiene & Undo", rg: "memory_cleanup_report, memory_merge, undo", md: "Manual editing", cloud: "Limited manual inspection" },
  { dim: "Data Ownership & Privacy", rg: "100% local SQLite + JSONL export + MIT license", md: "100% local", cloud: "Third-party cloud storage" },
];

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-vault-bg text-vault-cream">
      <SiteHeader />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10 overflow-x-clip">
        <div className="space-y-3 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">Architectural Comparison</span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-vault-cream">Why RustGraph for AI Coding Memory?</h1>
          <p className="text-vault-taupe text-base sm:text-lg">
            How a self-hosted bitemporal Rust + SQLite MCP vault compares against flat Markdown notes and cloud-hosted memory APIs.
          </p>
        </div>

        <div className="overflow-x-auto card-surface rounded-2xl">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-vault-stone/25 bg-vault-deep/70 font-mono">
              <tr>
                <th className="px-4 py-3.5 text-vault-taupe">Capability</th>
                <th className="px-4 py-3.5 text-vault-rust">RustGraph (Self-Hosted)</th>
                <th className="px-4 py-3.5 text-vault-sand">Plain CLAUDE.md / Markdown</th>
                <th className="px-4 py-3.5 text-vault-sand">Cloud Memory APIs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-vault-stone/15">
              {ROWS.map((r) => (
                <tr key={r.dim}>
                  <td className="px-4 py-3.5 font-semibold text-vault-cream">{r.dim}</td>
                  <td className="px-4 py-3.5 text-vault-cream bg-vault-rust/5">{r.rg}</td>
                  <td className="px-4 py-3.5 text-vault-taupe">{r.md}</td>
                  <td className="px-4 py-3.5 text-vault-taupe">{r.cloud}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
