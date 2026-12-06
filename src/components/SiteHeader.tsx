"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Github, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/docs", label: "Docs" },
  { href: "/mcp-tools", label: "MCP Tools" },
  { href: "/integrations/cursor", label: "Cursor" },
  { href: "/integrations/claude-code", label: "Claude Code" },
  { href: "/architecture", label: "Architecture" },
  { href: "/compare", label: "Compare" },
  { href: "/deploy", label: "Deploy" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-vault-bg/85 border-b border-vault-stone/20">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="RustGraph Home">
          <img src="/logo-mark.svg" alt="RustGraph logo mark" width={36} height={36} className="rounded-lg" />
          <div className="leading-tight">
            <span className="font-display font-bold text-lg tracking-tight text-vault-cream block">RustGraph</span>
            <span className="text-[11px] font-mono text-vault-taupe tracking-wide block -mt-0.5">memory vault</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-vault-taupe" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${active ? "text-vault-rust font-semibold" : "hover:text-vault-cream"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="https://github.com/vishvajeet2012/RustGraph"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-vault-surface border border-vault-stone/30 text-vault-cream hover:border-vault-rust/60 transition-colors"
          >
            <Github className="w-4 h-4 text-vault-sand" />
            <span>GitHub</span>
          </a>
          <Link
            href="/docs"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold bg-vault-rust hover:bg-vault-rustHover text-vault-cream transition-colors shadow-lg shadow-vault-rust/20"
          >
            <span>Quickstart</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg bg-vault-surface border border-vault-stone/30 text-vault-cream"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-vault-stone/20 bg-vault-bg px-4 py-4 grid grid-cols-2 gap-2">
          {[
            { href: "/", label: "Home" },
            ...NAV_LINKS,
            { href: "/security", label: "Security" },
            { href: "/changelog", label: "Changelog" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                pathname === item.href ? "bg-vault-rust/20 text-vault-rust" : "text-vault-sand hover:bg-vault-surface"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
