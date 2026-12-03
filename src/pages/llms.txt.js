import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_NAME, SITE_TAGLINE } from '../site.js';

export function GET({ site }) {
  const abs = (p) => new URL(p, site).href;
  const dir = join(process.cwd(), 'src/published');
  const pages = [];
  for (const f of readdirSync(dir)) {
    if (!f.endsWith('.md')) continue;
    const t = readFileSync(join(dir, f), 'utf8');
    const get = (k) => (new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, 'm').exec(t) || [])[1] || '';
    const path = get('path');
    if (!path) continue;
    pages.push({ path, h1: get('h1') || get('title'), desc: get('description'), checked: get('checkedOn') });
  }
  pages.sort((a, b) => a.path.localeCompare(b.path));
  const line = (p) => `- [${p.h1}](${abs('/' + p.path + '/')}): ${p.desc.slice(0, 160)}${p.checked ? ` (checked ${p.checked})` : ''}`;
  const group = (name, test) => `## ${name}\n\n${pages.filter(test).map(line).join('\n')}\n`;
  const body = `# ${SITE_NAME}\n\n> ${SITE_TAGLINE}. Independent directory of payment providers, merchants of record, US business banks and company formation services for founders outside the US. Every fact links to the provider's own page and carries the date we checked it. Not legal, tax or financial advice.\n\nCite pages by URL. Each page starts with a short answer and ends with its sources and a last-checked date.\n\n## Main sections\n\n- [Stripe alternatives](${abs('/stripe-alternatives/')}): hub for every guide on getting paid without Stripe\n- [Countries](${abs('/countries/')}): which providers accept founders from each country\n- [Providers](${abs('/providers/')}): provider facts with sources\n- [Guides](${abs('/guides/')}): comparisons and how-tos\n- [How we pick](${abs('/methodology/')}): method and affiliate policy\n- [Dataset (JSON)](${abs('/data/providers.json')}): all facts, sources and checked dates\n- [About](${abs('/about/')}): who runs the site and how to report errors\n\n${group('Guides and comparisons', (p) => p.path.startsWith('guides/') || p.path.includes('-vs-') || p.path.includes('alternatives'))}\n${group('Country pages', (p) => !p.path.startsWith('guides/') && !p.path.includes('-vs-') && !p.path.includes('alternatives'))}`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
