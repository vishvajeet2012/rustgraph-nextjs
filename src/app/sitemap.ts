import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rustgraph.dev";
  const routes = [
    "",
    "/docs",
    "/mcp-tools",
    "/integrations/cursor",
    "/integrations/claude-code",
    "/architecture",
    "/compare",
    "/deploy",
    "/security",
    "/changelog",
    "/llms.txt",
    "/llms-full.txt",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/integrations") || route === "/docs" || route === "/mcp-tools" ? 0.9 : 0.8,
  }));
}
