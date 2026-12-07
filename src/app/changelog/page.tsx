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
            <h2 className="font-display text-xl font-bold text-vault-cream">main (Dec 7, 2026) — Module-Scoped Items, FACTS Fields &amp; CI</h2>
            <span className="font-mono text-xs px-2.5 py-1 rounded bg-vault-deep text-vault-rust border border-vault-stone/25">Latest</span>
          </div>
          <ul className="space-y-2 text-sm text-vault-taupe list-disc pl-5">
            <li><strong className="text-vault-cream">Module/feature item scoping &amp; <code className="font-mono text-vault-sand">test</code> kind:</strong> <code className="font-mono text-vault-sand">memory_add_item</code> now accepts <code className="font-mono text-vault-sand">module_id</code> and <code className="font-mono text-vault-sand">feature_id</code> (linking to the closest feature, module, or project) plus a new <code className="font-mono text-vault-sand">test</code> kind. Session briefs group items per module (5 per module, rest counted), cap decisions to the 8 newest, and list project-level items under <code className="font-mono text-vault-sand">Unsorted</code>.</li>
            <li><strong className="text-vault-cream">Smarter <code className="font-mono text-vault-sand">FACTS:</code> Stop hook:</strong> <code className="font-mono text-vault-sand">scripts/memory_reminder.py</code> supports optional <code className="font-mono text-vault-sand">module=</code>, <code className="font-mono text-vault-sand">feature=</code>, and <code className="font-mono text-vault-sand">project=</code> fields, preserves line breaks and code-fenced blocks, ignores temp/scratchpad edits, and skips blocking when the vault is unreachable.</li>
            <li><strong className="text-vault-cream">URL password guard &amp; <code className="font-mono text-vault-sand">allow_secret</code>:</strong> The secret scanner now rejects passwords embedded in URLs (<code className="font-mono text-vault-sand">scheme://user:password@host</code>) while still allowing placeholders (<code className="font-mono text-vault-sand">&lt;password&gt;</code>, <code className="font-mono text-vault-sand">&#36;&#123;DB_PASS&#125;</code>), and write tools accept <code className="font-mono text-vault-sand">allow_secret: true</code> when explicitly requested.</li>
            <li><strong className="text-vault-cream">SQLite batch &amp; systemd stability:</strong> Keeps SQLite temp data in memory (<code className="font-mono text-vault-sand">temp_store=MEMORY</code>) for <code className="font-mono text-vault-sand">ProtectSystem=strict</code> environments, and closes/replaces pooled connections after a failed batch transaction.</li>
            <li><strong className="text-vault-cream">GitHub Actions CI &amp; Linux binary:</strong> Runs <code className="font-mono text-vault-sand">cargo test</code>, <code className="font-mono text-vault-sand">cargo clippy</code>, and <code className="font-mono text-vault-sand">scripts/test_hooks.py</code> on every push/PR, and uploads the <code className="font-mono text-vault-sand">rustgraph-linux-x86_64</code> release binary from <code className="font-mono text-vault-sand">main</code>.</li>
          </ul>
        </article>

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
