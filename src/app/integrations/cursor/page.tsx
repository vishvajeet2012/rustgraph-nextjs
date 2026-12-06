import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";

export const metadata: Metadata = {
  title: "Cursor MCP & Persistent Memory Integration",
  description: "Connect RustGraph to Cursor IDE via .cursor/mcp.json and .cursor/hooks.json for automatic per-project long-term memory across every chat.",
  alternates: { canonical: "/integrations/cursor" },
};

export default function CursorIntegrationPage() {
  return (
    <div className="min-h-screen bg-vault-bg text-vault-cream">
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10 overflow-x-clip">
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">IDE Integration</span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-vault-cream">Give Cursor Persistent Project Memory</h1>
          <p className="text-vault-taupe text-base sm:text-lg">
            Cursor automatically picks up <code className="font-mono text-vault-sand">.cursor/mcp.json</code> and <code className="font-mono text-vault-sand">.cursor/hooks.json</code> in your repository, or globally in <code className="font-mono text-vault-sand">~/.cursor/hooks.json</code> after running the user installer.
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">Step 1: Install User Hooks &amp; Token</h2>
          <CopyCodeBlock
            title="Install globally for Cursor (Python 3, zero extra packages)"
            code={`# Windows 1-Click:
setup-memory.bat

# Cross-platform:
python scripts/install_user.py

# Undo anytime:
python scripts/install_user.py uninstall`}
          />
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">Step 2: Approve the MCP Server in Cursor</h2>
          <div className="card-surface rounded-2xl p-6 space-y-3 text-sm text-vault-taupe leading-relaxed">
            <p>1. Close every Cursor / VS Code window and reopen your project.</p>
            <p>2. Approve the <code className="font-mono text-vault-cream">rustgraph</code> MCP server from <code className="font-mono text-vault-sand">.cursor/mcp.json</code> when prompted.</p>
            <p>3. If your checkout folder name differs from your project ID, simply tell Cursor: <em className="text-vault-cream">&ldquo;link this folder to project my-app&rdquo;</em> (<code className="font-mono text-vault-sand">memory_link_folder</code>).</p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">Step 3: Optional Local Vector Search with Ollama</h2>
          <CopyCodeBlock
            title="Enable local embeddings (optional)"
            code={`ollama pull nomic-embed-text`}
          />
          <p className="text-sm text-vault-taupe">
            Without Ollama, <code className="font-mono text-vault-sand">memory_meaning_search</code> still works out of the box using SQLite FTS5 plus related terms expanded by the AI model.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
