import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";

export const metadata: Metadata = {
  title: "Documentation & Quickstart",
  description: "Install RustGraph, configure blake3 token authentication, connect Cursor or Claude Code, explore HTTP routes, and troubleshoot common setup issues.",
  alternates: { canonical: "/docs" },
};

const HTTP_ROUTES = [
  { method: "GET", path: "/v1/health", purpose: "Returns llm_enabled (always false) and mode. No token required." },
  { method: "GET", path: "/v1/metrics", purpose: "Prometheus text metrics, including process memory." },
  { method: "GET", path: "/ui", purpose: "Embedded force-directed graph explorer. No token required to load page." },
  { method: "GET", path: "/v1/groups", purpose: "List groups accessible by the Bearer token with item counts." },
  { method: "GET", path: "/v1/graph?group_id=&page=", purpose: "Paginated nodes and edges (max 500 nodes per page)." },
  { method: "POST", path: "/v1/entities, /v1/edges, /v1/episodes", purpose: "Save an entity, typed edge, or coding session episode." },
  { method: "GET", path: "/v1/search?q=&group_id=", purpose: "Keyword search over stored episodes." },
  { method: "GET", path: "/v1/entities/{id}/timeline", purpose: "All facts of one entity, optionally filtered by valid_at." },
  { method: "POST", path: "/v1/entities/{id}/merge", purpose: "Merge duplicate entities (undo via POST /v1/merges/{id}/undo)." },
  { method: "GET", path: "/v1/reviews?group_id=", purpose: "Facts flagged by the contradiction check." },
  { method: "GET / POST", path: "/v1/export, /v1/import", purpose: "JSONL export and import of an entire project group." },
  { method: "DELETE", path: "/v1/groups/{id}", purpose: "Soft delete a group (requires header X-Confirm-Delete: true)." },
  { method: "POST", path: "/mcp", purpose: "Model Context Protocol (JSON-RPC) endpoint with 25+ tools." },
];

const TROUBLESHOOTING = [
  { problem: "New tools do not show up in Claude Code", fix: "Start a new chat; an open chat keeps the tool list it started with." },
  { problem: '"RUSTGRAPH_TOKEN is not set"', fix: "Run setup-memory.bat, then restart VS Code or Cursor." },
  { problem: "Wrong project's memory at session start", fix: 'Ask the AI to link this folder to the right project (memory_link_folder).' },
  { problem: "The rustgraph server is missing", fix: "Run python scripts/install_user.py, then restart VS Code or Cursor." },
  { problem: "Graph page asks for password again", fix: "The saved token was wrong or cleared; paste it via copy-memory-password.bat." },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-vault-bg text-vault-cream">
      <SiteHeader />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12 overflow-x-clip">
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">Documentation</span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-vault-cream">RustGraph Quickstart &amp; Reference</h1>
          <p className="text-vault-taupe text-base sm:text-lg max-w-2xl">
            Run a self-hosted bitemporal memory vault on 1 CPU core and 128 MB RAM, then connect Cursor or Claude Code in minutes.
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">1. Run the Local Vault</h2>
          <CopyCodeBlock
            title="Start RustGraph server"
            code={`git clone https://github.com/vishvajeet2012/RustGraph.git
cd RustGraph
cargo run -p rustgraph -- serve --config config/default.toml --db rustgraph.sqlite

# Graph UI: http://127.0.0.1:8080/ui`}
          />
          <p className="text-sm text-vault-taupe">
            Note: <code className="font-mono text-vault-sand">config/default.toml</code> ships with an empty token hash, so authenticated calls are refused until you set <code className="font-mono text-vault-sand">auth.token_blake3_hex</code>.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">2. Generate a Blake3 Token Hash</h2>
          <CopyCodeBlock
            title="Token hashing CLI"
            code={`printf '%s' "$TOKEN" | rustgraph hash-token`}
          />
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">3. HTTP API &amp; MCP Routes</h2>
          <div className="overflow-x-auto card-surface rounded-2xl">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-vault-stone/25 bg-vault-deep/60 font-mono text-vault-sand">
                <tr>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Path</th>
                  <th className="px-4 py-3">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-vault-stone/15">
                {HTTP_ROUTES.map((r) => (
                  <tr key={r.path}>
                    <td className="px-4 py-3 font-mono text-vault-rust font-semibold whitespace-nowrap">{r.method}</td>
                    <td className="px-4 py-3 font-mono text-vault-cream whitespace-nowrap">{r.path}</td>
                    <td className="px-4 py-3 text-vault-taupe">{r.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">4. Troubleshooting</h2>
          <div className="overflow-x-auto card-surface rounded-2xl">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-vault-stone/25 bg-vault-deep/60 font-mono text-vault-sand">
                <tr>
                  <th className="px-4 py-3">Problem</th>
                  <th className="px-4 py-3">Fix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-vault-stone/15">
                {TROUBLESHOOTING.map((t) => (
                  <tr key={t.problem}>
                    <td className="px-4 py-3 font-medium text-vault-cream">{t.problem}</td>
                    <td className="px-4 py-3 text-vault-taupe">{t.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="flex flex-wrap gap-3 pt-4">
          <Link href="/integrations/cursor" className="px-4 py-2.5 rounded-xl bg-vault-rust text-vault-cream text-sm font-semibold">Cursor Setup Guide &rarr;</Link>
          <Link href="/integrations/claude-code" className="px-4 py-2.5 rounded-xl bg-vault-surface border border-vault-stone/30 text-vault-cream text-sm font-semibold">Claude Code Hooks &rarr;</Link>
          <Link href="/mcp-tools" className="px-4 py-2.5 rounded-xl bg-vault-surface border border-vault-stone/30 text-vault-cream text-sm font-semibold">25+ MCP Tools &rarr;</Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
