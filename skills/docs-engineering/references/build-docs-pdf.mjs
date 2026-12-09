#!/usr/bin/env node
// Builds PDFs from Markdown docs. Markdown is the source; never edit the PDFs by hand.
//
// Setup (in the target repo):
//   npm i -D marked mermaid yaml puppeteer-core     # or `puppeteer` if no Chrome/Edge is installed
//   cp <this file> scripts/build-docs-pdf.mjs
//   cp pdf.config.example.json docs/pdf.config.json  # then list the bundles
//   node scripts/build-docs-pdf.mjs [path/to/pdf.config.json]
//
// Env: CHROME_PATH=/path/to/chrome   when the browser isn't found automatically.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join, resolve, relative, basename, extname } from 'node:path';
import { marked } from 'marked';
import YAML from 'yaml';

const require = createRequire(import.meta.url);
const root = process.cwd();
const configPath = resolve(process.argv[2] || 'docs/pdf.config.json');
const config = JSON.parse(readFileSync(configPath, 'utf8'));

const pkg = existsSync('package.json') ? JSON.parse(readFileSync('package.json', 'utf8')) : {};
const version = config.version || pkg.version || '';
const project = config.project || pkg.name || basename(root);
const buildDate = new Date().toISOString().slice(0, 10);
// null when the docs aren't in a git checkout; "+changes" when built from uncommitted edits.
const commit = (() => {
  try {
    const sha = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    const dirty = execSync('git status --porcelain', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    return dirty ? `${sha}+changes` : sha;
  } catch {
    return null;
  }
})();

// Cover and appendix wording; a bundle can override any of these (e.g. in Bangla).
const defaultLabels = {
  version: 'Version', builtFrom: 'Built from commit', noGit: 'Not built from a git checkout',
  contents: 'Contents', openItems: 'Open items', openItemsIntro: 'Not yet confirmed by the owner when this PDF was built.',
  draft: 'Draft',
};
let labels = defaultLabels;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const docId = (file) => 'doc-' + file.replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase();

// Mermaid blocks become <pre class="mermaid"> so mermaid.js can draw them in the browser.
// Works with marked's old (code, lang) and new ({ text, lang }) renderer signatures.
marked.use({
  renderer: {
    code(a, b) {
      const text = typeof a === 'object' ? a.text : a;
      const lang = typeof a === 'object' ? a.lang : b;
      if ((lang || '').trim() === 'mermaid') return `<pre class="mermaid">${esc(text)}</pre>\n`;
      return false;
    },
  },
});

function readFrontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { meta: {}, body: text };
  let meta = {};
  try { meta = YAML.parse(m[1]) || {}; } catch { /* leave empty */ }
  return { meta, body: text.slice(m[0].length) };
}

// OpenAPI files become an endpoint table instead of raw YAML.
function openapiToMarkdown(file) {
  const spec = YAML.parse(readFileSync(file, 'utf8'));
  const lines = [`# API reference`, '', `${spec.info?.title || ''} ${spec.info?.version || ''}`.trim(), ''];
  if (spec.info?.description) lines.push(spec.info.description, '');
  for (const [path, ops] of Object.entries(spec.paths || {})) {
    for (const [method, op] of Object.entries(ops)) {
      if (!['get', 'post', 'put', 'patch', 'delete'].includes(method)) continue;
      lines.push(`## ${method.toUpperCase()} \`${path}\``, '', op.summary || '', '');
      if (op.description) lines.push(op.description, '');
      const responses = Object.entries(op.responses || {});
      if (responses.length) {
        lines.push('| Status | Meaning |', '|---|---|');
        for (const [code, r] of responses) {
          const ref = r.$ref ? spec.components?.responses?.[r.$ref.split('/').pop()] : r;
          lines.push(`| ${code} | ${String(ref?.description || '').replace(/\s+/g, ' ').trim()} |`);
        }
        lines.push('');
      }
    }
  }
  return lines.join('\n');
}

function renderDoc(file, bundleFiles) {
  const abs = resolve(root, file);
  const isSpec = /\.(ya?ml|json)$/i.test(file);
  const { meta, body } = isSpec ? { meta: {}, body: openapiToMarkdown(abs) } : readFrontMatter(readFileSync(abs, 'utf8'));
  let html = marked.parse(body);

  // Links: to a doc in this PDF → its section; to anything else → plain text naming the file
  // (unless the link text already shows the path).
  html = html.replace(/<a href="([^"]+)"([^>]*)>([\s\S]*?)<\/a>/g, (whole, href, rest, text) => {
    if (/^(https?:|mailto:)/.test(href)) return whole;
    if (href.startsWith('#')) return text;
    const [target] = href.split('#');
    const targetRel = relative(root, resolve(dirname(abs), decodeURI(target))).split('\\').join('/');
    if (bundleFiles.includes(targetRel)) return `<a href="#${docId(targetRel)}"${rest}>${text}</a>`;
    const plain = text.replace(/<[^>]+>/g, '').replace(/\/$/, '');
    if (plain && targetRel.endsWith(plain)) return text;
    return `${text} <span class="ext">(${esc(targetRel)})</span>`;
  });

  // Table cells: keep IDs like BR-LV-01 on one line; let code paths break only after "/".
  html = html.replace(/<td>([\s\S]*?)<\/td>/g, (whole, cell) => `<td>${cell
    .replace(/^([A-Z][A-Z0-9]*(?:-[A-Z0-9]+){1,3})$/, '<span class="id">$1</span>')
    .replace(/<code>([^<]*)<\/code>/g, (c, inner) => `<code>${inner.replace(/\//g, '/<wbr>')}</code>`)}</td>`);

  const draft = meta.status === 'draft' ? `<p class="draft">${esc(labels.draft)}</p>` : '';
  const lang = meta.lang || (isBangla(body) ? 'bn' : 'en');
  return { html: `<section class="doc" id="${docId(file)}" lang="${esc(lang)}">${draft}${html}</section>`, openItems: findOpenItems(body), title: firstHeading(body) || file };
}

// Mostly Bangla script → lang="bn", so Bangla-only CSS (no italics) doesn't touch English pages.
function isBangla(text) {
  const bn = (text.match(/[\u0980-\u09FF]/g) || []).length;
  const latin = (text.match(/[A-Za-z]/g) || []).length;
  return bn > latin;
}

const plainText = (s) => String(s)
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/[`*_]/g, '')
  .replace(/\s+/g, ' ')
  .trim();

// Everything marked "to confirm", in readable form: table rows grouped as
// "BR-LV-01, BR-LV-02: Source, Approved by", and prose as the sentence that says it.
function findOpenItems(body) {
  const items = [];
  const cellText = (c) => plainText(typeof c === 'object' ? c.text : c);
  const walk = (tokens) => {
    for (const t of tokens) {
      if (t.type === 'table') {
        const headers = t.header.map(cellText);
        const groups = new Map();
        for (const row of t.rows) {
          const cells = row.map(cellText);
          const cols = headers.filter((h, i) => /to confirm|confirm with owner/i.test(cells[i] || ''));
          if (!cols.length) continue;
          const key = cols.join(', ');
          groups.set(key, [...(groups.get(key) || []), cells[0]]);
        }
        for (const [cols, ids] of groups) items.push(`${ids.join(', ')}: ${cols.toLowerCase()} not confirmed`);
      } else if (t.type === 'paragraph' || t.type === 'text') {
        for (const sentence of plainText(t.text).split(/(?<=[.!?।])\s+/)) {
          if (/to confirm/i.test(sentence)) items.push(sentence);
        }
      } else if (t.type === 'list') {
        walk(t.items.flatMap((item) => item.tokens || []));
      } else if (t.tokens && t.type !== 'heading' && t.type !== 'code') {
        walk(t.tokens);
      }
    }
  };
  walk(marked.lexer(body));
  return [...new Set(items)];
}

function firstHeading(md) {
  const m = md.match(/^#\s+(.+)$/m);
  return m ? m[1].replace(/`/g, '').trim() : null;
}

const css = (paper) => `
  @page { size: ${paper}; margin: 22mm 18mm 20mm 18mm; }
  html { font-family: "Noto Sans", "Noto Sans Bengali", "Nirmala UI", "Hind Siliguri", "Segoe UI", system-ui, sans-serif; font-size: 10.5pt; line-height: 1.5; color: #1d1d1f; }
  /* :lang() follows the nearest lang attribute, so English pages inside a Bangla PDF keep their italics. */
  :lang(bn) { font-style: normal !important; line-height: 1.7; }
  h1 { font-size: 20pt; margin: 0 0 8pt; } h2 { font-size: 14pt; margin: 16pt 0 6pt; } h3 { font-size: 11.5pt; }
  h1, h2, h3 { break-after: avoid; }
  .doc { break-before: page; }
  table { border-collapse: collapse; width: 100%; margin: 6pt 0 10pt; font-size: 9.5pt; break-inside: auto; }
  th, td { border: 1px solid #cfcfd4; padding: 4pt 6pt; vertical-align: top; text-align: left; overflow-wrap: break-word; }
  td .id { white-space: nowrap; }
  th { background: #f2f2f5; } tr { break-inside: avoid; }
  /* No ligatures in code: some fonts turn "--" into a dash and "//" into a glyph, which breaks copied commands. */
  pre, code { font-family: "JetBrains Mono", Consolas, "Courier New", monospace; font-size: 8.8pt; font-variant-ligatures: none; font-feature-settings: "liga" 0, "calt" 0; }
  pre { background: #f6f6f8; padding: 8pt; white-space: pre-wrap; overflow-wrap: anywhere; break-inside: avoid; }
  pre.mermaid { background: none; text-align: center; }
  pre.mermaid svg { max-width: 100%; height: auto; }
  a { color: #1f4f9c; text-decoration: none; }
  .ext { color: #6b6b72; font-size: 9pt; }
  .draft { display: inline-block; border: 1px solid #b54708; color: #b54708; padding: 1pt 6pt; font-size: 8.5pt; text-transform: uppercase; letter-spacing: .05em; }
  .cover { height: 230mm; display: flex; flex-direction: column; justify-content: center; }
  .cover .project { color: #6b6b72; font-size: 12pt; } .cover h1 { font-size: 28pt; margin: 6pt 0 18pt; }
  .cover .meta { color: #3a3a40; } .cover img { max-height: 28mm; max-width: 70mm; margin-bottom: 18mm; align-self: flex-start; }
  .toc { break-before: page; } .toc ol { padding-left: 16pt; } .toc li { margin: 3pt 0; }
  .open-items { break-before: page; } .open-items li { margin: 4pt 0; }
`;

function findBrowser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const candidates = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ];
  return candidates.find((p) => existsSync(p));
}

async function launch() {
  try {
    const puppeteer = (await import('puppeteer')).default;
    return puppeteer.launch({ headless: true });
  } catch {
    const puppeteer = (await import('puppeteer-core')).default;
    const executablePath = findBrowser();
    if (!executablePath) throw new Error('No Chrome or Edge found. Set CHROME_PATH, or install `puppeteer` instead of `puppeteer-core`.');
    return puppeteer.launch({ headless: true, executablePath });
  }
}

const mermaidJs = readFileSync(require.resolve('mermaid/dist/mermaid.min.js'), 'utf8');
const outDir = resolve(root, config.output || 'dist/docs');
mkdirSync(outDir, { recursive: true });
const browser = await launch();

try {
  for (const bundle of config.bundles) {
    const files = bundle.docs.map((f) => f.split('\\').join('/'));
    const missing = files.filter((f) => !existsSync(resolve(root, f)));
    if (missing.length) throw new Error(`${bundle.file}: missing ${missing.join(', ')}`);

    labels = { ...defaultLabels, ...(bundle.labels || {}) };
    const docs = files.map((f) => renderDoc(f, files));
    const openItems = docs.filter((d) => d.openItems.length).map((d) =>
      `<li><b>${esc(d.title)}</b><ul>${d.openItems.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></li>`);
    const logo = config.logo && existsSync(resolve(root, config.logo))
      ? `<img src="data:image/${extname(config.logo).slice(1).replace('svg', 'svg+xml')};base64,${readFileSync(resolve(root, config.logo)).toString('base64')}">`
      : '';
    const html = `<!doctype html><html lang="${esc(bundle.lang || 'en')}"><head><meta charset="utf-8"><style>${css(config.paper || 'A4')}</style></head><body>
      <section class="cover">${logo}
        <div class="project">${esc(project)}</div><h1>${esc(bundle.title)}</h1>
        <div class="meta">${version ? `${esc(labels.version)} ${esc(version)} · ` : ''}${buildDate}${config.organisation ? ` · ${esc(config.organisation)}` : ''}<br>${commit ? `${esc(labels.builtFrom)} ${esc(commit)}` : esc(labels.noGit)}${config.confidentiality ? `<br><br>${esc(config.confidentiality)}` : ''}</div>
      </section>
      <section class="toc"><h1>${esc(labels.contents)}</h1><ol>${docs.map((d, i) => `<li><a href="#${docId(files[i])}">${esc(d.title)}</a></li>`).join('')}${openItems.length ? `<li><a href="#open-items">${esc(labels.openItems)}</a></li>` : ''}</ol></section>
      ${docs.map((d) => d.html).join('\n')}
      ${openItems.length ? `<section class="open-items" id="open-items"><h1>${esc(labels.openItems)}</h1><p>${esc(labels.openItemsIntro)}</p><ul>${openItems.join('')}</ul></section>` : ''}
      <script>${mermaidJs}</script></body></html>`;

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    const failed = await page.evaluate(async () => {
      if (!document.querySelector('pre.mermaid')) return [];
      window.mermaid.initialize({ startOnLoad: false, theme: 'neutral', securityLevel: 'strict', fontFamily: getComputedStyle(document.documentElement).fontFamily });
      await window.mermaid.run({ querySelector: 'pre.mermaid', suppressErrors: true });
      return [...document.querySelectorAll('pre.mermaid')].filter((el) => !el.querySelector('svg') || el.querySelector('.error-icon')).map((el) => el.textContent.slice(0, 60));
    });
    if (failed.length) console.warn(`⚠ ${bundle.file}: ${failed.length} diagram(s) didn't render:\n  ${failed.join('\n  ')}`);
    await page.evaluate(() => document.fonts.ready);

    const footerText = [bundle.title, version && `v${version}`, buildDate, commit || labels.noGit, config.confidentiality].filter(Boolean).map(esc).join(' · ');
    const out = join(outDir, bundle.file);
    await page.pdf({
      path: out,
      format: config.paper || 'A4',
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font-size:7.5pt;color:#6b6b72;padding:0 18mm;display:flex;justify-content:space-between;font-family:'Noto Sans','Noto Sans Bengali','Nirmala UI',sans-serif"><span>${footerText}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
      margin: { top: '22mm', bottom: '20mm', left: '18mm', right: '18mm' },
      tagged: true,
      outline: true,
    });
    if (config.keepHtml) writeFileSync(out.replace(/\.pdf$/, '.html'), html);
    await page.close();
    console.log(`✓ ${relative(root, out)} (${files.length} docs, ${openItems.length} open items)`);
  }
} finally {
  await browser.close();
}
