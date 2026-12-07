import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";

export const metadata: Metadata = {
  title: "Security, Privacy & Blake3 Authentication",
  description: "How RustGraph secures your AI coding memory: blake3 token hashing, localhost-first binding, zero server-side LLMs, and soft-delete confirmation headers.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-vault-bg text-vault-cream">
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10 overflow-x-clip">
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">Security &amp; Privacy</span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-vault-cream">Local-First, Zero Server LLMs</h1>
          <p className="text-vault-taupe text-base sm:text-lg">
            Your codebase decisions, bugs, and session episodes stay inside your own SQLite file—never sent to third-party memory clouds.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <article className="card-surface rounded-2xl p-5 space-y-2">
            <h2 className="font-display text-lg font-bold text-vault-cream">Blake3 Digest Storage</h2>
            <p className="text-sm text-vault-taupe">Only the <code className="font-mono text-vault-sand">blake3</code> hex digest is stored in <code className="font-mono text-vault-sand">auth.token_blake3_hex</code>. Plaintext tokens never touch server config.</p>
          </article>
          <article className="card-surface rounded-2xl p-5 space-y-2">
            <h2 className="font-display text-lg font-bold text-vault-cream">Fail-Closed Defaults</h2>
            <p className="text-sm text-vault-taupe"><code className="font-mono text-vault-sand">config/default.toml</code> ships with an empty hash, refusing all authenticated routes until configured.</p>
          </article>
          <article className="card-surface rounded-2xl p-5 space-y-2">
            <h2 className="font-display text-lg font-bold text-vault-cream">Zero Server-Side Models</h2>
            <p className="text-sm text-vault-taupe"><code className="font-mono text-vault-sand">/v1/health</code> always reports <code className="font-mono text-vault-sand">llm_enabled: false</code>. No outbound AI API keys exist on the vault server.</p>
          </article>
          <article className="card-surface rounded-2xl p-5 space-y-2">
            <h2 className="font-display text-lg font-bold text-vault-cream">Guarded Soft Delete</h2>
            <p className="text-sm text-vault-taupe">Deleting a group via <code className="font-mono text-vault-sand">DELETE /v1/groups/&#123;id&#125;</code> performs a soft delete and explicitly requires <code className="font-mono text-vault-sand">X-Confirm-Delete: true</code>.</p>
          </article>
          <article className="card-surface rounded-2xl p-5 space-y-2 sm:col-span-2">
            <h2 className="font-display text-lg font-bold text-vault-cream">Secret &amp; URL Password Guard</h2>
            <p className="text-sm text-vault-taupe">Write tools automatically reject accidental plaintext secrets—including passwords embedded inside URLs (<code className="font-mono text-vault-sand">scheme://user:password@host</code>)—while still allowing placeholders like <code className="font-mono text-vault-sand">&lt;password&gt;</code> or <code className="font-mono text-vault-sand">&#36;&#123;DB_PASS&#125;</code>, plus an explicit <code className="font-mono text-vault-sand">allow_secret: true</code> override when intentionally requested.</p>
          </article>
        </div>

        <CopyCodeBlock
          title="Generate your blake3 token digest"
          code={`printf '%s' "$TOKEN" | rustgraph hash-token`}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
