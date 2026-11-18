import type { APIRoute } from "astro";

/**
 * robots.txt generato a build time: la riga Sitemap usa `site` dalla
 * config (PUBLIC_SITE_URL), così dopo lo switch .it → .com resta coerente
 * senza modifiche manuali.
 */
export const GET: APIRoute = () => {
  const origin = (import.meta.env.SITE as string).replace(/\/+$/, "");
  const body = `# AI scraper / training bots — no SEO value, only bandwidth cost
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: CCBot
User-agent: ClaudeBot
User-agent: anthropic-ai
User-agent: Bytespider
User-agent: Amazonbot
User-agent: meta-externalagent
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: PerplexityBot
User-agent: cohere-ai
User-agent: Diffbot
User-agent: ImagesiftBot
User-agent: Omgilibot
User-agent: FacebookBot
Disallow: /

User-agent: *
Allow: /
Disallow: /admin

Sitemap: ${origin}/sitemap-index.xml
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
