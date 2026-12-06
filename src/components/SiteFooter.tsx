import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-vault-stone/20 bg-vault-deep py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-4 space-y-3">
          <Link href="/" className="inline-block">
            <img src="/logo.svg" alt="RustGraph memory vault" width={200} height={51} className="max-w-full h-auto" />
          </Link>
          <p className="text-xs text-vault-taupe leading-relaxed max-w-xs">
            Self-hosted bitemporal knowledge graph in one small Rust binary with SQLite and 25+ MCP tools. MIT Licensed.
          </p>
        </div>

        <div className="md:col-span-2 space-y-2 text-sm">
          <div className="font-mono text-xs uppercase text-vault-rust tracking-wider">Product</div>
          <ul className="space-y-1.5 text-vault-taupe">
            <li><Link href="/docs" className="hover:text-vault-cream">Documentation</Link></li>
            <li><Link href="/mcp-tools" className="hover:text-vault-cream">MCP Tools</Link></li>
            <li><Link href="/architecture" className="hover:text-vault-cream">Architecture</Link></li>
            <li><Link href="/compare" className="hover:text-vault-cream">Compare</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2 text-sm">
          <div className="font-mono text-xs uppercase text-vault-rust tracking-wider">Integrations &amp; Ops</div>
          <ul className="space-y-1.5 text-vault-taupe">
            <li><Link href="/integrations/cursor" className="hover:text-vault-cream">Cursor MCP Setup</Link></li>
            <li><Link href="/integrations/claude-code" className="hover:text-vault-cream">Claude Code Hooks</Link></li>
            <li><Link href="/deploy" className="hover:text-vault-cream">Self-Hosting &amp; Deploy</Link></li>
            <li><Link href="/security" className="hover:text-vault-cream">Security &amp; Auth</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2 text-sm">
          <div className="font-mono text-xs uppercase text-vault-rust tracking-wider">Trust &amp; AI Crawlers</div>
          <ul className="space-y-1.5 text-vault-taupe">
            <li><Link href="/changelog" className="hover:text-vault-cream">Changelog</Link></li>
            <li><a href="/llms.txt" className="hover:text-vault-cream font-mono text-xs">llms.txt</a></li>
            <li><a href="/llms-full.txt" className="hover:text-vault-cream font-mono text-xs">llms-full.txt</a></li>
            <li><a href="https://github.com/vishvajeet2012/RustGraph" target="_blank" rel="noopener noreferrer" className="hover:text-vault-cream">GitHub Repo</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-vault-stone/15 flex items-center justify-between text-xs text-vault-taupe">
        <span>Built by vishvajeetshukla</span>
      </div>
    </footer>
  );
}
