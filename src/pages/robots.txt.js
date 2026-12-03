const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'];
export function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const ai = AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n');
  const body = `User-agent: *\nAllow: /\n\n${ai}\nSitemap: ${new URL(base + '/sitemap-index.xml', site).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
