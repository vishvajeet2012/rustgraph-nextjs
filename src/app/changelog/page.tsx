import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Release history and milestones for RustGraph, the self-hosted bitemporal MCP memory vault.",
  alternates: { canonical: "/changelog" },
};

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-vault-bg text-vault-cream">
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10 overflow-x-clip">
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">Release History</span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-vault-cream">Changelog</h1>
          <p className="text-vault-taupe text-base sm:text-lg">
            Public milestones from <a href="https://github.com/vishvajeet2012/RustGraph" target="_blank" rel="noopener noreferrer" className="text-vault-sand underline decoration-vault-rust/60">vishvajeet2012/RustGraph</a>.
          </p>
        </div>

        <article className="card-surface rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-vault-stone/20 pb-3">
            <h2 className="font-display text-xl font-bold text-vault-cream">v0.1.0 — Initial Public Release</h2>
            <span className="font-mono text-xs px-2.5 py-1 rounded bg-vault-deep text-vault-rust border border-vault-stone/25">MIT License</span>
          </div>
          <ul className="space-y-2 text-sm text-vault-taupe list-disc pl-5">
            <li>12-crate Cargo workspace with SQLite, 9 forward-only migrations, FTS5 full-text search, and optional Ollama vector embeddings.</li>
            <li>Streamable HTTP MCP server (<code className="font-mono text-vault-sand">POST /mcp</code>) with 25+ tools including <code className="font-mono text-vault-sand">memory_project_context</code>, <code className="font-mono text-vault-sand">memory_supersede</code>, <code className="font-mono text-vault-sand">memory_batch</code>, and <code className="font-mono text-vault-sand">memory_cleanup_report</code>.</li>
            <li>Embedded force-directed graph explorer at <code className="font-mono text-vault-sand">/ui</code> with 10-second Live mode and history panel.</li>
            <li>Automated Python 3 hooks and local MCP helper for Claude Code and Cursor (<code className="font-mono text-vault-sand">scripts/install_user.py</code> &amp; <code className="font-mono text-vault-sand">setup-memory.bat</code>).</li>
          </ul>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
