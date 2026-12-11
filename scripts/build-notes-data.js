const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const notesDir = path.join(root, "notes");
const assetsDir = path.join(root, "assets");
fs.mkdirSync(assetsDir, { recursive: true });

const catalog = [
  {
    id: "anatomy",
    code: "4CCYB010",
    semester: "2026–27 SEM1",
    title: "人体解剖与生理学一等学位全笔记",
    english: "Introduction to Human Anatomy & Physiology",
    badge: "12月10日 CW3 急用 · 70% 期末",
    examRule:
      "CW3 在线限时 30题/30分钟（考 Weeks 7–9）；1月18日期末线下监考 2 小时（70%）。",
    file: "4CCYB010-Anatomy-Physiology-First-Class-Notes.md",
  },
  {
    id: "programming",
    code: "4CCYB040",
    semester: "2026–27 SEM1",
    title: "MATLAB 编程开卷机考实战宝典",
    english: "Computer Programming (MATLAB)",
    badge: "1月27日 60% 官方开卷机考可用",
    examRule:
      "官方确认开卷机考（Open-Book Lab Exam，2 小时，禁 AI）可直接打开本笔记复制/查阅模板；12月17日 CW3 占 40%。",
    file: "4CCYB040-MATLAB-Open-Book-Bible.md",
  },
  {
    id: "math",
    code: "4CCYB061",
    semester: "2026–27 SEM1",
    title: "生物医学工程数学一等学位全笔记",
    english: "Mathematics for Biomedical Engineering",
    badge: "含 KEATS 官方样卷 24 题全解",
    examRule:
      "70% 期末线下闭卷笔试（2 小时：20 道 MCQ + SAQ 选做），仅允许携带 Casio fx-83 / fx-85 计算器。",
    file: "4CCYB061-Mathematics-First-Class-Notes.md",
  },
  {
    id: "physics",
    code: "4CCYB050",
    semester: "2026–27 SEM1",
    title: "生物医学工程物理一等学位全笔记",
    english: "Physics for Biomedical Engineering",
    badge: "KEATS 2026 全 10 讲 + 习题课真题",
    examRule:
      "80% 期末线下监考笔试（2 小时），已按 2026–27 KEATS 最新光学、电磁学与原子量子物理讲义完整校准。",
    file: "4CCYB050-Physics-First-Class-Notes.md",
  },
  {
    id: "stats",
    code: "4CCYB090 + SEM2",
    semester: "2026–27 SEM2",
    title: "计算统计开卷宝典与下学期先修导图",
    english: "Computational Statistics & SEM2 Modules Preview",
    badge: "50% MATLAB 开卷机考 + 50% 笔试",
    examRule:
      "涵盖 4CCYB090 全 10 章检验决策树与 MATLAB 代码，以及 4CCYB020 电路、4CCYB062 力学、4MBI0001 CAD/PCB 先修。",
    file: "4CCYB090-Computational-Statistics-And-SEM2-Notes.md",
  },
];

// Source headings and optional, adjacent kcl-unit comments drive both readers.
const crypto = require("crypto");
const chapterDir = path.join(assetsDir, "notes");
fs.mkdirSync(chapterDir, { recursive: true });
const annotation = /<!--\s*kcl-unit\s+([\s\S]*?)-->/g;
const fields = [
  "objectives",
  "prerequisites",
  "derivation",
  "formulas",
  "worked",
  "pitfalls",
  "examMap",
  "selfCheck",
  "related",
];
function token(text) {
  return crypto.createHash("sha256").update(text).digest("hex").slice(0, 10);
}
function parseSections(markdown) {
  const sections = [];
  let section = { title: "课程导读", intro: [], headings: [] };
  let lines = section.intro,
    fence = false,
    comment = false;
  for (const line of markdown.split("\n")) {
    if (!fence && line.trimStart().startsWith("<!--")) comment = true;
    const heading = !comment && !fence && /^(#{2,3})\s+(.+)/.exec(line);
    if (heading && heading[1] === "##") {
      if (section.intro.length || section.headings.length)
        sections.push(section);
      section = { title: heading[2], intro: [], headings: [] };
      lines = section.intro;
    } else if (heading) {
      const point = { title: heading[2], lines: [] };
      section.headings.push(point);
      lines = point.lines;
    } else lines.push(line);
    if (!comment && /^\s*```/.test(line)) fence = !fence;
    if (comment && line.includes("-->")) comment = false;
  }
  sections.push(section);
  return sections;
}
function chapterNumber(section) {
  const match = /^(?:Week|Topics?|Chapters?|Ch)\s+(\d+)/i.exec(section.title);
  if (match) return Number(match[1]);
  if (/^(?:0\.|Section 0\b)/i.test(section.title)) return 0;
  return section.title === "课程导读" ? "intro" : "s-" + token(section.title);
}
function clean(text) {
  return text
    .replace(/[*`#>|]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
function buildUnit(code, n, h, title) {
  const raw = h.lines.join("\n");
  let added = {};
  const theory = raw
    .replace(annotation, (_, json) => {
      added = JSON.parse(json);
      return "";
    })
    .trim();
  const prefix = /^(S?\d+\.\d+)\b/i.exec(h.title)?.[1];
  const slug =
    added.slug ||
    (prefix
      ? "c-" + n + "-p-" + prefix.toLowerCase().replace(".", "-")
      : "p-" + token(h.title));
  const id = code + "." + slug;
  const codeBlock = /^[ \t]*```([^\n]*)\n([\s\S]*?)^[ \t]*```/gm;
  const worked = Array.from(theory.matchAll(codeBlock), (x) => ({
    level: "worked",
    prompt: "笔记代码示例",
    lang: x[1].trim(),
    code: x[2].trimEnd(),
  }));
  const prose = theory.replace(codeBlock, "");
  const formulas = Array.from(prose.matchAll(/\$\$([\s\S]*?)\$\$/g), (x) => ({
    latex: x[1].trim(),
    symbols: [],
    conditions: "",
  }));
  const refs = [
    ...new Set(
      Array.from(
        (h.title + " " + prose).matchAll(/\[MCQ\s+([^\]]+)\]/gi),
        (x) => x[1],
      ),
    ),
  ];
  const unit = {
    objectives: [],
    prerequisites: [],
    theory,
    derivation: [],
    formulas,
    worked,
    pitfalls: [],
    examMap: refs.map((q) => ({
      paper: code + " 课程 MCQ（源笔记标注）",
      questionId: "MCQ " + q,
    })),
    selfCheck: [],
    related: [],
    source: "inferred",
    lastVerified: null,
    badge: "知识点",
    ...added,
    id,
    slug,
    module: code,
    chapter: n,
    title: added.title || clean(h.title),
  };
  for (const field of fields)
    if (!Array.isArray(unit[field])) throw Error(id + " invalid " + field);
  unit.needsAuthored = fields.filter((k) => !unit[k].length);
  if (unit.formulas.some((f) => !f.symbols?.length || !f.conditions))
    unit.needsAuthored.push("formulaDefinitions");
  if (
    !["worked", "faded", "solo"].every((l) =>
      unit.worked.some((w) => w.level === l && w.answer),
    )
  )
    unit.needsAuthored.push("gradedExamples");
  if (!unit.lastVerified) unit.needsAuthored.push("verification");
  const summary =
    added.summary ||
    clean(prose.split("\n").find((l) => clean(l).length > 8) || h.title).slice(
      0,
      105,
    );
  const terms = [
    ...new Set(
      (title + " " + h.title + " " + prose).match(
        /[a-z][a-z0-9_-]{2,}|[\u4e00-\u9fff]{2,}/gi,
      ) || [],
    ),
  ].join(" ");
  const type = unit.worked.some((x) => x.code)
    ? "code"
    : unit.formulas.length
      ? "formula"
      : "concept";
  return {
    unit,
    meta: {
      id,
      slug,
      module: code,
      chapter: n,
      title: unit.title,
      summary,
      type,
      terms,
      badge: unit.badge,
    },
  };
}
const manifest = catalog.map((item) => {
  const original = fs
    .readFileSync(path.join(notesDir, item.file), "utf8")
    .replace(/\r\n?/g, "\n");
  const markdown = original.replace(annotation, "");
  const code = item.code.split(" ")[0],
    units = {},
    intros = {},
    numbers = new Set();
  const chapters = parseSections(original).map((section) => {
    const n = chapterNumber(section);
    if (numbers.has(n)) throw Error("Duplicate chapter " + code + "/" + n);
    numbers.add(n);
    const title = clean(section.title);
    const short =
      typeof n === "number"
        ? section.title.startsWith("Week")
          ? "第 " + n + " 周"
          : "第 " + n + " 章"
        : title.split(/[:(（]/)[0];
    intros[n] = section.intro.join("\n").trim();
    if (!section.headings.length && intros[n]) {
      section.headings.push({ title: section.title, lines: section.intro });
      intros[n] = "";
    }
    const points = section.headings.map((h) => {
      const { unit, meta } = buildUnit(code, n, h, title);
      if (units[unit.slug]) throw Error("Duplicate point " + unit.id);
      units[unit.slug] = unit;
      return meta;
    });
    return { n, title, short, points };
  });
  const chunk =
    "(function(){\nconst note=window.KCL_BME_NOTES.find(n=>n.id===" +
    JSON.stringify(item.id) +
    ");\n" +
    "note.markdown=" +
    JSON.stringify(markdown) +
    ";\n(window.KCL_NOTE_DETAILS ||= {})[note.id]=" +
    JSON.stringify({ units, intros }) +
    ";\n})();\n";
  fs.writeFileSync(path.join(chapterDir, item.id + ".js"), chunk);
  return {
    ...item,
    schemaVersion: 2,
    repoPath: "notes/" + item.file,
    lines: markdown.split("\n").length,
    chapters,
  };
});
const known = new Set(
  manifest.flatMap((m) => m.chapters.flatMap((c) => c.points.map((p) => p.id))),
);
for (const m of manifest) {
  const context = { window: { KCL_BME_NOTES: manifest } };
  require("vm").runInNewContext(
    fs.readFileSync(path.join(chapterDir, m.id + ".js"), "utf8"),
    context,
  );
  for (const unit of Object.values(context.window.KCL_NOTE_DETAILS[m.id].units))
    for (const id of unit.related)
      if (!known.has(id)) throw Error("Broken related point " + id);
  delete m.markdown;
}
fs.writeFileSync(
  path.join(assetsDir, "notes-data.js"),
  "window.KCL_BME_NOTES = " + JSON.stringify(manifest) + ";\n",
);
console.log(
  "Generated " +
    manifest.length +
    " modules, " +
    manifest.reduce((n, m) => n + m.chapters.length, 0) +
    " chapters, " +
    known.size +
    " points.",
);
