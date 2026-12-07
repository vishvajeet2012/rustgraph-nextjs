import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";

export const metadata: Metadata = {
  title: "Claude Code Long-Term Memory & Hooks Setup",
  description: "Wire RustGraph into Claude Code via ~/.claude/settings.json hooks and MCP so every session auto-loads project context and captures concise FACTS: on stop.",
  alternates: { canonical: "/integrations/claude-code" },
};

export default function ClaudeCodeIntegrationPage() {
  return (
    <div className="min-h-screen bg-vault-bg text-vault-cream">
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10 overflow-x-clip">
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">IDE Integration</span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-vault-cream">Persistent Memory for Claude Code</h1>
          <p className="text-vault-taupe text-base sm:text-lg">
            RustGraph registers one MCP server (<code className="font-mono text-vault-sand">rustgraph</code>) and two lightweight Python 3 hooks inside <code className="font-mono text-vault-sand">~/.claude/settings.json</code> so every project folder gets automatic context injection.
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">How the Two Hooks Work</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <article className="card-surface rounded-2xl p-5 space-y-2">
              <code className="font-mono text-xs text-vault-rust">scripts/memory_context.py</code>
              <h3 className="font-display text-lg font-bold text-vault-cream">Session Start Brief</h3>
              <p className="text-sm text-vault-taupe">Matches the active directory to a project group and injects per-module open bugs, todos, and tests (plus Unsorted fallback), the 8 newest decisions, every module/feature status, and the last 3 sessions.</p>
            </article>
            <article className="card-surface rounded-2xl p-5 space-y-2">
              <code className="font-mono text-xs text-vault-rust">scripts/memory_reminder.py</code>
              <h3 className="font-display text-lg font-bold text-vault-cream">Stop Hook (FACTS: Only)</h3>
              <p className="text-sm text-vault-taupe">If project files changed after the last memory update, asks once for structured <code className="font-mono text-vault-sand">FACTS:</code> lines (<code className="font-mono text-vault-sand">decision</code>, <code className="font-mono text-vault-sand">todo</code>, <code className="font-mono text-vault-sand">bug</code>, <code className="font-mono text-vault-sand">test</code> with optional <code className="font-mono text-vault-sand">module=</code>, <code className="font-mono text-vault-sand">feature=</code>, <code className="font-mono text-vault-sand">project=</code>). Ignores scratchpad edits and skips blocking if the vault is unreachable.</p>
            </article>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">Structured Stop Hook Format</h2>
          <CopyCodeBlock
            title="FACTS: capture format"
            code={`FACTS:
decision | token-auth | module=api | Store only blake3 token digest in auth.token_blake3_hex
bug      | fix-14     | module=storage | Close pooled connection after a failed batch transaction
test     | hook-suite | module=scripts | Verified FACTS parser, URL password guard, and vault-down bypass`}
          />
          <p className="text-sm text-vault-taupe">
            After running <code className="font-mono text-vault-sand">python scripts/install_user.py</code>, start a brand-new Claude Code chat so it loads the full 25+ MCP tool list.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
