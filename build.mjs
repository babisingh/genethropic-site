// Builds the site into dist/: copies the home page and assets, fills the
// archive ticker with real records, and turns every file in posts/ into a
// b.logs entry (.md is written text, .html is a saved Claude artifact).
// An artifact marked "layout: page" becomes a page of its own inside the
// site's frame, so nothing in it is squeezed or restyled.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, existsSync } from 'node:fs';
import { marked } from 'marked';
import { createHash } from 'node:crypto';

const BLOG = 'b.logs';
const POSTS = process.env.POSTS_DIR || 'posts';
const OUT = process.env.OUT_DIR || 'dist';
const ARCHIVE = 'https://artgene-archive.org';
const SITE = 'https://genethropic.com';
const AUTHOR = 'B.';
const NOTE_TO = 'b@genethropic.com';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const niceDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

// ---- Archive ticker: the newest published records, with a saved copy as fallback.
async function archiveRecords() {
  const saved = 'data/archive.json';
  try {
    const res = await fetch(`${ARCHIVE}/api/proxy/catalogue?limit=20`, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`status ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data.items) || !data.items.length) throw new Error('no records');
    const slim = { count: data.count, items: data.items.map((r) => ({ id: r.registry_id, title: r.title, venue: r.container, published_on: r.published_on, kind: r.function_class })) };
    writeFileSync(saved, JSON.stringify(slim, null, 1) + '\n');
    return slim;
  } catch (err) {
    console.warn(`Archive not reachable (${err.message}); using the saved copy.`);
    return existsSync(saved) ? JSON.parse(readFileSync(saved, 'utf8')) : null;
  }
}

function ticker(archive) {
  if (!archive) return '';
  const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : '');
  const set = (hidden) => `<ul class="ticker-set"${hidden ? ' aria-hidden="true"' : ''}>
${archive.items.map((r) => `          <li><a class="tick" href="${ARCHIVE}/sequences/${esc(r.id)}" target="_blank" rel="noopener"${hidden ? ' tabindex="-1"' : ''}><span class="id">${esc(r.id)}</span><span class="t">${esc(r.title)}</span><span class="m">${esc([r.venue, r.published_on && r.published_on.slice(0, 4), cap(r.kind)].filter(Boolean).join(' · '))}</span></a></li>`).join('\n')}
        </ul>`;
  return `<div class="archive-ticker">
      <div class="ticker-head">
        <strong>Now in the archive</strong>
        <a href="${ARCHIVE}/sequences" target="_blank" rel="noopener">See all ${archive.count} records</a>
      </div>
      <div class="ticker-view">
        <div class="ticker-track" style="--ticker-time:${archive.items.length * 7}s">
        ${set(false)}
        ${set(true)}
        </div>
      </div>
    </div>`;
}

// The details at the top of an entry: one "name: value" per line.
const fields = (text) => {
  const meta = {};
  for (const line of text.split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
  }
  return meta;
};

// Artifacts name their colours as light-dark(day, night), which older browsers
// drop entirely. Give them plain day colours, with the night set for dark screens.
const plainColours = (html) => html.replace(/:root\s*\{([^{}]*light-dark\([^{}]*)\}/, (rule, body) => {
  const pair = /light-dark\(\s*([^(),]+?)\s*,\s*([^(),]+?)\s*\)/g;
  if (body.replace(pair, '').includes('light-dark(')) return rule;
  const night = body.split(';').filter((d) => d.includes('light-dark(')).map((d) => d.replace(pair, '$2')).join(';');
  return `:root{${body.replace(pair, '$1')}}@media (prefers-color-scheme:dark){:root{${night}}}`;
});

// ---- b.logs entries. File names look like 2026-11-26-my-title.md or .html.
function readPost(file) {
  const raw = readFileSync(`${POSTS}/${file}`, 'utf8');
  const base = file.replace(/\.(md|html)$/, '');
  const dated = base.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
  const slug = (dated ? dated[2] : base).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (file.endsWith('.html')) {
    if (!dated) throw new Error(`${POSTS}/${file}: start the file name with a date, like 2026-11-26-my-title.html`);
    // A comment at the very top can carry the same details as a written entry, plus "layout: page".
    const top = raw.match(/^\s*<!--\s*\r?\n([\s\S]*?)\r?\n\s*-->\s*/);
    const meta = top ? fields(top[1]) : {};
    const artifact = plainColours(top ? raw.slice(top[0].length) : raw);
    const t = artifact.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const words = artifact.replace(/<(script|style)[\s\S]*?<\/\1>|<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    return {
      slug, date: meta.date || dated[1], title: meta.title || (t && t[1].trim()) || dated[2].replace(/-/g, ' '),
      summary: meta.summary || '', short: meta.short || '', label: meta.label || '',
      image: meta.image ? `/${BLOG}/${meta.image}` : '',
      minutes: Math.max(1, Math.round(words / 220)),
      artifact, fullPage: meta.layout === 'page',
    };
  }
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const meta = m ? fields(m[1]) : {};
  const date = meta.date || (dated && dated[1]);
  if (!meta.title || !/^\d{4}-\d{2}-\d{2}$/.test(date || '')) throw new Error(`${POSTS}/${file} needs a title and a date like 2026-11-26`);
  const html = marked.parse(m ? m[2] : raw)
    .replace(/(src|href)="images\//g, `$1="/${BLOG}/images/`)
    .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"')
    .replace(/<table>/g, '<div class="table-scroll"><table>').replace(/<\/table>/g, '</table></div>')
    // A picture followed by a line in italics becomes a figure with a caption; every picture can be enlarged.
    .replace(/<p>(<img [^>]*>)<\/p>\s*<p><em>([\s\S]*?)<\/em><\/p>/g, '<figure>$1<figcaption>$2</figcaption></figure>')
    .replace(/<img src="([^"]+)"([^>]*)>/g, '<a class="zoom" href="$1"><img src="$1"$2 loading="lazy"></a>');
  const words = (m ? m[2] : raw).replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return {
    slug, date, title: meta.title, summary: meta.summary || '', html,
    short: meta.short || '', label: meta.label || '',
    image: meta.image ? `/${BLOG}/${meta.image}` : '',
    minutes: Math.max(1, Math.round(words / 220)),
  };
}

const posts = (existsSync(POSTS) ? readdirSync(POSTS) : [])
  .filter((f) => /\.(md|html)$/.test(f) && !f.startsWith('_'))
  .map(readPost)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

// The header, footer and font links come from the home page, so they stay in step with it.
const home = readFileSync('index.html', 'utf8');
const grab = (re) => home.match(re)[0];
const toRoot = (s) => s.replace(/href="#/g, 'href="/#');
const header = toRoot(grab(/<header[\s\S]*?<\/header>/));
const footer = toRoot(grab(/<footer[\s\S]*?<\/footer>/));
const fonts = home.match(/<link rel="(?:preconnect|stylesheet)" href="https:\/\/fonts[^>]*>/g).join('\n');
const icon = grab(/<link rel="icon"[^>]*>/);
const intro = "B.'s lab notebook: experiments, side quests and half-finished results. Rough on purpose.";

// The stylesheet's address changes whenever its contents do, so browsers never show an old copy.
const CSS = `styles.css?v=${createHash('sha1').update(readFileSync('styles.css')).digest('hex').slice(0, 8)}`;

const page = ({ title, description, body, head = '' }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#dce6f0">
${icon}
${fonts}
<link rel="stylesheet" href="/${CSS}">
${head}</head>
<body>
<a class="skip" href="#main">Skip to content</a>

${header}

<main id="main">
${body}
</main>

${footer}
</body>
</html>
`;

const tag = (p) => (p.label ? `<span class="tag">${esc(p.label)}</span>` : '');
const feedLink = `<link rel="alternate" type="application/rss+xml" title="b.logs · Genethropic" href="/${BLOG}/feed.xml">\n`;

const entryLinks = (current) => posts.map((p) => `        <li><a href="/${BLOG}/${p.slug}/"${p === current ? ' aria-current="page"' : ''}><time datetime="${p.date}">${niceDate(p.date)}</time><span class="mini">${esc(p.short || p.title)}</span> ${tag(p)}</a></li>`).join('\n');

const menu = (current) => `<aside class="blog-menu">
    <a class="note" href="/${BLOG}/">b.logs</a>
    <p>${esc(intro)}</p>
    ${posts.length ? `<details open>
      <summary>All entries (${posts.length})</summary>
      <ol>
${entryLinks(current)}
      </ol>
    </details>
    <a class="feed-link" href="/${BLOG}/feed.xml">Follow by RSS</a>` : ''}
  </aside>`;

// The end of an entry: links to the neighbouring entries, and a button to write back.
const postEnd = (p) => {
  const i = posts.indexOf(p);
  const link = (q, word) => (q ? `<a href="/${BLOG}/${q.slug}/"><span>${word}</span>${esc(q.short || q.title)}</a>` : '');
  const around = link(posts[i + 1], 'Earlier') + link(posts[i - 1], 'Later');
  return `<div class="post-end">
      ${around ? `<nav class="post-around" aria-label="More entries">${around}</nav>` : ''}
      <a class="btn accent leave-note" href="mailto:${NOTE_TO}?subject=${encodeURIComponent(`Note on: ${p.title}`)}">Leave a note</a>
    </div>`;
};

// Clicking a picture shows it full size; without scripts the picture opens on its own.
const zoomScript = `<dialog class="lightbox" aria-label="Enlarged picture"><img alt=""></dialog>
<script>
(() => {
  const box = document.querySelector('.lightbox'); if (!box || !box.showModal) return;
  const big = box.querySelector('img');
  document.querySelectorAll('.post-body a.zoom').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); big.src = a.href; big.alt = a.querySelector('img').alt; box.showModal();
  }));
  box.addEventListener('click', () => box.close());
})();
</script>`;

const entry = (p) => `<article class="blog-main">
    <h1>${esc(p.title)}</h1>
    <div class="post-meta"><time datetime="${p.date}">${niceDate(p.date)}</time><span>by ${AUTHOR}</span>${p.minutes ? `<span>${p.minutes} min read</span>` : ''}${tag(p)}${p.artifact ? `<a href="/${BLOG}/${p.slug}/artifact.html" target="_blank" rel="noopener">Open full screen</a>` : ''}</div>
    ${p.artifact
      ? `<iframe class="post-frame" src="/${BLOG}/${p.slug}/artifact.html" title="${esc(p.title)}" sandbox="allow-scripts allow-popups allow-forms allow-downloads"></iframe>`
      : `<div class="post-body">\n${p.html}\n    </div>`}
    ${postEnd(p)}
  </article>`;

// What a shared link shows: the title, the summary and the entry's picture.
const social = (p) => `<meta property="og:type" content="article">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.summary || intro)}">
<meta property="og:url" content="${SITE}/${BLOG}/${p.slug}/">
${p.image ? `<meta property="og:image" content="${SITE}${p.image}">\n<meta name="twitter:card" content="summary_large_image">\n` : ''}`;

const blogPage = (p) => page({
  title: p ? `${p.title} · b.logs · Genethropic` : 'b.logs · Genethropic',
  description: (p && (p.summary || p.title)) || intro,
  head: feedLink + (p ? social(p) : ''),
  body: `<section class="wrap blog">
  ${menu(p)}
  ${p ? entry(p) : '<div class="blog-main"><h1>Nothing logged yet</h1><p class="empty" style="margin-top:28px">The first entries are on their way.</p></div>'}
</section>${p && p.html && p.html.includes('class="zoom"') ? '\n' + zoomScript : ''}`,
});

// ---- A full-page entry: the saved artifact exactly as it is, with the site's frame around it.
// The frame's markup gets class names of its own (gx-…) and no header/nav/footer tags,
// so the frame's styles and the entry's styles never meet.
const framed = (html) => html
  .replace(/<(\/?)(header|nav|footer)\b/g, (m, end, name) => (end ? '</div' : `<div${name === 'nav' ? ' role="navigation"' : ''}`))
  .replace(/class="([^"]+)"/g, (m, names) => `class="${names.split(/\s+/).map((n) => `gx-${n}`).join(' ')}"`);
const siteTokens = readFileSync('styles.css', 'utf8').match(/:root\s*\{([\s\S]*?)\}/)[1].replace(/\s+/g, ' ').trim();
const frameCss = `.gx { ${siteTokens} }\n${readFileSync('page-frame.css', 'utf8')}`;

const fullPage = (p) => {
  const head = `<meta name="description" content="${esc(p.summary || p.title)}">
<meta name="theme-color" content="#dce6f0">
<link rel="canonical" href="${SITE}/${BLOG}/${p.slug}/">
${icon}
${fonts}
${feedLink}${social(p)}<style>
${frameCss}</style>
`;
  const above = `<div class="gx gx-top">
${framed(header)}
<div class="gx-wrap gx-bar">
  <a class="gx-note" href="/${BLOG}/">b.logs</a>
  <div class="gx-post-meta"><time datetime="${p.date}">${niceDate(p.date)}</time><span>by ${AUTHOR}</span><span>${p.minutes} min read</span>${framed(tag(p))}</div>
  <details class="gx-entries">
    <summary>All entries (${posts.length})</summary>
    <ol>
${framed(entryLinks(p))}
    </ol>
  </details>
</div>
</div>`;
  const below = `<div class="gx gx-end">
<div class="gx-wrap">
    ${framed(postEnd(p))}
</div>
${framed(footer)}
</div>`;
  const doc = p.artifact
    .replace(/<meta name="claude:[^>]*>\s*/g, '')
    .replace(/<title[^>]*>[\s\S]*?<\/title>/i, () => `<title>${esc(p.title)} · b.logs · Genethropic</title>`)
    .replace(/<\/head>/i, () => `${head}</head>`)
    .replace(/<body[^>]*>/i, (open) => `${open}\n${above}\n`);
  const close = doc.toLowerCase().lastIndexOf('</body>');
  return `${doc.slice(0, close)}${below}\n${doc.slice(close)}`;
};
const render = (p) => (p && p.fullPage ? fullPage(p) : blogPage(p));

rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/${BLOG}`, { recursive: true });
cpSync('styles.css', `${OUT}/styles.css`);
cpSync('assets', `${OUT}/assets`, { recursive: true });
if (existsSync(`${POSTS}/images`)) cpSync(`${POSTS}/images`, `${OUT}/${BLOG}/images`, { recursive: true, filter: (f) => !f.endsWith('.gitkeep') });

// Home page: ticker inside the archive card, latest three entries above "Who is behind this".
const homeBlogs = posts.length ? `<section class="blogs-home wrap" id="blogs">
  <div class="note">b.logs</div>
  <h2 class="section-title">Fresh from the tinkering bench</h2>
  <ol class="log-list">
${posts.slice(0, 3).map((p) => `    <li><time datetime="${p.date}">${niceDate(p.date)}${tag(p)}</time><a href="/${BLOG}/${p.slug}/">${esc(p.title)}</a>${p.summary ? `<p>${esc(p.summary)}</p>` : ''}</li>`).join('\n')}
  </ol>
  <a class="more-link" href="/${BLOG}/">All entries</a>
</section>` : '';
const archive = await archiveRecords();
// The one address search engines should use for the home page, whichever way a visitor arrived.
const canonical = `<link rel="canonical" href="${SITE}/">\n`;
writeFileSync(`${OUT}/index.html`, home.replace('href="styles.css"', `href="${CSS}"`).replace('</head>', canonical + feedLink + '</head>').replace('<!-- ARCHIVE-TICKER -->', ticker(archive)).replace('<!-- BLOGS -->', homeBlogs));

// Shown for any address that does not exist.
writeFileSync(`${OUT}/404.html`, page({
  title: 'Page not found · Genethropic',
  description: 'This page does not exist.',
  body: `<section class="wrap blog">
  <div class="blog-main"><h1>Page not found</h1><p class="empty" style="margin-top:28px">Nothing lives at this address. <a href="/">Back to the home page</a></p></div>
</section>`,
}));

// b.logs opens on the newest entry; every entry also has its own address.
writeFileSync(`${OUT}/${BLOG}/index.html`, render(posts[0]));
for (const p of posts) {
  mkdirSync(`${OUT}/${BLOG}/${p.slug}`, { recursive: true });
  writeFileSync(`${OUT}/${BLOG}/${p.slug}/index.html`, render(p));
  if (p.artifact && !p.fullPage) writeFileSync(`${OUT}/${BLOG}/${p.slug}/artifact.html`, p.artifact);
}

// A feed, so b.logs can be followed in a feed reader.
writeFileSync(`${OUT}/${BLOG}/feed.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>b.logs · Genethropic</title>
<link>${SITE}/${BLOG}/</link>
<atom:link href="${SITE}/${BLOG}/feed.xml" rel="self" type="application/rss+xml"/>
<description>${esc(intro)}</description>
<language>en</language>
${posts.map((p) => `<item>
<title>${esc(p.title)}</title>
<link>${SITE}/${BLOG}/${p.slug}/</link>
<guid>${SITE}/${BLOG}/${p.slug}/</guid>
<pubDate>${new Date(p.date + 'T09:00:00Z').toUTCString()}</pubDate>
<dc:creator>${AUTHOR}</dc:creator>
<description>${esc(p.summary || p.title)}</description>
</item>`).join('\n')}
</channel>
</rss>
`);

// A map of the site for search engines: the home page, b.logs, and every entry,
// each with the date it was written. Built from the same list as the pages, so a
// new entry is in the map the moment it is published.
writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>${SITE}/</loc></url>
<url><loc>${SITE}/${BLOG}/</loc>${posts[0] ? `<lastmod>${posts[0].date}</lastmod>` : ''}</url>
${posts.map((p) => `<url><loc>${SITE}/${BLOG}/${p.slug}/</loc><lastmod>${p.date}</lastmod></url>`).join('\n')}
</urlset>
`);

// Where the map is. Nothing here allows or blocks a crawler; that stays as it was.
writeFileSync(`${OUT}/robots.txt`, `Sitemap: ${SITE}/sitemap.xml\n`);

// A plain guide for AI assistants (the llms.txt convention): what Genethropic is
// and where each part lives, in the home page's own words. Each tool's address is
// read from its button on the home page, so the two can never disagree.
const toolLink = (name) => {
  const found = home.match(new RegExp(`href="([^"]+)"[^>]*>Open ${name}<`));
  if (!found) console.warn(`llms.txt: no "Open ${name}" button on the home page; linking to the tools section.`);
  return found ? found[1] : `${SITE}/#tools`;
};
writeFileSync(`${OUT}/llms.txt`, `# Genethropic

> Genethropic builds open, AI-driven tools for gene and genomics data analysis, and works on keeping AI-designed biology safe. It also runs ArtGene Archive, a public catalogue of AI-designed protein and gene sequences.

Genethropic is a small community of researchers and AI engineers across Barcelona, Berlin and Boston. Its founder, Babita Singh, PhD, is a bioinformatician. A 2026 Foresight Institute AI Node grant supports its TINSEL project.

## Tools for gene and genomics data analysis

- [Gene-Story](${toolLink('Gene-Story')}): read the human genome like a book, one chromosome per chapter. It covers all 62,700 human genes, including pseudogenes and lncRNAs.
- [Gene-Intel](${toolLink('Gene-Intel')}): ask in plain language to find a gene's functional twin in a very different species. It compares how genes are built and which genes sit next to them, across 15 species and five kingdoms of life.
- [Gene-Maps](${toolLink('Gene-Maps')}): look up where a gene sits in the folded 3D genome: its neighbours, how risky a CRISPR edit would be, and how druggable it looks.

## ArtGene Archive

- [ArtGene Archive](${ARCHIVE}/): a public catalogue of protein and gene sequences designed by AI models, from papers, preprints and authors' own deposits. Every sequence is screened for biosafety before it is listed.
- [Submit a sequence](${ARCHIVE}/submit): authors deposit AI-designed sequences so they can be screened, cited and found.
- [Source code](https://github.com/babisingh/artgene-archive)

## Research

- TINSEL, funded by the Foresight Institute: an open protocol that lets protein-design tools check, sign and trace every sequence they generate.
- [BioClaw](https://github.com/babisingh/BioClaw): a proof of concept in which AI agents reproduce a lab protocol end to end.

## Writing

- [b.logs](${SITE}/${BLOG}/): ${intro} [Feed](${SITE}/${BLOG}/feed.xml).

## Contact

- [Email](mailto:${NOTE_TO})
- [LinkedIn](https://www.linkedin.com/company/145506780/)
- [GitHub](https://github.com/babisingh)
`);

console.log(`Built ${posts.length} b.logs entr${posts.length === 1 ? 'y' : 'ies'} and ${archive ? archive.items.length : 0} archive records into ${OUT}/`);
