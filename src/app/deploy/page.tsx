import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";

export const metadata: Metadata = {
  title: "Self-Hosting & Linux Production Deploy",
  description: "Cross-compile RustGraph for Linux musl with cargo-zigbuild, configure rolling SQLite backups, HTTPS reverse proxy, and Prometheus /v1/metrics.",
  alternates: { canonical: "/deploy" },
};

export default function DeployPage() {
  return (
    <div className="min-h-screen bg-vault-bg text-vault-cream">
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10 overflow-x-clip">
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-vault-rust">Self-Hosting &amp; Operations</span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-vault-cream">Deploy RustGraph to Linux</h1>
          <p className="text-vault-taupe text-base sm:text-lg">
            Download the pre-built <code className="font-mono text-vault-sand">rustgraph-linux-x86_64</code> artifact from GitHub Actions CI on <code className="font-mono text-vault-sand">main</code>, or cross-compile on your workstation (never on the server) using <code className="font-mono text-vault-sand">cargo-zigbuild</code> for a static <code className="font-mono text-vault-sand">x86_64-unknown-linux-musl</code> binary.
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">1. CI Release Artifact or Cross-Compile</h2>
          <CopyCodeBlock
            title="Build static Linux musl binary (optional local build)"
            code={`python -m pip install ziglang && cargo install --locked cargo-zigbuild   # once

CARGO_ZIGBUILD_ZIG_PATH="<python site-packages>/ziglang/zig.exe" \
  cargo zigbuild --release --target x86_64-unknown-linux-musl -p rustgraph`}
          />
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-vault-cream">2. Safe Zero-Surprise Rollout Checklist</h2>
          <div className="card-surface rounded-2xl p-6 space-y-2.5 text-sm text-vault-taupe leading-relaxed">
            <p>1. Test the new binary against a backup copy of the SQLite vault on an alternate port.</p>
            <p>2. Stop the service and back up <code className="font-mono text-vault-sand">/var/lib/rustgraph/vault.sqlite*</code> to <code className="font-mono text-vault-sand">/var/lib/rustgraph/backup-&lt;time&gt;/</code> (keep 7 newest copies).</p>
            <p>3. Preserve the previous binary at <code className="font-mono text-vault-sand">/opt/rustgraph/rustgraph.prev</code>, install the new binary, and restart (SQLite uses <code className="font-mono text-vault-sand">temp_store=MEMORY</code> for <code className="font-mono text-vault-sand">ProtectSystem=strict</code> systemd units).</p>
            <p>4. Publish HTTPS via a reverse proxy (Caddy/Nginx) and scrape <code className="font-mono text-vault-sand">GET /v1/metrics</code> for Prometheus memory telemetry.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
