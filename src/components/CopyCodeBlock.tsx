"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CopyCodeBlock({ code, title }: { code: string; title?: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="code-surface rounded-xl overflow-hidden min-w-0 max-w-full">
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-vault-stone/20 bg-vault-surface/40">
        <span className="font-mono text-[11px] text-vault-taupe truncate">{title || "Terminal"}</span>
        <button
          type="button"
          onClick={onCopy}
          className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-vault-surface hover:bg-vault-border text-vault-cream font-mono text-[11px] transition-colors"
        >
          {copied ? <Check className="w-3 h-3 text-vault-rust" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="p-4 font-mono text-xs sm:text-sm text-vault-sand overflow-x-auto leading-relaxed">
        {code}
      </pre>
    </div>
  );
}
