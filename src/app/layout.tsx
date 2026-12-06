import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { FAQS } from "@/data/rustgraph";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rustgraph.dev";

export const viewport: Viewport = {
  themeColor: "#1a1814",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RustGraph — Self-Hosted Long-Term Memory & MCP Knowledge Graph for AI Coding Assistants",
    template: "%s | RustGraph",
  },
  description:
    "RustGraph is a self-hosted, bitemporal knowledge graph in one small Rust binary with SQLite and MCP. Give Cursor and Claude Code persistent per-project memory with 128 MB RAM and zero server-side LLMs.",
  keywords: [
    "RustGraph",
    "MCP server",
    "Model Context Protocol",
    "AI coding assistant memory",
    "Cursor MCP memory",
    "Claude Code long-term memory",
    "bitemporal knowledge graph",
    "Rust SQLite MCP",
    "self-hosted AI memory",
    "SQLite FTS5 vector search",
  ],
  authors: [{ name: "vishvajeet2012", url: "https://github.com/vishvajeet2012/RustGraph" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "RustGraph",
    title: "RustGraph — Long-Term Memory Vault for AI Coding Assistants",
    description:
      "One small Rust binary + SQLite + 25+ MCP tools. Bitemporal project memory for Cursor and Claude Code with zero server-side LLMs.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RustGraph — Long-Term Memory for AI Coding Assistants",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RustGraph — Self-Hosted MCP Memory Vault",
    description:
      "Long-term bitemporal knowledge graph for Cursor & Claude Code in one Rust binary + SQLite (128 MB RAM, 0 server LLMs).",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "RustGraph",
        url: SITE_URL,
        description: "Self-hosted bitemporal knowledge graph and MCP memory vault for AI coding assistants.",
      },
      {
        "@type": "SoftwareApplication",
        name: "RustGraph",
        alternateName: "RustGraph Memory Vault",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Linux, Windows, macOS",
        softwareVersion: "0.1.0",
        license: "https://opensource.org/licenses/MIT",
        url: "https://github.com/vishvajeet2012/RustGraph",
        codeRepository: "https://github.com/vishvajeet2012/RustGraph",
        programmingLanguage: ["Rust", "Python", "SQL"],
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description:
          "Long-term memory for AI coding assistants. A self-hosted bitemporal knowledge graph in one small Rust binary with SQLite and Model Context Protocol (MCP) support.",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased selection:bg-vault-rust/30 selection:text-vault-cream">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
