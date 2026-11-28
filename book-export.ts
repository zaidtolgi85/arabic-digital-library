import { chapters, type Chapter, type Section } from "./book-content";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderSection(section: Section): string {
  const parts: string[] = [];
  parts.push(`<section class="sec">`);
  parts.push(`<h3>${esc(section.heading)}</h3>`);
  parts.push(`<p>${esc(section.body)}</p>`);

  if (section.bullets?.length) {
    parts.push(`<ul>`);
    for (const b of section.bullets) parts.push(`<li>${esc(b)}</li>`);
    parts.push(`</ul>`);
  }

  if (section.examples?.length) {
    parts.push(`<div class="examples">`);
    for (const ex of section.examples) {
      parts.push(
        `<div class="ex"><span class="ar" dir="rtl">${esc(ex.ar)}</span>` +
          `<span class="tr"><em>${esc(ex.translit)}</em><br>${esc(ex.en)}</span></div>`
      );
    }
    parts.push(`</div>`);
  }

  if (section.table) {
    const t = section.table;
    parts.push(`<figure>`);
    parts.push(`<table>`);
    parts.push(
      `<thead><tr>${t.headers
        .map((h) => `<th>${esc(h)}</th>`)
        .join("")}</tr></thead>`
    );
    parts.push(`<tbody>`);
    for (const row of t.rows) {
      parts.push(
        `<tr>${row
          .map(
            (cell, ci) =>
              `<td${ci === 0 ? ' class="ar"' : ""}>${esc(cell)}</td>`
          )
          .join("")}</tr>`
      );
    }
    parts.push(`</tbody></table>`);
    if (t.caption) parts.push(`<figcaption>${esc(t.caption)}</figcaption>`);
    parts.push(`</figure>`);
  }

  parts.push(`</section>`);
  return parts.join("\n");
}

function renderChapter(chapter: Chapter): string {
  return [
    `<article class="chapter">`,
    `<header class="chapter-head">`,
    `<p class="eyebrow">Chapter ${chapter.number}</p>`,
    `<h2 class="ar-title" dir="rtl">${esc(chapter.titleAr)}</h2>`,
    `<h1>${esc(chapter.titleEn)}</h1>`,
    `<p class="subtitle">${esc(chapter.subtitle)}</p>`,
    `</header>`,
    ...chapter.sections.map(renderSection),
    `</article>`,
  ].join("\n");
}

export function buildBookHtml(): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Arabic Grammar — A Three-Page Primer</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root { --ink:#1c1917; --muted:#57534e; --line:#e7e5e4; --paper:#fbf8f1; --accent:#92400e; }
  * { box-sizing: border-box; }
  body {
    margin:0; background:#e7e5e4; color:var(--ink);
    font-family: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
    line-height:1.75; -webkit-font-smoothing:antialiased;
  }
  .cover, .chapter {
    background:var(--paper); max-width: 720px; margin: 24px auto;
    padding: 56px 56px 64px; border-radius: 10px;
    box-shadow: 0 20px 45px -25px rgba(60,40,10,.45);
  }
  .cover { text-align:center; padding: 110px 56px; }
  .cover .eyebrow { font-size:11px; letter-spacing:.28em; text-transform:uppercase; color:var(--accent); }
  .cover .ar-title { font-family: Amiri, serif; font-size: 52px; line-height:1.25; margin: 24px 0 6px; }
  .cover h1 { font-size: 26px; font-weight:600; letter-spacing:-.01em; margin: 0; }
  .cover .rule { width:64px; height:1px; background:rgba(146,64,14,.4); margin: 26px auto; }
  .cover p { color:var(--muted); font-size:14px; margin:0; }
  .chapter-head { border-bottom:1px solid var(--line); padding-bottom:26px; margin-bottom:32px; }
  .eyebrow { font-size:11px; letter-spacing:.22em; text-transform:uppercase; color:var(--accent); margin:0; }
  .ar-title { font-family: Amiri, serif; font-size:40px; line-height:1.3; margin:14px 0 4px; }
  h1 { font-size:26px; font-weight:600; letter-spacing:-.01em; margin:0 0 10px; }
  .subtitle { color:var(--muted); font-size:15px; margin:0; }
  .sec { margin-bottom:28px; }
  .sec h3 { font-size:16px; font-weight:600; margin:0 0 6px; letter-spacing:-.01em; }
  .sec p { font-size:14.5px; margin:0; color:#292524; }
  .sec ul { margin:10px 0 0; padding-left:20px; }
  .sec li { font-size:14.5px; margin-bottom:4px; }
  .examples { margin-top:12px; border:1px solid var(--line); border-radius:8px; overflow:hidden; }
  .ex { display:flex; align-items:baseline; justify-content:space-between; gap:18px; padding:10px 16px; }
  .ex + .ex { border-top:1px solid var(--line); }
  .ex .ar { font-family: Amiri, serif; font-size:24px; line-height:1.5; }
  .ex .tr { font-size:12.5px; color:var(--muted); text-align:right; flex-shrink:0; }
  figure { margin:12px 0 0; }
  table { width:100%; border-collapse:collapse; font-size:13.5px; border:1px solid var(--line); border-radius:8px; overflow:hidden; }
  th { text-align:left; font-weight:500; color:var(--muted); background:#f5f1e8; padding:8px 14px; border-bottom:1px solid var(--line); }
  td { padding:8px 14px; border-bottom:1px solid var(--line); }
  tr:last-child td { border-bottom:0; }
  td.ar { font-family: Amiri, serif; font-size:19px; }
  figcaption { font-size:11.5px; color:var(--muted); margin-top:6px; }
  footer { text-align:center; color:#78716c; font-size:12px; padding: 8px 0 40px; }
  @media print {
    @page { size: A5 portrait; margin: 14mm 12mm; }
    body { background:#fff; }
    .cover, .chapter { box-shadow:none; margin:0; max-width:none; padding:0; background:#fff; break-after:page; }
    footer { display:none; }
  }
</style>
</head>
<body>
<div class="cover">
  <p class="eyebrow">A Primer</p>
  <p class="ar-title" dir="rtl">النَّحْوُ العَرَبِيّ</p>
  <h1>Arabic Grammar</h1>
  <div class="rule"></div>
  <p>Sounds, nouns and verbs — three chapters.</p>
</div>
${chapters.map(renderChapter).join("\n")}
<footer>Arabic Grammar · A three-page primer · Read right to left.</footer>
</body>
</html>`;
}

export function downloadBookHtml() {
  const html = buildBookHtml();
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "arabic-grammar-book.html";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
