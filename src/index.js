import { summarize } from './analysis.js';
export const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

export default function renderIndex({ links, metrics }) {
  const { domains } = summarize(links);
  const maxDomainCount = domains[0]?.count ?? 1;
  const domainRows = domains.map((entry, index) => `<li><span class="rank">${index + 1}</span><span class="domain"><span>${escapeHtml(entry.domain)}</span><span class="bar" style="width:${(entry.count / maxDomainCount * 100).toFixed(2)}%" aria-hidden="true"></span></span><span class="count">${entry.count.toLocaleString('en-US')}</span></li>`).join('\n') || '<li>No domains found.</li>';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>White House Wire domain leaderboard</title>
<style>
:root { color-scheme: light dark; font-family: system-ui, sans-serif; line-height: 1.5; }
body { max-width: 48rem; margin: 2.5rem auto; padding: 0 1.25rem; }
h1,h2 { line-height: 1.2; letter-spacing: -.025em; } h1 { font-size: 2.3rem; }
h2 { margin-bottom: .5rem; } a { color: light-dark(#1459a0, #8bc3ff); }
.note { color: light-dark(#555, #bbb); }
.leaderboard { list-style: none; padding: 0; margin: 2rem 0; }
.leaderboard li { display: grid; grid-template-columns: 2.5rem 1fr auto; gap: .75rem; align-items: center; padding: .8rem 0; border-bottom: 1px solid light-dark(#ddd, #444); }
.rank, .count { font-variant-numeric: tabular-nums; color: light-dark(#666, #aaa); }
.rank { text-align: right; }
.count { text-align: right; }
.domain { position: relative; display: block; padding-bottom: .55rem; font-weight: 600; }
.bar { position: absolute; height: 3px; left: 0; bottom: 0; background: light-dark(#6b96c3, #689ace); }
footer { margin-top: 3rem; font-size: .9rem; color: light-dark(#555, #bbb); }
</style>
</head>
<body>
<header>
<h1>White House Wire</h1>
<p class="note">The domains linked to most often.</p>
</header>
<main>
<h2>Top domains linked to</h2>
<p class="note">Ranked by unique destinations across ${Number(metrics.snapshots ?? 0).toLocaleString('en-US')} archived snapshots. YouTube and youtu.be are grouped together.</p>
<ol class="leaderboard">${domainRows}</ol>
</main>
<footer>${metrics.firstSnapshot ? `Archive: ${metrics.firstSnapshot.slice(0, 10)}–${metrics.lastSnapshot.slice(0, 10)} (UTC). ` : ''}<a href="/index.json">Download JSON</a> · <a href="https://www.whitehouse.gov/wire/">Original source</a></footer>
</body>
</html>`;
}
