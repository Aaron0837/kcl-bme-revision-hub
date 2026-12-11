/* ==========================================================================
   First-Class Open-Book Exam Notes Center (#notes/...)
   Renders GFM Markdown + Alerts + Code Copy + Live Search + KaTeX + A4 Print
   ========================================================================== */
(function () {
  "use strict";

  const NOTES_CSS = `
:host {
  display: block;
  color: #13233a;
  background: #f3f6fb;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  line-height: 1.68;
}
:host([data-dark="1"]) {
  color: #e6eefb;
  background: #0b1320;
}
*, *::before, *::after { box-sizing: border-box; }
.wrap {
  max-width: 1500px;
  margin: 0 auto;
  padding: 22px clamp(14px, 3vw, 42px) 56px;
}
.top-banner {
  background: linear-gradient(135deg, #0c2340 0%, #164e63 60%, #0f766e 100%);
  color: #fff;
  border-radius: 20px;
  padding: clamp(20px, 3vw, 34px);
  margin-bottom: 18px;
  display: grid;
  grid-template-columns: 1.3fr .9fr;
  gap: 1.5rem;
  align-items: center;
}
.top-banner h1 { margin: .25rem 0 .5rem; font-size: clamp(1.6rem, 3vw, 2.45rem); letter-spacing: -.03em; }
.top-banner p { margin: 0; color: #d5e8f3; font-size: .95rem; }
.kicker-pill {
  display: inline-block;
  font-size: .76rem;
  font-weight: 800;
  padding: .2rem .62rem;
  border-radius: 999px;
  background: rgba(167, 243, 208, 0.18);
  color: #a7f3d0;
  border: 1px solid rgba(167, 243, 208, 0.32);
}
.banner-box {
  background: rgba(8, 20, 38, 0.44);
  border: 1px solid rgba(255,255,255,0.16);
  border-radius: 14px;
  padding: .95rem 1.1rem;
  font-size: .86rem;
}
.banner-box strong { color: #a7f3d0; display: block; margin-bottom: .25rem; }
.subject-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
  margin-bottom: 16px;
}
.subject-tab {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  padding: .58rem .95rem;
  border-radius: 11px;
  background: #fff;
  border: 1px solid #d5e0ee;
  color: #1c314e;
  text-decoration: none;
  font-weight: 750;
  font-size: .9rem;
  transition: all .14s ease;
}
:host([data-dark="1"]) .subject-tab {
  background: #131f33;
  border-color: #283b5c;
  color: #dbe7f7;
}
.subject-tab:hover { border-color: #0f766e; }
.subject-tab[aria-current="page"] {
  background: #0c2340;
  border-color: #0c2340;
  color: #fff;
  box-shadow: 0 6px 18px rgba(12,35,64,0.18);
}
:host([data-dark="1"]) .subject-tab[aria-current="page"] {
  background: #0f766e;
  border-color: #0f766e;
}
.subject-tab small {
  font-size: .74rem;
  padding: .1rem .42rem;
  border-radius: 6px;
  background: rgba(15, 118, 110, 0.12);
  color: #0f766e;
}
.subject-tab[aria-current="page"] small {
  background: rgba(255,255,255,0.18);
  color: #a7f3d0;
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: .65rem;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border: 1px solid #d5e0ee;
  border-radius: 14px;
  padding: .75rem 1rem;
  margin-bottom: 16px;
  position: sticky;
  top: 62px;
  z-index: 15;
  box-shadow: 0 6px 20px rgba(12,35,64,0.06);
}
:host([data-dark="1"]) .toolbar {
  background: #131f33;
  border-color: #283b5c;
}
.filter-box {
  flex: 1;
  min-width: 240px;
  display: flex;
  align-items: center;
  gap: .5rem;
}
.filter-box input {
  width: 100%;
  padding: .5rem .8rem;
  border-radius: 9px;
  border: 1px solid #bfd0e6;
  background: #f8fafd;
  color: inherit;
  font: inherit;
  font-size: .92rem;
}
:host([data-dark="1"]) .filter-box input {
  background: #0d1728;
  border-color: #324a72;
}
.btn-group { display: flex; flex-wrap: wrap; gap: .45rem; align-items: center; }
.btn {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  padding: .48rem .82rem;
  border-radius: 9px;
  border: 1px solid #c9d7ea;
  background: #fff;
  color: #162b46;
  font: inherit;
  font-size: .85rem;
  font-weight: 750;
  text-decoration: none;
  cursor: pointer;
}
:host([data-dark="1"]) .btn {
  background: #1a2942;
  border-color: #324a72;
  color: #e6eefb;
}
.btn:hover { border-color: #0f766e; background: #ecf8f5; color: #0f766e; }
:host([data-dark="1"]) .btn:hover { background: #16373a; color: #5eead4; }
.btn.primary { background: #0f766e; border-color: #0f766e; color: #fff; }
.btn.primary:hover { background: #0d5f59; color: #fff; }
.content-grid {
  display: grid;
  grid-template-columns: 275px minmax(0, 1fr);
  gap: 1.25rem;
  align-items: start;
}
.toc-panel {
  position: sticky;
  top: 132px;
  max-height: calc(100vh - 152px);
  overflow-y: auto;
  background: #fff;
  border: 1px solid #d5e0ee;
  border-radius: 15px;
  padding: .95rem;
}
:host([data-dark="1"]) .toc-panel {
  background: #131f33;
  border-color: #283b5c;
}
.toc-title {
  font-size: .82rem;
  font-weight: 850;
  text-transform: uppercase;
  letter-spacing: .04em;
  color: #5b708b;
  margin: 0 0 .55rem;
}
.toc-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
.toc-list button {
  width: 100%;
  text-align: left;
  border: 0;
  background: transparent;
  color: inherit;
  padding: .36rem .52rem;
  border-radius: 7px;
  font: inherit;
  font-size: .83rem;
  line-height: 1.38;
  cursor: pointer;
}
.toc-list button:hover { background: #e6f4f1; color: #0f766e; }
:host([data-dark="1"]) .toc-list button:hover { background: #1a333a; color: #5eead4; }
.toc-list button.toc-h3 { padding-left: 1.15rem; font-size: .79rem; color: #556b86; }
:host([data-dark="1"]) .toc-list button.toc-h3 { color: #9ab0cd; }
.doc-sheet {
  background: #fff;
  border: 1px solid #d5e0ee;
  border-radius: 18px;
  padding: clamp(20px, 3.5vw, 44px);
  box-shadow: 0 8px 26px rgba(12,35,64,0.05);
  min-width: 0;
}
:host([data-dark="1"]) .doc-sheet {
  background: #131f33;
  border-color: #283b5c;
}
.note-section {
  padding-bottom: 1.2rem;
  margin-bottom: 1.4rem;
  border-bottom: 1px solid #e6eef7;
}
:host([data-dark="1"]) .note-section { border-bottom-color: #223453; }
.note-section:last-child { border-bottom: 0; margin-bottom: 0; }
.doc-sheet h1 { font-size: clamp(1.55rem, 2.7vw, 2.15rem); margin: 0 0 .9rem; color: #0c2340; line-height: 1.25; }
.doc-sheet h2 { font-size: 1.34rem; margin: 1.3rem 0 .7rem; color: #0f4c5c; padding-bottom: .35rem; border-bottom: 2px solid #e0f2fe; }
.doc-sheet h3 { font-size: 1.1rem; margin: 1.15rem 0 .5rem; color: #1e3a5f; }
.doc-sheet h4 { font-size: .98rem; margin: .9rem 0 .4rem; }
:host([data-dark="1"]) .doc-sheet h1 { color: #f1f5f9; }
:host([data-dark="1"]) .doc-sheet h2 { color: #5eead4; border-bottom-color: #1e3a5f; }
:host([data-dark="1"]) .doc-sheet h3 { color: #93c5fd; }
.doc-sheet p { margin: 0 0 .75rem; }
.doc-sheet ul, .doc-sheet ol { margin: .35rem 0 .85rem; padding-left: 1.45rem; }
.doc-sheet li { margin: .28rem 0; }
.doc-sheet code {
  font-family: ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace;
  font-size: .88em;
  background: #eef3f9;
  color: #0f3f6e;
  padding: .14rem .38rem;
  border-radius: 5px;
}
:host([data-dark="1"]) .doc-sheet code {
  background: #1e2f4d;
  color: #93c5fd;
}
.code-wrap {
  position: relative;
  margin: .8rem 0 1.05rem;
  border-radius: 12px;
  overflow: hidden;
  background: #0d1b2a;
  border: 1px solid #233a54;
}
.code-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: .38rem .8rem;
  background: #15283d;
  color: #9ab3cc;
  font-size: .76rem;
  font-family: ui-monospace, Consolas, monospace;
}
.copy-btn {
  border: 1px solid #355270;
  background: #1c3550;
  color: #e0f2fe;
  border-radius: 6px;
  padding: .18rem .55rem;
  font-size: .75rem;
  font-weight: 700;
  cursor: pointer;
}
.copy-btn:hover { background: #0f766e; border-color: #14b8a6; }
.code-wrap pre {
  margin: 0;
  padding: .9rem 1rem;
  overflow-x: auto;
  color: #e6f1ff;
}
.code-wrap pre code {
  background: transparent !important;
  color: inherit !important;
  padding: 0;
  font-size: .87rem;
  line-height: 1.55;
}
.table-scroll {
  overflow-x: auto;
  margin: .8rem 0 1.1rem;
  border: 1px solid #d7e2f0;
  border-radius: 11px;
}
:host([data-dark="1"]) .table-scroll { border-color: #283b5c; }
table {
  width: 100%;
  border-collapse: collapse;
  font-size: .89rem;
}
th, td {
  padding: .58rem .78rem;
  border-bottom: 1px solid #e3ebf5;
  text-align: left;
  vertical-align: top;
}
:host([data-dark="1"]) th, :host([data-dark="1"]) td { border-bottom-color: #223453; }
th {
  background: #f1f6fc;
  font-weight: 800;
  color: #153252;
}
:host([data-dark="1"]) th {
  background: #1a2942;
  color: #bae6fd;
}
tr:last-child td { border-bottom: 0; }
blockquote, .alert {
  margin: .85rem 0;
  padding: .8rem 1.05rem;
  border-left: 4px solid #0f766e;
  background: #f0fdfa;
  border-radius: 0 10px 10px 0;
}
:host([data-dark="1"]) blockquote, :host([data-dark="1"]) .alert {
  background: rgba(15, 118, 110, 0.14);
}
.alert-title { font-weight: 850; font-size: .86rem; margin-bottom: .25rem; text-transform: uppercase; letter-spacing: .03em; }
.alert-warning { border-left-color: #d97706; background: #fffbeb; color: #78350f; }
.alert-important { border-left-color: #4f46e5; background: #eef2ff; color: #312e81; }
.alert-caution { border-left-color: #e11d48; background: #fff1f2; color: #881337; }
:host([data-dark="1"]) .alert-warning { background: rgba(217, 119, 6, 0.16); color: #fde68a; }
:host([data-dark="1"]) .alert-important { background: rgba(79, 70, 229, 0.18); color: #c7d2fe; }
:host([data-dark="1"]) .alert-caution { background: rgba(225, 29, 72, 0.18); color: #fecdd3; }
.math-display { overflow-x: auto; padding: .35rem 0; margin: .45rem 0; }
mark.hl { background: #fde047; color: #111827; padding: 0 2px; border-radius: 3px; }
.filter-count { font-size: .83rem; font-weight: 700; color: #0f766e; white-space: nowrap; }
@media (max-width: 960px) {
  .top-banner, .content-grid { grid-template-columns: 1fr; }
  .toc-panel { position: static; max-height: 240px; }
  .toolbar { position: static; }
}
@media print {
  :host { background: #fff !important; color: #000 !important; font-size: 9.5pt; line-height: 1.45; }
  .wrap { max-width: 100%; padding: 0; }
  .top-banner, .subject-tabs, .toolbar, .toc-panel, .copy-btn { display: none !important; }
  .content-grid { display: block; }
  .doc-sheet { border: 0; box-shadow: none; padding: 0; }
  .note-section { break-inside: auto; page-break-inside: auto; }
  h2, h3 { break-after: avoid; page-break-after: avoid; }
  .code-wrap, .alert, blockquote, table { break-inside: avoid; }
  .code-wrap { background: #f5f7fa !important; border: 1px solid #ccc !important; }
  .code-wrap pre { color: #111 !important; white-space: pre-wrap; }
}
`;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  // Convert Markdown to clean HTML while strictly protecting LaTeX math ($...$ and $$...$$) and code blocks
  function renderMarkdownToSections(md) {
    const mathTokens = [];
    const codeTokens = [];

    // 1. Protect fenced code blocks first (including indented fenced blocks inside lists)
    let text = md.replace(/^[ \t]*```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)^[ \t]*```/gm, (_, lang, rawCode) => {
      const id = codeTokens.length;
      const linesArr = rawCode.replace(/\s+$/, "").split(/\r?\n/);
      const nonEmpty = linesArr.filter((l) => l.trim().length > 0);
      const minIndent = nonEmpty.length
        ? Math.min(...nonEmpty.map((l) => (l.match(/^[ \t]*/)?.[0].length || 0)))
        : 0;
      const dedented = minIndent > 0 ? linesArr.map((l) => l.slice(minIndent)).join("\n") : linesArr.join("\n");
      codeTokens.push({ lang: lang || "text", code: dedented });
      return `\n\u0000CODE_${id}\u0000\n`;
    });

    // 2. Protect inline code spans `...`
    const inlineCodes = [];
    text = text.replace(/`([^`\n]+)`/g, (_, code) => {
      const id = inlineCodes.length;
      inlineCodes.push(code);
      return `\u0000ICODE_${id}\u0000`;
    });

    // 3. Protect display math $$...$$
    text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, expr) => {
      const id = mathTokens.length;
      mathTokens.push({ display: true, expr: expr.trim() });
      return `\u0000MATH_${id}\u0000`;
    });

    // 4. Protect inline math $...$
    text = text.replace(/(^|[^\\$])\$([^\n$]+?)\$/g, (m, prefix, expr) => {
      const id = mathTokens.length;
      mathTokens.push({ display: false, expr: expr.trim() });
      return `${prefix}\u0000MATH_${id}\u0000`;
    });

    function formatInline(line) {
      let out = esc(line);
      out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
      out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
      out = out.replace(/\u0000ICODE_(\d+)\u0000/g, (_, i) => `<code>${esc(inlineCodes[Number(i)])}</code>`);
      out = out.replace(/\u0000CODE_(\d+)\u0000/g, (_, i) => {
        const tok = codeTokens[Number(i)];
        return `<div class="code-wrap"><div class="code-bar"><span>${esc(tok.lang.toUpperCase())}</span><button type="button" class="copy-btn" data-copy-code="${esc(tok.code)}">复制代码</button></div><pre><code>${esc(tok.code)}</code></pre></div>`;
      });
      out = out.replace(/\u0000MATH_(\d+)\u0000/g, (_, i) => {
        const tok = mathTokens[Number(i)];
        return tok.display
          ? `<div class="math-display" data-latex-display="${esc(tok.expr)}">$$${esc(tok.expr)}$$</div>`
          : `<span class="math-inline" data-latex-inline="${esc(tok.expr)}">$${esc(tok.expr)}$</span>`;
      });
      return out;
    }

    // Split by ## H2 sections so open-book filtering works per logical exam topic!
    const lines = text.split(/\r?\n/);
    const sections = [];
    let current = { id: "sec-intro", title: "总览与规则", level: 2, lines: [], headings: [] };
    let secIdx = 0;

    for (const line of lines) {
      const h2 = line.match(/^##\s+(.+)$/);
      if (h2) {
        if (current.lines.length) sections.push(current);
        secIdx++;
        const cleanTitle = h2[1].replace(/\u0000ICODE_(\d+)\u0000/g, (_, i) => inlineCodes[Number(i)])
                                 .replace(/\u0000MATH_(\d+)\u0000/g, (_, i) => mathTokens[Number(i)].expr)
                                 .replace(/[*`]/g, "").trim();
        current = { id: "sec-" + secIdx, title: cleanTitle, level: 2, lines: [line], headings: [] };
      } else {
        const h3 = line.match(/^###\s+(.+)$/);
        if (h3) {
          const h3Id = current.id + "-sub-" + (current.headings.length + 1);
          const cleanH3 = h3[1].replace(/\u0000ICODE_(\d+)\u0000/g, (_, i) => inlineCodes[Number(i)])
                                .replace(/\u0000MATH_(\d+)\u0000/g, (_, i) => mathTokens[Number(i)].expr)
                                .replace(/[*`]/g, "").trim();
          current.headings.push({ id: h3Id, title: cleanH3 });
          current.lines.push(`### [${h3Id}] ${h3[1]}`);
        } else {
          current.lines.push(line);
        }
      }
    }
    if (current.lines.length) sections.push(current);

    function parseBlockLines(blockLines, secId) {
      const html = [];
      let i = 0;
      while (i < blockLines.length) {
        const raw = blockLines[i];
        const trimmed = raw.trim();
        if (!trimmed || /^---+$/.test(trimmed)) { i++; continue; }

        // Fenced code placeholder
        const codeMatch = trimmed.match(/^\u0000CODE_(\d+)\u0000$/);
        if (codeMatch) {
          const tok = codeTokens[Number(codeMatch[1])];
          html.push(`<div class="code-wrap"><div class="code-bar"><span>${esc(tok.lang.toUpperCase())}</span><button type="button" class="copy-btn" data-copy-code="${esc(tok.code)}">复制代码</button></div><pre><code>${esc(tok.code)}</code></pre></div>`);
          i++; continue;
        }

        // Display math placeholder on its own line
        const mathMatch = trimmed.match(/^\u0000MATH_(\d+)\u0000$/);
        if (mathMatch && mathTokens[Number(mathMatch[1])].display) {
          const tok = mathTokens[Number(mathMatch[1])];
          html.push(`<div class="math-display" data-latex-display="${esc(tok.expr)}">$$${esc(tok.expr)}$$</div>`);
          i++; continue;
        }

        // Headings
        const h1m = raw.match(/^#\s+(.+)$/);
        if (h1m) { html.push(`<h1>${formatInline(h1m[1])}</h1>`); i++; continue; }
        const h2m = raw.match(/^##\s+(.+)$/);
        if (h2m) { html.push(`<h2 id="${secId}">${formatInline(h2m[1])}</h2>`); i++; continue; }
        const h3m = raw.match(/^###\s+\[([^\]]+)\]\s+(.+)$/);
        if (h3m) { html.push(`<h3 id="${h3m[1]}">${formatInline(h3m[2])}</h3>`); i++; continue; }
        const h4m = raw.match(/^####\s+(.+)$/);
        if (h4m) { html.push(`<h4>${formatInline(h4m[1])}</h4>`); i++; continue; }

        // Table
        if (trimmed.startsWith("|") && i + 1 < blockLines.length && /^\s*\|[\s:-]+\|/.test(blockLines[i + 1])) {
          const parseRow = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => formatInline(c.trim()));
          const headers = parseRow(blockLines[i]);
          i += 2;
          const rows = [];
          while (i < blockLines.length && blockLines[i].trim().startsWith("|")) {
            rows.push(parseRow(blockLines[i]));
            i++;
          }
          html.push(`<div class="table-scroll"><table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
          continue;
        }

        // Blockquote / GitHub Alert
        if (trimmed.startsWith(">")) {
          const qLines = [];
          while (i < blockLines.length && blockLines[i].trim().startsWith(">")) {
            qLines.push(blockLines[i].trim().replace(/^>\s?/, ""));
            i++;
          }
          const alertM = qLines[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
          if (alertM) {
            const kind = alertM[1].toLowerCase();
            const rest = [alertM[2], ...qLines.slice(1)].filter(Boolean).map(formatInline).join("<br>");
            html.push(`<div class="alert alert-${kind}"><div class="alert-title">${esc(kind)}</div><div>${rest}</div></div>`);
          } else {
            html.push(`<blockquote>${qLines.filter(Boolean).map((l) => `<p>${formatInline(l)}</p>`).join("")}</blockquote>`);
          }
          continue;
        }

        // Lists (unordered & ordered with simple nested bullets)
        if (/^\s*([-*]|\d+\.)\s+/.test(raw)) {
          const isOrdered = /^\s*\d+\.\s+/.test(raw);
          const tag = isOrdered ? "ol" : "ul";
          const items = [];
          while (i < blockLines.length && (/^\s*([-*]|\d+\.)\s+/.test(blockLines[i]) || /^\s{2,}\S/.test(blockLines[i]))) {
            const lineStr = blockLines[i];
            if (/^\s{2,}([-*]|\d+\.)\s+/.test(lineStr) && items.length) {
              items[items.length - 1] += `<div style="margin-top:.25rem;padding-left:1rem">• ${formatInline(lineStr.replace(/^\s*([-*]|\d+\.)\s+/, ""))}</div>`;
            } else if (/^\s*([-*]|\d+\.)\s+/.test(lineStr)) {
              items.push(formatInline(lineStr.replace(/^\s*([-*]|\d+\.)\s+/, "")));
            } else if (items.length) {
              items[items.length - 1] += " " + formatInline(lineStr.trim());
            }
            i++;
          }
          html.push(`<${tag}>${items.map((it) => `<li>${it}</li>`).join("")}</${tag}>`);
          continue;
        }

        // Paragraph
        html.push(`<p>${formatInline(trimmed)}</p>`);
        i++;
      }
      return html.join("\n");
    }

    return sections.map((sec) => ({
      id: sec.id,
      title: sec.title,
      headings: sec.headings,
      rawText: sec.lines.join(" ").toLowerCase(),
      html: parseBlockLines(sec.lines, sec.id)
    }));
  }

  const globalParsedCache = new Map();
  const fragmentCache = new Map();
  window.KCLParseNoteSections = renderMarkdownToSections;
  window.KCLRenderMarkdownFragment = function (md) {
    if (!md) return "";
    if (fragmentCache.has(md)) return fragmentCache.get(md);
    const html = renderMarkdownToSections(String(md)).map((s) => s.html).join("\n");
    fragmentCache.set(md, html);
    return html;
  };
  window.KCLGetDeepPoint = function (subject, chapterId, index) {
    const bucket = window.KCL_DEEP_POINTS && window.KCL_DEEP_POINTS[subject];
    if (!bucket) return null;
    const raw = bucket[`${chapterId}:${index}`];
    if (!raw) return null;
    const figure = window.KCLFigures?.html(subject + "/" + chapterId + "/" + index) || "";
    if (typeof raw === "string") {
      return { english: "", html: figure+window.KCLRenderMarkdownFragment(raw) };
    }
    return {
      english: raw.english || "",
      html: figure+window.KCLRenderMarkdownFragment(raw.md || "")
    };
  };
  window.KCLGetNoteSections = function (noteId) {
    if (globalParsedCache.has(noteId)) return globalParsedCache.get(noteId);
    const note = (window.KCL_BME_NOTES || []).find((n) => n.id === noteId);
    if (!note) return [];
    const parsed = renderMarkdownToSections(note.markdown);
    parsed.forEach((section, index) => {
      const chapter = note.chapters[index];
      if (!chapter || !window.KCLFigures) return;
      if (section.headings.length) {
        let pos = 0;
        section.html = section.html.replace(/<\/h3>/g, end => end + window.KCLFigures.html(chapter.points[pos++]?.id));
      } else if (chapter.points.length) {
        const figure = window.KCLFigures.html(chapter.points[0].id);
        section.html = /<\/h[12]>/.test(section.html)
          ? section.html.replace(/<\/h[12]>/, end => end + figure)
          : figure + section.html;
      }
    });
    globalParsedCache.set(noteId, parsed);
    return parsed;
  };

  window.KCLDeepLectureCSS = `
.bilingual-deep-wrap {
  margin: 1rem 0 1.35rem;
  border: 1.5px solid #99f6e4;
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(12, 35, 64, 0.06);
  overflow: hidden;
}
:host([data-dark="1"]) .bilingual-deep-wrap {
  background: #131f33;
  border-color: #1f4e58;
}
.bilingual-deep-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .6rem 1rem;
  padding: .85rem 1.25rem;
  background: linear-gradient(90deg, #0c2340 0%, #0f766e 100%);
  color: #ffffff;
}
.bilingual-deep-head strong {
  font-size: .96rem;
  letter-spacing: -.01em;
}
.bilingual-deep-head small {
  display: block;
  color: #ccfbf1;
  font-size: .79rem;
  margin-top: .12rem;
}
.bilingual-deep-head a {
  display: inline-flex;
  align-items: center;
  padding: .34rem .75rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: #ffffff !important;
  text-decoration: none;
  font-size: .8rem;
  font-weight: 750;
  white-space: nowrap;
}
.bilingual-deep-head a:hover { background: rgba(255, 255, 255, 0.28); }
.bilingual-decoder-details {
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
}
:host([data-dark="1"]) .bilingual-decoder-details {
  background: #0e1829;
  border-bottom-color: #263a5c;
}
.bilingual-decoder-details > summary {
  cursor: pointer;
  padding: .75rem 1.25rem;
  font-weight: 800;
  font-size: .9rem;
  color: #0f766e;
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .5rem;
}
:host([data-dark="1"]) .bilingual-decoder-details > summary { color: #5eead4; }
.bilingual-decoder-details > summary::-webkit-details-marker { display: none; }
.bilingual-decoder-details > summary::after {
  content: "展开英文审题词典 ▾";
  font-size: .78rem;
  padding: .18rem .55rem;
  border-radius: 6px;
  background: rgba(15, 118, 110, 0.12);
}
.bilingual-decoder-details[open] > summary::after { content: "收起词典 ▴"; }
.bilingual-decoder-body, .bilingual-lecture-sheet {
  padding: 1.15rem clamp(16px, 2.5vw, 28px) 1.35rem;
  line-height: 1.7;
  font-size: .95rem;
}
.bilingual-lecture-sheet h2 {
  font-size: 1.28rem;
  margin: .3rem 0 .75rem;
  color: #0f4c5c;
  padding-bottom: .38rem;
  border-bottom: 2px solid #e0f2fe;
}
.bilingual-lecture-sheet h3, .bilingual-decoder-body h3 {
  font-size: 1.07rem;
  margin: 1.1rem 0 .48rem;
  color: #1e3a5f;
}
.bilingual-lecture-sheet h4, .bilingual-decoder-body h4 {
  font-size: .96rem;
  margin: .85rem 0 .35rem;
}
:host([data-dark="1"]) .bilingual-lecture-sheet h2 { color: #5eead4; border-bottom-color: #1e3a5f; }
:host([data-dark="1"]) .bilingual-lecture-sheet h3, :host([data-dark="1"]) .bilingual-decoder-body h3 { color: #93c5fd; }
.bilingual-deep-wrap p { margin: 0 0 .72rem; }
.bilingual-deep-wrap ul, .bilingual-deep-wrap ol { margin: .35rem 0 .85rem; padding-left: 1.45rem; }
.bilingual-deep-wrap li { margin: .28rem 0; }
.bilingual-deep-wrap code {
  font-family: ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace;
  font-size: .88em;
  background: #eef3f9;
  color: #0f3f6e;
  padding: .13rem .36rem;
  border-radius: 5px;
}
:host([data-dark="1"]) .bilingual-deep-wrap code { background: #1e2f4d; color: #93c5fd; }
.bilingual-deep-wrap .code-wrap {
  position: relative;
  margin: .8rem 0 1.05rem;
  border-radius: 12px;
  overflow: hidden;
  background: #0d1b2a;
  border: 1px solid #233a54;
}
.bilingual-deep-wrap .code-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: .38rem .8rem;
  background: #15283d;
  color: #9ab3cc;
  font-size: .76rem;
  font-family: ui-monospace, Consolas, monospace;
}
.bilingual-deep-wrap .copy-btn {
  border: 1px solid #355270;
  background: #1c3550;
  color: #e0f2fe;
  border-radius: 6px;
  padding: .18rem .55rem;
  font-size: .75rem;
  font-weight: 700;
  cursor: pointer;
}
.bilingual-deep-wrap .copy-btn:hover { background: #0f766e; border-color: #14b8a6; }
.bilingual-deep-wrap .code-wrap pre {
  margin: 0;
  padding: .9rem 1rem;
  overflow-x: auto;
  color: #e6f1ff;
}
.bilingual-deep-wrap .code-wrap pre code {
  background: transparent !important;
  color: inherit !important;
  padding: 0;
  font-size: .86rem;
  line-height: 1.55;
}
.bilingual-deep-wrap .table-scroll {
  overflow-x: auto;
  margin: .75rem 0 1.05rem;
  border: 1px solid #d7e2f0;
  border-radius: 11px;
}
:host([data-dark="1"]) .bilingual-deep-wrap .table-scroll { border-color: #283b5c; }
.bilingual-deep-wrap table { width: 100%; border-collapse: collapse; font-size: .88rem; }
.bilingual-deep-wrap th, .bilingual-deep-wrap td {
  padding: .55rem .75rem;
  border-bottom: 1px solid #e3ebf5;
  text-align: left;
  vertical-align: top;
}
:host([data-dark="1"]) .bilingual-deep-wrap th, :host([data-dark="1"]) .bilingual-deep-wrap td { border-bottom-color: #223453; }
.bilingual-deep-wrap th { background: #f1f6fc; font-weight: 800; color: #153252; }
:host([data-dark="1"]) .bilingual-deep-wrap th { background: #1a2942; color: #bae6fd; }
.bilingual-deep-wrap tr:last-child td { border-bottom: 0; }
.bilingual-deep-wrap blockquote, .bilingual-deep-wrap .alert {
  margin: .8rem 0;
  padding: .78rem 1rem;
  border-left: 4px solid #0f766e;
  background: #f0fdfa;
  border-radius: 0 10px 10px 0;
}
:host([data-dark="1"]) .bilingual-deep-wrap blockquote, :host([data-dark="1"]) .bilingual-deep-wrap .alert {
  background: rgba(15, 118, 110, 0.14);
}
.bilingual-deep-wrap .alert-title { font-weight: 850; font-size: .84rem; margin-bottom: .22rem; text-transform: uppercase; }
.bilingual-deep-wrap .alert-warning { border-left-color: #d97706; background: #fffbeb; color: #78350f; }
.bilingual-deep-wrap .alert-important { border-left-color: #4f46e5; background: #eef2ff; color: #312e81; }
.bilingual-deep-wrap .alert-caution { border-left-color: #e11d48; background: #fff1f2; color: #881337; }
:host([data-dark="1"]) .bilingual-deep-wrap .alert-warning { background: rgba(217, 119, 6, 0.16); color: #fde68a; }
:host([data-dark="1"]) .bilingual-deep-wrap .alert-important { background: rgba(79, 70, 229, 0.18); color: #c7d2fe; }
:host([data-dark="1"]) .bilingual-deep-wrap .alert-caution { background: rgba(225, 29, 72, 0.18); color: #fecdd3; }
.bilingual-deep-wrap .math-display, .deep-point-body .math-display { overflow-x: auto; padding: .35rem 0; margin: .45rem 0; }
.deep-point-body { margin-top: .55rem; line-height: 1.72; font-size: .95rem; }
.deep-point-body ul, .deep-point-body ol { margin: .35rem 0 .75rem; padding-left: 1.38rem; }
.deep-point-body li { margin: .32rem 0; }
.deep-point-body p { margin: 0 0 .62rem; }
.deep-point-body code {
  font-family: ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace;
  font-size: .87em;
  background: #eef3f9;
  color: #0f3f6e;
  padding: .12rem .36rem;
  border-radius: 5px;
}
:host([data-dark="1"]) .deep-point-body code { background: #1e2f4d; color: #93c5fd; }
.deep-point-body .code-wrap {
  position: relative;
  margin: .65rem 0 .85rem;
  border-radius: 11px;
  overflow: hidden;
  background: #0d1b2a;
  border: 1px solid #233a54;
}
.deep-point-body .code-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: .35rem .78rem;
  background: #15283d;
  color: #9ab3cc;
  font-size: .75rem;
  font-family: ui-monospace, Consolas, monospace;
}
.deep-point-body .copy-btn {
  border: 1px solid #355270;
  background: #1c3550;
  color: #e0f2fe;
  border-radius: 6px;
  padding: .16rem .52rem;
  font-size: .74rem;
  font-weight: 700;
  cursor: pointer;
}
.deep-point-body .copy-btn:hover { background: #0f766e; border-color: #14b8a6; }
.deep-point-body .code-wrap pre {
  margin: 0;
  padding: .82rem .95rem;
  overflow-x: auto;
  color: #e6f1ff;
}
.deep-point-body .code-wrap pre code {
  background: transparent !important;
  color: inherit !important;
  padding: 0;
  font-size: .85rem;
  line-height: 1.54;
}
.deep-point-subtitle {
  margin: .15rem 0 .45rem !important;
  font-size: .86rem;
  font-weight: 650;
  color: #0f766e;
  letter-spacing: .01em;
}
:host([data-dark="1"]) .deep-point-subtitle { color: #5eead4; }
`;

  window.KCLNotesApp = {
    css: NOTES_CSS,
    markup: `<div class="wrap" id="main" tabindex="-1"></div>`,
    dataId: "notes-app-meta",
    data: { version: "2.0" },
    start(dom, runtime, locationView) {
      const notesList = window.KCL_BME_NOTES || [];
      const main = dom.getElementById("main");
      let activeId = "anatomy";
      let filterQuery = "";

      function getParsed(note) {
        return window.KCLGetNoteSections(note.id);
      }

      function typesetRoot() {
        if (window.KCLTypesetElement) window.KCLTypesetElement(main);
      }

      function render() {
        const parts = locationView.hash.replace(/^#/, "").split("/");
        const requested = parts[0] === "home" ? (parts[1] || "anatomy") : (parts[0] || "anatomy");
        const note = notesList.find((n) => n.id === requested) || notesList[0];
        if (!note) {
          main.innerHTML = "<p>笔记数据加载失败，请检查 assets/notes-data.js。</p>";
          return;
        }
        activeId = note.id;
        const sections = getParsed(note);
        const ghUrl = "https://github.com/Aaron0837/kcl-bme-revision-hub/blob/codex/pages/" + note.repoPath;

        main.innerHTML = `
          <section class="top-banner">
            <div>
              <span class="kicker-pill">一等学位考试笔记库 · First-Class Honours Edition</span>
              <h1>${esc(note.code)} · ${esc(note.title)}</h1>
              <p>${esc(note.english)}（${esc(note.semester)} · 共 ${note.lines} 行深度推导、真题精解与速查表）</p>
            </div>
            <div class="banner-box">
              <strong>考场适用规则核准（KEATS 2026–27）</strong>
              <span>${esc(note.examRule)}</span>
            </div>
          </section>

          <nav class="subject-tabs" aria-label="切换科目笔记">
            ${notesList.map((n) => `
              <a class="subject-tab" href="#notes/${n.id}" ${n.id === note.id ? 'aria-current="page"' : ""}>
                <span>${esc(n.code)}</span>
                <span>${esc(n.title.replace(/一等学位全笔记|实战宝典|与下学期先修导图/g, ""))}</span>
                <small>${esc(n.badge.split("·")[0].trim())}</small>
              </a>
            `).join("")}
          </nav>

          <div class="toolbar">
            <div class="filter-box">
              <input type="search" id="note-filter" placeholder="考场极速检索本门笔记（输入公式名、定理、MATLAB 函数、解剖名词，实时过滤章节）…" value="${esc(filterQuery)}">
              <span class="filter-count" id="filter-status">全部 ${sections.length} 个大节</span>
            </div>
            <div class="btn-group">
              <button type="button" class="btn primary" id="print-note">打印 / 导出 A4 PDF 速查手册</button>
              <a class="btn" href="${esc(ghUrl)}" target="_blank" rel="noopener">在 GitHub 查看 Markdown 原文件</a>
              <a class="btn" href="#hub">返回总览</a>
            </div>
          </div>

          <div class="content-grid">
            <aside class="toc-panel" aria-label="本篇笔记目录">
              <p class="toc-title">章节速跳目录 (TOC)</p>
              <ul class="toc-list">
                ${sections.map((s) => `
                  <li><button type="button" data-scroll-to="${s.id}">${esc(s.title)}</button></li>
                  ${s.headings.map((h) => `<li><button type="button" class="toc-h3" data-scroll-to="${h.id}">${esc(h.title)}</button></li>`).join("")}
                `).join("")}
              </ul>
            </aside>
            <article class="doc-sheet" id="doc-sheet">
              ${sections.map((s) => `<section class="note-section" data-sec-id="${s.id}">${s.html}</section>`).join("")}
            </article>
          </div>
        `;

        typesetRoot();
        if (filterQuery) applyFilter(filterQuery);
      }

      function applyFilter(q) {
        filterQuery = q;
        const note = notesList.find((n) => n.id === activeId) || notesList[0];
        if (!note) return;
        const sections = getParsed(note);
        const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
        let visible = 0;
        for (const sec of sections) {
          const el = dom.querySelector(`[data-sec-id="${sec.id}"]`);
          if (!el) continue;
          const match = !terms.length || terms.every((t) => sec.rawText.includes(t));
          el.hidden = !match;
          if (match) visible++;
        }
        const status = dom.getElementById("filter-status");
        if (status) {
          status.textContent = terms.length
            ? `匹配 ${visible} / ${sections.length} 个章节`
            : `全部 ${sections.length} 个大节`;
        }
      }

      dom.addEventListener("input", (e) => {
        if (e.target.id === "note-filter") applyFilter(e.target.value);
      });

      dom.addEventListener("click", (e) => {
        const tocBtn = e.target.closest("[data-scroll-to]");
        if (tocBtn) {
          const target = dom.getElementById(tocBtn.getAttribute("data-scroll-to"));
          target?.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        if (e.target.closest("#print-note")) {
          runtime.print();
        }
      });

      runtime.addEventListener("hashchange", render);
      render();
    }
  };
})();
