import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MCP_TOOLS } from "@/data/rustgraph";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";

export const metadata: Metadata = {
  title: "25+ MCP Tools Reference",
  description: "Complete Model Context Protocol (MCP) tool reference for RustGraph: memory_project_context, memory_supersede, memory_batch, memory_meaning_search, memory_cleanup_report, and more.",
  alternates: { canonical: "/mcp-tools" },
};

export default function McpToolsPage() {
  return (
    <div className="min-h-screen bg-vault-bg text-vault-cream">
      <SiteHeader />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10 overflow-x-clip">
        <div className="space-y-3 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">Model Context Protocol (POST /mcp)</span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-vault-cream">25+ MCP Memory Tools</h1>
          <p className="text-vault-taupe text-base sm:text-lg">
            RustGraph implements Streamable HTTP MCP supporting protocol versions <code className="font-mono text-vault-sand">2025-06-18</code>, <code className="font-mono text-vault-sand">2025-03-26</code>, and <code className="font-mono text-vault-sand">2024-11-05</code>.
          </p>
        </div>

        <CopyCodeBlock
          title="Example JSON-RPC Call — memory_project_context (with historical as_of)"
          code={`{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "memory_project_context",
    "arguments": {
      "group_id": "rustgraph",
      "as_of": "2026-10-06T00:00:00Z"
    }
  }
}`}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MCP_TOOLS.map((tool) => (
            <article key={tool.name} className="card-surface rounded-xl p-5 space-y-2 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono text-sm font-semibold text-vault-cream break-all">{tool.name}</code>
                <span className="shrink-0 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-vault-deep text-vault-rust border border-vault-stone/25">{tool.cat}</span>
              </div>
              <p className="text-sm text-vault-taupe leading-relaxed">{tool.desc}</p>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
