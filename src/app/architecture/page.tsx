import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";

export const metadata: Metadata = {
  title: "Architecture & Bitemporal Knowledge Graph",
  description: "Explore RustGraph's 12-crate Rust workspace, SQLite FTS5 + vector storage, bitemporal memory_supersede versioning, and embedded /ui graph dashboard.",
  alternates: { canonical: "/architecture" },
};

const CRATES = [
  { name: "crates/graph-core", role: "Pure domain types, validation (GroupId, EntityId, RFC3339 timestamps), zero DB or HTTP dependencies." },
  { name: "crates/storage", role: "SQLite repositories (sqlx), FTS5 full-text search, project context queries, vectors, and hygiene." },
  { name: "crates/api", role: "Axum 0.8 HTTP routes, Streamable HTTP MCP handler (src/mcp.rs), blake3 Bearer auth, embedded /ui." },
  { name: "crates/rustgraph", role: "CLI binary entrypoint supporting serve and hash-token commands on Tokio." },
  { name: "temporal / retrieval / ingestion / extraction / resolver / jobs / llm / mcp", role: "Modular workspace crates separating graph operations, bitemporal rules, and background tasks." },
];

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-vault-bg text-vault-cream">
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12 overflow-x-clip">
        <div className="space-y-3 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">12-Crate Rust Workspace</span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-vault-cream">Bitemporal Knowledge Graph Architecture</h1>
          <p className="text-vault-taupe text-base sm:text-lg">
            Designed as one self-contained Rust binary with SQLite, forward-only migrations, and an embedded force-directed dashboard at <code className="font-mono text-vault-sand">/ui</code>.
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">Graph Data Model</h2>
          <CopyCodeBlock
            title="Project memory topology"
            code={`project ─has_module→ module ─has_feature→ feature ─status→ (current state, with dates)
project / module / feature ─todo→ task
project / module / feature ─bug→  bug
project / module / feature ─test→ test result
project ─decision→   decision
session notes are stored as episodes`}
          />
          <p className="text-sm text-vault-taupe leading-relaxed">
            When a fact changes, <code className="font-mono text-vault-sand">memory_supersede</code> ends the old fact instead of deleting it and records a new validity start date. Querying <code className="font-mono text-vault-sand">memory_project_context</code> with <code className="font-mono text-vault-sand">as_of</code> replays exact historical state.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">Workspace Layout</h2>
          <div className="space-y-3">
            {CRATES.map((c) => (
              <div key={c.name} className="card-surface rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <code className="font-mono text-sm font-semibold text-vault-rust">{c.name}</code>
                <p className="text-sm text-vault-taupe sm:max-w-xl">{c.role}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
