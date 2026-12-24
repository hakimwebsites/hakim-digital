import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type HtmlTagDescriptor, type Plugin } from "vite";
import { SITE } from "./src/config/site.ts";

/**
 * GitHub Pages serves a project site from https://USERNAME.github.io/REPOSITORY/
 * so every asset path needs to start with /REPOSITORY/.
 *
 * You do not have to type that anywhere. The deploy workflow in
 * .github/workflows/deploy.yml asks GitHub for the right values and passes them
 * in as BASE_PATH and SITE_URL. It also works if you rename the repository or
 * add a custom domain later. On your own computer the base is simply "/".
 */
const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);
const base = withSlash(process.env.BASE_PATH || "/");
const siteUrl = process.env.SITE_URL ? withSlash(process.env.SITE_URL) : "";

/** Adds the tags and files that need the website's full public address. */
function seo(): Plugin {
  return {
    name: "hakim-seo",
    transformIndexHtml(_html, { path }) {
      if (path.includes("404")) return [];
      const image = `${siteUrl || base}og-image.jpg`;
      const organisation = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: SITE.name,
        slogan: SITE.tagline,
        description: SITE.description,
        image,
        ...(siteUrl && { url: siteUrl }),
        ...(SITE.email && { email: SITE.email }),
        founder: { "@type": "Person", name: "Hakim" },
        areaServed: ["Uganda", "United Arab Emirates", "Worldwide"],
        knowsAbout: ["Workflow automation", "n8n", "Web development", "AI lead qualification"],
      };
      const tags: HtmlTagDescriptor[] = [
        { tag: "meta", attrs: { property: "og:image", content: image } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        ...(siteUrl
          ? [
              { tag: "link", attrs: { rel: "canonical", href: siteUrl } },
              { tag: "meta", attrs: { property: "og:url", content: siteUrl } },
            ]
          : []),
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify(organisation),
        },
      ];
      return tags.map((tag) => ({ ...tag, injectTo: "head" as const }));
    },
    generateBundle() {
      if (!siteUrl || this.environment.name !== "client") return;
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}</loc></url>\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  base,
  plugins: [react(), tailwindcss(), seo()],
  build: isSsrBuild
    ? { copyPublicDir: false }
    : { rolldownOptions: { input: { main: "index.html", notFound: "404.html" } } },
}));
