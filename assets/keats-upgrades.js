/* ==========================================================================
   KCL BME Revision Hub v2.0 — Global Enhancer:
   1. KaTeX Auto-Typesetting across main DOM & all open Shadow DOM modules
   2. Shadow DOM Responsive Layout & GPA Calculator UX Polish + KCL 120-Credit Preset
   3. Global Instant Search (Ctrl+K / /) across all 5 Notes & 4 Core Modules
   4. Live Assessment Countdown + Dark Mode Toggle + Progress JSON Backup/Restore
   ========================================================================== */
(function () {
  "use strict";

  const KATEX_CSS_URL = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css";

  // 1.Typeset math inside any DOM or ShadowRoot safely
  function ensureShadowKatexCss(root) {
    if (!root || root === document || root.querySelector?.('link[data-katex-css]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = KATEX_CSS_URL;
    link.setAttribute("data-katex-css", "1");
    root.prepend(link);
  }

  window.KCLTypesetElement = function (container) {
    if (!container) return;
    const rootNode = container.getRootNode?.();
    if (rootNode && rootNode.host) ensureShadowKatexCss(rootNode);

    if (!window.katex) return;

    // First render explicit data-latex-display / data-latex-inline placeholders from notes-app
    for (const el of container.querySelectorAll?.("[data-latex-display]:not([data-katex-done])") || []) {
      try {
        window.katex.render(el.getAttribute("data-latex-display"), el, { displayMode: true, throwOnError: false });
        el.setAttribute("data-katex-done", "1");
      } catch {}
    }
    for (const el of container.querySelectorAll?.("[data-latex-inline]:not([data-katex-done])") || []) {
      try {
        window.katex.render(el.getAttribute("data-latex-inline"), el, { displayMode: false, throwOnError: false });
        el.setAttribute("data-katex-done", "1");
      } catch {}
    }

    // Then run auto-render for any remaining $...$ / $$...$$ math in chapters, anatomy, or drills
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false },
            { left: "\\[", right: "\\]", display: true }
          ],
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option"],
          throwOnError: false
        });
      } catch {}
    }
  };

  // 2. Patch Shadow DOM CSS & inject KEATS v2 quick banners + KCL Year 1 GPA preset
  const SHADOW_POLISH_CSS = `
/* v2.0 Responsive & Form Control Polish */
.top-inner { flex-wrap: wrap !important; gap: .75rem 1.2rem !important; padding: .65rem clamp(14px, 3vw, 32px) !important; }
.tabs { flex-wrap: wrap !important; gap: .35rem !important; }
.chapter-strip, .strip { max-width: 100% !important; overflow-x: auto !important; padding-bottom: 4px; }
@media (max-width: 960px) {
  .layout { grid-template-columns: 1fr !important; }
  .sidebar { border-right: 0 !important; border-bottom: 1px solid #d9e3dc; }
  .side-inner { position: static !important; max-height: none !important; display: flex; flex-wrap: wrap; gap: 4px; padding: 12px 16px !important; }
  .side-progress, .side-title { width: 100%; }
}
.gradebook button, #add-module, [data-remove-module], .preset-kcl-btn {
  display: inline-flex; align-items: center; gap: .35rem;
  padding: .45rem .82rem; border-radius: 8px; border: 1px solid #9ab3aa;
  background: #fff; color: #163b33; font: inherit; font-size: .86rem; font-weight: 750;
  cursor: pointer; margin: .35rem .35rem .2rem 0; transition: all .14s ease;
}
.gradebook button:hover, #add-module:hover, .preset-kcl-btn:hover {
  background: #e3f2ec; border-color: #176450; color: #103d34;
}
.preset-kcl-btn { background: #176450 !important; border-color: #176450 !important; color: #fff !important; }
.preset-kcl-btn:hover { background: #103d34 !important; color: #fff !important; }
[data-remove-module] { border-color: #e2b4bd; color: #9f1239; background: #fff5f7; }
[data-remove-module]:hover { background: #ffe4ea; border-color: #be123c; }
.keats-v2-banner {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: .6rem 1rem; padding: .75rem 1.05rem; margin: 0 0 1rem;
  border-radius: 12px; background: linear-gradient(90deg, #ecfdf5, #eff6ff);
  border: 1px solid #a7f3d0; color: #064e3b; font-size: .88rem;
}
.keats-v2-banner a {
  display: inline-flex; align-items: center; padding: .34rem .74rem;
  border-radius: 8px; background: #0f766e; color: #fff !important;
  text-decoration: none; font-weight: 800; font-size: .82rem;
}
:host([data-dark="1"]) {
  background: #0b1320 !important; color: #e6eefb !important;
  --bg: #0b1320; --surface: #131f33; --paper: #131f33; --white: #131f33;
  --ink: #e6eefb; --muted: #9eb0cc; --line: #283b5c; --soft: #1a2e35; --cobalt-soft: #1a2942;
}
:host([data-dark="1"]) .top, :host([data-dark="1"]) .sidebar, :host([data-dark="1"]) .card,
:host([data-dark="1"]) .study-lesson, :host([data-dark="1"]) .study-index, :host([data-dark="1"]) .study-model,
:host([data-dark="1"]) .study-task, :host([data-dark="1"]) .parameters, :host([data-dark="1"]) .stats,
:host([data-dark="1"]) .status-bar, :host([data-dark="1"]) .timer {
  background: #131f33 !important; color: #e6eefb !important; border-color: #283b5c !important;
}
:host([data-dark="1"]) input, :host([data-dark="1"]) select, :host([data-dark="1"]) textarea {
  background: #0d1728 !important; color: #e6eefb !important; border-color: #354e78 !important;
}
:host([data-dark="1"]) .keats-v2-banner {
  background: rgba(15, 118, 110, 0.18); border-color: rgba(45, 212, 191, 0.35); color: #a7f3d0;
}
`;

  const BANNERS = {
    math: {
      text: "📘 已新增 2026–27 KEATS 全 10 章深度推导 + 官方样卷（20 道 MCQ + Windkessel/特征值/二重积分 4 道大题）逐题满分解析！注意：1 月期末笔试为闭卷且仅限 Casio fx-83/fx-85。",
      href: "#notes/math",
      btn: "打开数学一等学位全笔记 & 样卷解析 →"
    },
    physics: {
      text: "⚡ 已按 2026–27 KEATS 最新大纲校准 Weeks 1–11（含静电磁场、法拉第感应环状自感、卢瑟福散射、黑体辐射、40kV 电子显微镜德布罗意波长与薛定谔势阱习题课真题全解）！",
      href: "#notes/physics",
      btn: "打开物理一等学位全笔记 & 习题课真解 →"
    },
    programming: {
      text: "💻 1 月 27 日 CW4（60%）为官方确认 2 小时线下开卷机考（禁 AI，允许直接打开本笔记站）！已备齐即拷即用防错模板及 2026–27 CW2 / 往年 CW4 心电图找错真题全解。",
      href: "#notes/programming",
      btn: "打开 MATLAB 开卷机考实战宝典 →"
    }
  };

  const KCL_YEAR1_MODULES = [
    { name: "4CCYB010 Human Anatomy & Physiology (SEM1)", credits: "15", weight: "20", mark: "" },
    { name: "4CCYB040 Computer Programming MATLAB (SEM1)", credits: "15", weight: "0", mark: "" },
    { name: "4CCYB050 Physics for BME (SEM1)", credits: "15", weight: "20", mark: "" },
    { name: "4CCYB061 Mathematics for BME (SEM1)", credits: "15", weight: "30", mark: "" },
    { name: "4CCYB020 Electrical & Electronic Eng (SEM2)", credits: "15", weight: "0", mark: "" },
    { name: "4CCYB062 Mechanics for BME (SEM2)", credits: "15", weight: "0", mark: "" },
    { name: "4CCYB090 Computational Statistics (SEM2)", credits: "15", weight: "0", mark: "" },
    { name: "4MBI0001 CAD & PCB Design for BME (SEM2)", credits: "15", weight: "0", mark: "" }
  ];

  // Chapter / Lab -> First-Class Bilingual Textbook Note Section Prefix Mapping
  const CHAPTER_SECTION_MAP = {
    math: {
      noteId: "math",
      decoderPrefix: "0.",
      decoderSummary: "🔤 English Mathematical Exam Command-Word Decoder & SAQ Proof Templates（英文数学审题指令词典与证明题满分英文句式）",
      noteHref: "#notes/math",
      noteBtn: "打开数学完整一等笔记 →",
      chapters: {
        foundations: ["Topic 1:"],
        differentiation: ["Topic 2:"],
        vectors: ["Topic 3:"],
        matrices: ["Topic 4:"],
        integration: ["Topic 5:"],
        applications: ["Topic 6:"],
        complex: ["Topic 7:"],
        series: ["Topic 8:"],
        ode: ["Topic 9:"],
        multivariable: ["Topic 10:"]
      },
      examPrefixes: ["Official KEATS Sample Exam Paper"],
      examSummary: "📄 展开 KEATS 官方样卷 Exam_paper_example.pdf 全套 20 道英文 MCQ + 4 道大题完整英文题干与满分解析"
    },
    physics: {
      noteId: "physics",
      decoderPrefix: "0.",
      decoderSummary: "🔤 14 Lethal English Physics Wording Traps, Constants & Gauss/Ampère Symmetry Sentences（物理英文审题陷阱词典与必写英文对称性假设句）",
      noteHref: "#notes/physics",
      noteBtn: "打开物理完整一等笔记 →",
      chapters: {
        intro: ["Week 1:"],
        refract: ["Week 2"],
        lens: ["Week 3"],
        wave: ["Week 4"],
        fields: ["Week 5", "Week 7"],
        flux: ["Week 5", "Week 7"],
        circuits: ["Week 8"],
        nucleus: ["Week 9:"],
        bohr: ["Week 10:"],
        photons: ["Week 9:", "Week 11:"],
        quantum: ["Week 11:"]
      },
      examPrefixes: ["0."],
      examSummary: "🔤 展开物理英文审题 14 大高频陷阱、基本常数与高斯/安培定律必写英文对称性假设句"
    },
    programming: {
      noteId: "programming",
      decoderPrefix: "Section 0:",
      extraDecoderPrefix: "Section 1:",
      decoderSummary: "🔤 Official KCL English Programming Prompt Decoder & 30s Copy-Paste Templates（英文机考题干指令 → MATLAB 代码直译表 & 防错模板）",
      noteHref: "#notes/programming",
      noteBtn: "打开 MATLAB 开卷圣经全文 →",
      chapters: {
        basics: ["Ch 1:"],
        control: ["Ch 2:"],
        functions: ["Ch 3:"],
        testing: ["Ch 4:"],
        types: ["Ch 5:"],
        files: ["Ch 6:"],
        design: ["Ch 7:"],
        plotting: ["Ch 8:"],
        efficiency: ["Ch 9:"],
        images: ["Ch 10:"]
      },
      examPrefixes: ["Section 11:", "Section 12:"],
      examSummary: "📄 展开 2026–27 CW2 真题 & 历年 CW4（ECG 找错 / sinc 奇点 / 早产儿脑容量 / Dudeney 数）完整代码精解 + 英文报错 5 秒急救表"
    }
  };

  function buildChapterDeepLectureEl(group, routePath) {
    const cfg = CHAPTER_SECTION_MAP[group];
    if (!cfg || !window.KCLGetNoteSections) return null;
    const sections = window.KCLGetNoteSections(cfg.noteId);
    if (!sections || !sections.length) return null;

    const clean = (routePath || "#home").replace(/^#/, "");
    const parts = clean.split("/");
    const mode = parts[0];
    const subId = parts[1];
    const routeKey = `${mode}/${subId || ""}`;

    // Case A: Chapter or Physics Lab page (#chapter/<id> or #lab/<id>)
    if ((mode === "chapter" || mode === "lab") && subId && cfg.chapters[subId]) {
      const prefixes = cfg.chapters[subId];
      const matched = prefixes
        .map((p) => sections.find((s) => s.title.startsWith(p)))
        .filter(Boolean);
      if (!matched.length) return null;

      const dec1 = cfg.decoderPrefix ? sections.find((s) => s.title.startsWith(cfg.decoderPrefix)) : null;
      const dec2 = cfg.extraDecoderPrefix ? sections.find((s) => s.title.startsWith(cfg.extraDecoderPrefix)) : null;
      const decoderHtml = [dec1?.html, dec2?.html].filter(Boolean).join('<hr style="border:0;border-top:1px solid #e2e8f0;margin:1rem 0">');

      const wrap = document.createElement("section");
      wrap.className = "bilingual-deep-wrap";
      wrap.setAttribute("data-bilingual-route", routeKey);
      wrap.innerHTML = `
        <div class="bilingual-deep-head">
          <div>
            <strong>📖 First-Class Bilingual Textbook Lecture · 本章中英双语教材级深度讲义与英文破题精讲</strong>
            <small>完整覆盖 KCL 英文专业术语（English Academic Terms）、第一性原理公式推导与 KEATS 官方英文例题/习题课逐问详解</small>
          </div>
          <a href="${cfg.noteHref}">${cfg.noteBtn}</a>
        </div>
        ${decoderHtml ? `
        <details class="bilingual-decoder-details">
          <summary>${cfg.decoderSummary}</summary>
          <div class="bilingual-decoder-body">${decoderHtml}</div>
        </details>` : ""}
        <div class="bilingual-lecture-sheet">
          ${matched.map((m) => m.html).join('<hr style="border:0;border-top:2px dashed #cbd5e1;margin:1.5rem 0">')}
        </div>
      `;
      return wrap;
    }

    // Case B: Mock / Exam / Papers page (#mock, #mock/b, #papers)
    if ((mode === "mock" || mode === "papers") && cfg.examPrefixes?.length) {
      const matched = cfg.examPrefixes
        .map((p) => sections.find((s) => s.title.startsWith(p)))
        .filter(Boolean);
      if (!matched.length) return null;

      const wrap = document.createElement("section");
      wrap.className = "bilingual-deep-wrap";
      wrap.setAttribute("data-bilingual-route", routeKey);
      wrap.innerHTML = `
        <div class="bilingual-deep-head">
          <div>
            <strong>🎯 Official KEATS English Past/Sample Exam Walkthroughs · 官方英文真题/样卷全文与满分参考答案</strong>
            <small>建议先独立限时完成下方模拟卷，再展开核对 KEATS 官方英文题干、英文作答句式与分步给分点</small>
          </div>
          <a href="${cfg.noteHref}">${cfg.noteBtn}</a>
        </div>
        <details class="bilingual-decoder-details" ${mode === "papers" ? "open" : ""}>
          <summary>${cfg.examSummary}</summary>
          <div class="bilingual-lecture-sheet">
            ${matched.map((m) => m.html).join('<hr style="border:0;border-top:2px dashed #cbd5e1;margin:1.5rem 0">')}
          </div>
        </details>
      `;
      return wrap;
    }

    return null;
  }

  window.KCLEnhanceMountedGroup = function (group, view) {
    if (!view || !view.root) return;
    const root = view.root;
    ensureShadowKatexCss(root);

    if (!root.querySelector("style[data-v2-polish]")) {
      const st = document.createElement("style");
      st.setAttribute("data-v2-polish", "1");
      st.textContent = SHADOW_POLISH_CSS + "\n" + (window.KCLDeepLectureCSS || "");
      root.appendChild(st);
    }

    // Delegated Copy-Code handler for all Shadow DOM code blocks
    if (!root.__kclCopyBound) {
      root.__kclCopyBound = true;
      root.addEventListener("click", (e) => {
        const copyBtn = e.target.closest?.("[data-copy-code]");
        if (!copyBtn) return;
        const code = copyBtn.getAttribute("data-copy-code");
        navigator.clipboard?.writeText(code).then(() => {
          const old = copyBtn.textContent;
          copyBtn.textContent = "已复制 ✓";
          setTimeout(() => { copyBtn.textContent = old; }, 1400);
        });
      });
    }

    syncHostTheme(view.host);

    let isDecorating = false;
    let obs = null;
    const mainTarget = root.getElementById("main") || root;
    const startObserving = () => {
      if (obs) obs.observe(mainTarget, { childList: true, subtree: true });
    };

    const decorateContent = () => {
      if (isDecorating) return;
      const mainEl = root.getElementById("main");
      if (!mainEl) return;
      isDecorating = true;
      if (obs) obs.disconnect();
      try {
        // 1. Inject quick First-Class Notes banner into math / physics / programming
        if (BANNERS[group] && !mainEl.querySelector(".keats-v2-banner")) {
          const b = BANNERS[group];
          const div = document.createElement("div");
          div.className = "keats-v2-banner";
          div.innerHTML = `<span>${b.text}</span><a href="${b.href}">${b.btn}</a>`;
          mainEl.prepend(div);
        }

        // 2. Inject textbook-depth bilingual lecture & English exam decoder into chapters / labs / mock exams
        if (CHAPTER_SECTION_MAP[group]) {
          const cleanParts = (view.path || "#home").replace(/^#/, "").split("/");
          const currentRouteKey = `${cleanParts[0]}/${cleanParts[1] || ""}`;
          const existing = mainEl.querySelector(".bilingual-deep-wrap");
          if (!existing || existing.getAttribute("data-bilingual-route") !== currentRouteKey) {
            if (existing) existing.remove();
            const deepEl = buildChapterDeepLectureEl(group, view.path);
            if (deepEl) {
              const lessonAnchor = mainEl.querySelector(".study-lesson");
              if (lessonAnchor && lessonAnchor.parentElement) {
                lessonAnchor.parentElement.insertBefore(deepEl, lessonAnchor);
              } else {
                const bannerEl = mainEl.querySelector(".keats-v2-banner");
                if (bannerEl && bannerEl.nextSibling) {
                  bannerEl.parentElement.insertBefore(deepEl, bannerEl.nextSibling);
                } else {
                  mainEl.prepend(deepEl);
                }
              }
            }
          }
        }

        // 3. Inject 1-click KCL Year 1 8-module preset button into GPA calculator
        const addBtn = root.getElementById("add-module");
        if (addBtn && !root.getElementById("preset-kcl-y1")) {
          const presetBtn = document.createElement("button");
          presetBtn.type = "button";
          presetBtn.id = "preset-kcl-y1";
          presetBtn.className = "preset-kcl-btn";
          presetBtn.textContent = "✨ 一键填入 KCL 生医大一全部 8 门必修课 (120 Credits · 目标 70 一等学位)";
          presetBtn.addEventListener("click", () => {
            try {
              const raw = JSON.parse(window.localStorage.getItem("kcl-bme-year-targets-v1")) || {};
              raw["1"] = { target: "70", total: "120", modules: KCL_YEAR1_MODULES };
              window.localStorage.setItem("kcl-bme-year-targets-v1", JSON.stringify(raw));
              window.location.hash = "#training/grades/2";
              setTimeout(() => { window.location.hash = "#training/grades/1"; }, 20);
            } catch {}
          });
          addBtn.parentElement.insertBefore(presetBtn, addBtn);
        }

        window.KCLTypesetElement(mainEl);
      } finally {
        isDecorating = false;
        startObserving();
      }
    };

    obs = new MutationObserver(() => decorateContent());
    window.addEventListener("hashchange", () => setTimeout(decorateContent, 0));
    decorateContent();
  };

  // 3. Theme management (Light / Dark)
  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }
  function syncHostTheme(host) {
    if (!host) return;
    if (isDark()) host.setAttribute("data-dark", "1");
    else host.removeAttribute("data-dark");
  }
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("kcl-bme-theme", theme); } catch {}
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.textContent = theme === "dark" ? "☀️ 浅色" : "🌙 深色";
    for (const host of document.querySelectorAll(".module")) syncHostTheme(host);
  }

  // 4. Live KEATS Assessment Countdowns
  const DEADLINES = [
    { title: "4CCYB010 生物 CW3 在线测验 (10%)", detail: "Weeks 7–9 · 30题/30分钟", iso: "2026-12-10T20:00:00Z", urgent: true },
    { title: "4CCYB040 MATLAB CW3 编程大作业 (40%)", detail: "模块化代码与报告提交", iso: "2026-12-17T16:00:00Z", urgent: true },
    { title: "4CCYB010 解剖生理期末统考 (70%)", detail: "Period 1 · 2 小时 MCQ", iso: "2027-01-18T09:30:00Z", urgent: false },
    { title: "4CCYB061 / 4CCYB050 数学与物理期末笔试", detail: "Period 1 · 各 2 小时监考", iso: "2027-01-19T09:30:00Z", urgent: false },
    { title: "4CCYB040 MATLAB CW4 线下开卷机考 (60%)", detail: "2 小时开卷实操 · 可查本笔记", iso: "2027-01-27T13:00:00Z", urgent: false }
  ];

  function renderCountdowns() {
    const list = document.getElementById("live-countdown-list");
    if (!list) return;
    const now = Date.now();
    list.innerHTML = DEADLINES.map((d) => {
      const diff = new Date(d.iso).getTime() - now;
      let badge = "已结束";
      if (diff > 0) {
        const days = Math.floor(diff / 86400000);
        const hrs = Math.floor((diff % 86400000) / 3600000);
        badge = days > 0 ? `剩余 ${days} 天 ${hrs} 小时` : `仅剩 ${hrs} 小时！`;
      }
      return `<li class="countdown-item">
        <div><strong>${d.title}</strong><small>${d.detail}</small></div>
        <span class="countdown-tag ${d.urgent && diff > 0 ? "urgent" : ""}">${badge}</span>
      </li>`;
    }).join("");
  }

  // 5. Global Ctrl+K Search Index across Notes + Math + Physics + Programming + Anatomy
  let searchCorpus = null;
  function buildCorpus() {
    if (searchCorpus) return searchCorpus;
    const items = [];

    // From all 5 First-Class Notes
    for (const note of window.KCL_BME_NOTES || []) {
      const chunks = note.markdown.split(/\r?\n(?=##\s+)/);
      chunks.forEach((chunk) => {
        const firstLine = chunk.split(/\r?\n/)[0].replace(/^#+\s*/, "").trim();
        const cleanBody = chunk.replace(/[#*`|>$]/g, " ").replace(/\s+/g, " ").trim();
        items.push({
          badge: note.code + " 一等笔记",
          title: firstLine || note.title,
          snippet: cleanBody.slice(0, 180),
          haystack: (note.code + " " + note.title + " " + firstLine + " " + cleanBody).toLowerCase(),
          href: "#notes/" + note.id
        });
      });
    }

    // From applications data if present
    const apps = window.KCLApplicationsRef;
    if (apps) {
      for (const ch of apps.math?.data?.chapters || []) {
        (ch.points || []).forEach((pt, idx) => {
          const dp = window.KCL_DEEP_POINTS?.math?.[`${ch.id}:${idx}`] || "";
          items.push({
            badge: "4CCYB061 数学知识点",
            title: ch.title + " · " + pt.title + (pt.english ? " (" + pt.english + ")" : ""),
            snippet: (pt.body || "") + " " + (pt.formula || ""),
            haystack: (ch.title + " " + pt.title + " " + (pt.english || "") + " " + (pt.body || "") + " " + (pt.formula || "") + " " + dp).toLowerCase(),
            href: `#math/chapter/${ch.id}/${ch.id}-point-${idx + 1}`
          });
        });
      }
      for (const ch of apps.physics?.data?.chapters || []) {
        (ch.points || []).forEach((pt, idx) => {
          const dp = window.KCL_DEEP_POINTS?.physics?.[`${ch.id}:${idx}`];
          items.push({
            badge: "4CCYB050 物理知识点",
            title: ch.label + " · " + pt.title + (dp?.english ? " (" + dp.english + ")" : ""),
            snippet: (pt.body || "") + " " + (pt.formula || ""),
            haystack: (ch.title + " " + ch.english + " " + pt.title + " " + (dp?.english || "") + " " + (dp?.md || "") + " " + (pt.formula || "")).toLowerCase(),
            href: "#physics/lab/" + ch.id
          });
        });
      }
      for (const ch of apps.programming?.data?.chapters || []) {
        (ch.points || []).forEach((pt, idx) => {
          const dp = window.KCL_DEEP_POINTS?.programming?.[`${ch.id}:${idx}`];
          items.push({
            badge: "4CCYB040 MATLAB 知识点",
            title: "第 " + ch.number + " 章 · " + pt.title + (dp?.english ? " (" + dp.english + ")" : ""),
            snippet: pt.body || ch.goal,
            haystack: (ch.title + " " + ch.english + " " + pt.title + " " + (dp?.english || "") + " " + (dp?.md || "")).toLowerCase(),
            href: "#programming/chapter/" + ch.id
          });
        });
      }
    }
    searchCorpus = items;
    return items;
  }

  function runGlobalSearch(q) {
    const box = document.getElementById("gsearch-results");
    if (!box) return;
    const corpus = buildCorpus();
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = terms.length
      ? corpus.filter((it) => terms.every((t) => it.haystack.includes(t))).slice(0, 28)
      : corpus.slice(0, 14);

    if (!matches.length) {
      box.innerHTML = `<div style="padding:1.2rem;text-align:center;color:var(--ink-muted)">未找到匹配“${q.replace(/[<>&]/g, "")}”的条目，试试英文术语（如 Windkessel, GHK, meshgrid, Bohr, Poiseuille）。</div>`;
      return;
    }
    box.innerHTML = matches.map((m) => `
      <a class="gsearch-item" href="${m.href}" data-close-gsearch="1">
        <div class="gsearch-item-top">
          <strong>${m.title.replace(/</g, "&lt;")}</strong>
          <span class="gsearch-badge">${m.badge}</span>
        </div>
        <p class="gsearch-snippet">${m.snippet.replace(/</g, "&lt;")}</p>
      </a>
    `).join("");
  }

  // 6. LocalStorage Backup Export & Import
  function exportBackup() {
    const dump = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (/^kcl|study/i.test(k)) dump[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), data: dump }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "kcl-bme-revision-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const entries = parsed.data || parsed;
        for (const [k, v] of Object.entries(entries)) {
          if (typeof v === "string") localStorage.setItem(k, v);
        }
        alert("学习进度与错题记录已成功导入！页面将刷新以应用最新进度。");
        location.reload();
      } catch {
        alert("JSON 备份文件格式无效，请检查后重试。");
      }
    };
    reader.readAsText(file);
  }

  // Boot UI bindings on DOMContentLoaded
  function initHubV2() {
    const savedTheme = (() => { try { return localStorage.getItem("kcl-bme-theme"); } catch { return null; } })();
    applyTheme(savedTheme === "dark" ? "dark" : "light");

    renderCountdowns();
    setInterval(renderCountdowns, 60000);

    document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
      applyTheme(isDark() ? "light" : "dark");
    });

    const dlg = document.getElementById("global-search-dialog");
    const input = document.getElementById("gsearch-input");
    const openSearch = () => {
      if (!dlg) return;
      if (!dlg.open) dlg.showModal();
      runGlobalSearch(input.value);
      input.focus();
      input.select();
    };

    document.getElementById("global-search-btn")?.addEventListener("click", openSearch);
    document.getElementById("gsearch-close")?.addEventListener("click", () => dlg?.close());
    input?.addEventListener("input", () => runGlobalSearch(input.value));
    dlg?.addEventListener("click", (e) => {
      if (e.target === dlg || e.target.closest("[data-close-gsearch]")) dlg.close();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    });

    document.getElementById("export-progress-btn")?.addEventListener("click", exportBackup);
    const fileIn = document.getElementById("import-progress-input");
    document.getElementById("import-progress-btn")?.addEventListener("click", () => fileIn?.click());
    fileIn?.addEventListener("change", () => {
      if (fileIn.files?.[0]) importBackup(fileIn.files[0]);
    });

    window.addEventListener("load", () => {
      window.KCLTypesetElement(document.body);
      for (const host of document.querySelectorAll(".module")) {
        if (host.shadowRoot) window.KCLTypesetElement(host.shadowRoot);
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initHubV2);
  else initHubV2();
})();
