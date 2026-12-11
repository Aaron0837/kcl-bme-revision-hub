(() => {
  const {
    $,
    esc,
    icon,
    names,
    catalog,
    moduleUrl,
    link,
    button,
    badge,
    ring,
    levels,
  } = Hub;
  const outlet = $("workspace"),
    key = "kcl-hub-mastery-v2";
  const pending = new Map();
  const modules = catalog.map((m) => ({
    ...m,
    base: moduleUrl(m.id),
    code: m.code.split(" ")[0],
  }));
  const chapterUrl = (m, c) => m.base + "/chapter/" + c.n;
  const pointUrl = (m, p) => m.base + "/kp/" + p.slug;
  const points = (m) => (m.chapters || []).flatMap((c) => c.points);
  const all = () => modules.flatMap(points);
  const md = (text) => window.KCLRenderMarkdownFragment(text || "");
  let route,
    serial = 0,
    cache;
  let snapshot = {};
  const records = () => Hub.read(key, {});
  const level = (p) => snapshot[p.id]?.level || 0;
  const due = (p) => snapshot[p.id]?.due <= Date.now();
  const heading = (title, sub = "") =>
    '<header class="pagehead"><h1>' +
    esc(title) +
    "</h1>" +
    (sub ? "<p>" + esc(sub) + "</p>" : "") +
    "</header>";
  const subhead = (title, action = "") =>
    '<header class="sectionhead"><h2>' + title + "</h2>" + action + "</header>";
  function loadModule(m) {
    if (!m || window.KCL_NOTE_DETAILS?.[m.id]) return Promise.resolve();
    if (!pending.has(m.id)) {
      const promise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "assets/notes/" + m.id + ".js";
        script.onload = () =>
          window.KCL_NOTE_DETAILS?.[m.id]
            ? resolve()
            : reject(Error("课程文件内容无效"));
        script.onerror = () =>
          reject(
            Error("课程文件加载失败。请确认 assets/notes 目录完整后重试。"),
          );
        document.head.append(script);
      }).catch((e) => {
        pending.delete(m.id);
        throw e;
      });
      pending.set(m.id, promise);
    }
    return pending.get(m.id);
  }
  let reloadLegacy = false;
  function index() {
    if (cache) return cache;
    const rows = Hub.tools.map(([, label, href]) => ({
      group: "工具",
      label,
      href,
    }));
    for (const m of modules) {
      rows.push({
        group: "模块",
        label: names[m.id],
        code: m.code,
        text: m.english + " " + m.code,
        href: m.base,
      });
      for (const c of m.chapters || []) {
        rows.push({
          group: "章节",
          label: c.title,
          code: m.code,
          text: m.code,
          href: chapterUrl(m, c),
        });
        for (const p of c.points)
          rows.push({
            group: "知识点",
            label: p.title,
            code: m.code,
            text: [m.code, p.summary, p.terms].join(" "),
            href: pointUrl(m, p),
          });
      }
    }
    for (const id of ["math", "physics", "programming"]) {
      const m = modules.find((m) => m.id === id);
      for (const ch of window.KCLApplicationsRef[id].data.chapters)
        ch.points.forEach((p, i) => {
          const extra = window.KCL_DEEP_POINTS?.[id]?.[ch.id + ":" + i];
          const path =
            id === "physics"
              ? "lab/" + ch.id
              : "chapter/" +
                ch.id +
                (id === "math" ? "/" + ch.id + "-point-" + (i + 1) : "");
          rows.push({
            group: "知识点",
            code: m.code,
            label: ch.title + " · " + p.title,
            text: [p.body, p.english, p.formula, extra?.md || extra].join(" "),
            href: "#/practice/" + id + "/" + path,
          });
        });
    }
    return (cache = rows);
  }
  Hub.searchIndex = index;
  function metrics(m) {
    const list = points(m);
    return {
      done: list.filter((p) => level(p) === 3).length,
      total: list.length,
    };
  }
  const mark = {
    anatomy: "An",
    programming: "[ ]",
    math: "∑",
    physics: "λ",
    stats: "σ",
  };
  const DEADLINES = [
    {
      title: "4CCYB010 生物 CW3 在线测验 (10%)",
      detail: "Weeks 7–9 · 30题/30分钟",
      iso: "2026-12-10T20:00:00Z",
      urgent: true,
    },
    {
      title: "4CCYB040 MATLAB CW3 编程大作业 (40%)",
      detail: "模块化代码与报告提交",
      iso: "2026-12-17T16:00:00Z",
      urgent: true,
    },
    {
      title: "4CCYB010 解剖生理期末统考 (70%)",
      detail: "Period 1 · 2 小时 MCQ",
      iso: "2027-01-18T09:30:00Z",
      urgent: false,
    },
    {
      title: "4CCYB061 / 4CCYB050 数学与物理期末笔试",
      detail: "Period 1 · 各 2 小时监考",
      iso: "2027-01-19T09:30:00Z",
      urgent: false,
    },
    {
      title: "4CCYB040 MATLAB CW4 线下开卷机考 (60%)",
      detail: "2 小时开卷实操 · 可查本笔记",
      iso: "2027-01-27T13:00:00Z",
      urgent: false,
    },
  ];

  function calendar() {
    return (
      subhead("考核日程", "<span>源笔记 · 2026–27</span>") +
      '<div class="list">' +
      DEADLINES.map((d) => {
        const now = Date.now(),
          diff = Date.parse(d.iso) - now,
          days = Math.ceil(diff / 86400000);
        return (
          '<div class="result-row"><span><small>' +
          d.iso.slice(0, 10) +
          " UTC</small><strong>" +
          esc(d.title) +
          "</strong></span><small>" +
          (diff < 0 ? "已结束" : "剩余 " + days + " 天") +
          "</small></div>"
        );
      }).join("") +
      "</div>"
    );
  }
  function home() {
    const list = all(),
      known = list.filter((p) => level(p) === 3).length,
      queue = list.filter(due);
    const recent = Hub.read("kcl-hub-recent", [])
      .map((h) => index().find((i) => i.href === h && i.group === "知识点"))
      .find(Boolean);
    const featured =
      recent ||
      index().find(
        (i) => i.group === "知识点" && i.href.endsWith("/nernst-equation"),
      );
    const cards = modules
      .map((m) => {
        const { done, total } = metrics(m);
        return (
          '<a class="course" href="' +
          m.base +
          '"><div class="course-meta"><span class="course-mark">' +
          mark[m.id] +
          "</span><span>" +
          m.code +
          "</span>" +
          icon("arrow", 17) +
          "</div><h3>" +
          names[m.id] +
          '</h3><p lang="en">' +
          esc(m.english) +
          '</p><div class="course-bottom"><span>' +
          m.chapters.length +
          " 章 · " +
          total +
          " 个知识点</span><small>" +
          done +
          "/" +
          total +
          ' 已掌握</small></div><progress value="' +
          done +
          '" max="' +
          (total || 1) +
          '" aria-label="脱稿掌握"></progress></a>'
        );
      })
      .join("");
    return (
      heading("学习总览", "KCL 生物医学工程 · 2026–27 学年") +
      '<div class="dashboard"><section class="feature"><div class="feature-copy"><small>' +
      icon("book", 16) +
      (recent ? "最近学习" : "本周重点") +
      "</small><h2>" +
      esc(recent ? recent.label : "神经电生理") +
      "</h2><p>" +
      esc(
        recent
          ? recent.code
          : "从离子浓度梯度推导平衡电位，练习判断膜电位的方向与大小。",
      ) +
      "</p>" +
      link(
        (recent ? "继续学习" : "进入知识点") + icon("arrow", 16),
        featured?.href || modules[0].base,
        true,
      ) +
      '</div><div class="figure" ' +
      (recent && !recent.href.endsWith("/nernst-equation") ? "hidden" : "") +
      ' aria-label="动作电位示意图"><svg viewBox="0 0 260 120" role="img" aria-label="神经元动作电位随时间先上升后复极"><path class="gridline" d="M0 25h260M0 60h260M0 95h260 M40 0v120M90 0v120M140 0v120M190 0v120M240 0v120"/><path class="trace" d="M0 89H46Q61 89 69 77T88 50Q96 20 100 11T107 23Q119 79 138 97T170 100Q181 89 203 89H260"/></svg><small lang="en">Action potential · 示意图</small></div></section><section class="queue"><small>' +
      icon("calendar", 17) +
      " 今日复习</small><strong>" +
      queue.length +
      " <span>题到期</span></strong><p>" +
      known +
      " / " +
      list.length +
      " 个知识点已脱稿掌握</p>" +
      link("查看复习队列" + icon("arrow", 15), "#/progress?tab=queue") +
      "</section></div>" +
      subhead("课程模块", "<span>" + modules.length + " 门课程</span>") +
      '<div class="course-grid">' +
      cards +
      "</div>" +
      subhead("复习工具") +
      '<div class="tool-grid">' +
      Hub.tools
        .slice(3)
        .map(
          ([i, t, h]) =>
            '<a href="' +
            h +
            '">' +
            icon(i) +
            esc(t) +
            icon("arrow", 16) +
            "</a>",
        )
        .join("") +
      "</div>"
    );
  }
  function select(name, label, options) {
    return (
      "<label>" +
      label +
      '<select name="' +
      name +
      '">' +
      options
        .map(
          ([v, t]) =>
            '<option value="' +
            esc(v) +
            '" ' +
            ((route.params.get(name) || "") === String(v) ? "selected" : "") +
            ">" +
            esc(t) +
            "</option>",
        )
        .join("") +
      "</select></label>"
    );
  }
  const any = (label, opts) => [["", label], ...opts];
  const typeNames = { concept: "概念", formula: "公式", code: "代码" };
  function filters(m, chapter = false) {
    return (
      '<form class="filters"><label>页内搜索<input name="q" type="search" placeholder="输入关键词" value="' +
      esc(route.params.get("q")) +
      '"></label>' +
      (chapter
        ? ""
        : select(
            "week",
            "周次 / 章节",
            any(
              "全部章节",
              m.chapters.map((c) => [c.n, c.short]),
            ),
          )) +
      select("type", "类型", any("全部类型", Object.entries(typeNames))) +
      select(
        "level",
        "掌握度",
        any(
          "全部掌握度",
          levels.map((t, i) => [i, t]),
        ),
      ) +
      select("sort", "排序", [
        ["", "课程顺序"],
        ["mastery", "掌握度"],
        ["alpha", "标题字母"],
      ]) +
      "</form>"
    );
  }
  function filtered(list) {
    const get = (k) => route.params.get(k) || "";
    const result = list.filter(
      (p) =>
        (!get("week") || String(p.chapter) === get("week")) &&
        (!get("level") || String(level(p)) === get("level")) &&
        (!get("type") || p.type === get("type")) &&
        Hub.matches(
          { label: p.title, text: p.summary + " " + p.terms },
          get("q"),
        ),
    );
    if (get("sort") === "alpha")
      result.sort((a, b) => a.title.localeCompare(b.title));
    if (get("sort") === "mastery") result.sort((a, b) => level(a) - level(b));
    return result;
  }
  function modulePage(m) {
    const { done, total } = metrics(m),
      matches = filtered(points(m)),
      ordered = new Set(matches.map((p) => p.chapter));
    if (
      !route.params.get("q") &&
      !route.params.get("level") &&
      !route.params.get("type") &&
      !route.params.get("week") &&
      !route.params.get("sort")
    )
      m.chapters.forEach((c) => ordered.add(c.n));
    const chapters = m.chapters.filter((c) => ordered.has(c.n));
    const average = (c) =>
      c.points.reduce((sum, p) => sum + level(p), 0) / (c.points.length || 1);
    if (route.params.get("sort") === "alpha")
      chapters.sort((a, b) => a.title.localeCompare(b.title));
    if (route.params.get("sort") === "mastery")
      chapters.sort((a, b) => average(a) - average(b));
    const carry = new URLSearchParams(route.params);
    carry.delete("week");
    const rows = chapters
      .map((c) => {
        const n = c.n;
        return (
          '<a class="result-row" href="' +
          chapterUrl(m, c) +
          (carry.size ? "?" + esc(carry) : "") +
          '"><span><small>' +
          esc(c.short) +
          "</small><strong>" +
          esc(c.title) +
          "</strong></span><small>" +
          matches.filter((p) => p.chapter === n).length +
          " 个知识点</small>" +
          icon("arrow") +
          "</a>"
        );
      })
      .join("");
    return (
      heading(names[m.id], m.code + " · " + m.english) +
      '<section class="module-intro">' +
      ring(done, total) +
      "<div><b>脱稿掌握 " +
      done +
      " / " +
      total +
      "</b><p>" +
      esc(m.examRule) +
      '</p></div></section><div class="actions">' +
      link("原版完整笔记", "#/practice/notes/" + m.id) +
      (m.id === "stats"
        ? ""
        : link("互动课堂与练习", "#/practice/" + m.id + "/home")) +
      "</div>" +
      subhead("章节目录") +
      filters(m) +
      '<div class="list">' +
      (rows || Hub.empty("调整周次或掌握度后再试。", m.base)) +
      "</div>"
    );
  }
  const items = (arr) =>
    "<ul>" + arr.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>";
  const math = (latex) =>
    '<div class="math-display" data-latex-display="' + esc(latex) + '"></div>';
  function sections(p, print = false) {
    const block = (title, body) =>
      body
        ? '<section class="lesson-section"><h3>' +
          title +
          "</h3>" +
          body +
          "</section>"
        : "";
    const deriv = p.derivation
      .map(
        (d) => "<li>" + esc(d.text) + (d.latex ? math(d.latex) : "") + "</li>",
      )
      .join("");
    const formulas = p.formulas
      .map(
        (f) =>
          math(f.latex) +
          (f.symbols.length
            ? "<table><thead><tr><th>符号</th><th>定义</th><th>单位</th></tr></thead><tbody>" +
              f.symbols
                .map(
                  (s) =>
                    "<tr><td>" +
                    esc(s.s) +
                    "</td><td>" +
                    esc(s.m) +
                    "</td><td>" +
                    esc(s.u) +
                    "</td></tr>",
                )
                .join("") +
              "</tbody></table>"
            : "") +
          "<p>" +
          esc(f.conditions || "") +
          "</p>",
      )
      .join("");
    const worked = p.worked
      .map(
        (w) =>
          '<article class="example"><h4>' +
          { worked: "完整例题", faded: "补全步骤", solo: "独立练习" }[w.level] +
          "</h4>" +
          md(w.prompt) +
          (w.code
            ? md("\n```" + (w.lang || "text") + "\n" + w.code + "\n```")
            : "") +
          (w.steps ? items(w.steps) : "") +
          (w.givenSteps ? items(w.givenSteps) : "") +
          (w.hint ? "<p>提示 · " + esc(w.hint) + "</p>" : "") +
          (w.answer
            ? print
              ? "<p>答案 · " + esc(w.answer) + "</p>"
              : "<details><summary>核对答案</summary>" +
                esc(w.answer) +
                "</details>"
            : "") +
          "</article>",
      )
      .join("");
    const main =
      block("核心讲解", md(p.theory)) +
      block(
        "分步推导",
        deriv
          ? print
            ? "<ol>" + deriv + "</ol>"
            : '<div class="derivation">' +
              p.derivation
                .map(
                  (d, i) =>
                    "<details " +
                    (i === 0 ? "open" : "") +
                    "><summary>第 " +
                    esc(d.step) +
                    " 步</summary><p>" +
                    esc(d.text) +
                    "</p>" +
                    (d.latex ? math(d.latex) : "") +
                    "</details>",
                )
                .join("") +
              "</div>"
          : "",
      ) +
      block("公式与符号", formulas) +
      block("例题", worked);
    const illustrations = window.KCLFigures?.html(p.id) || "";
    if (print) return illustrations + main;
    return (illustrations +
      block("学习目标", p.objectives.length && items(p.objectives)) +
      block("先修知识", p.prerequisites.length && items(p.prerequisites)) +
      main +
      block(
        "易错点",
        p.pitfalls
          .map(
            (x) =>
              "<dl><dt>陷阱</dt><dd>" +
              esc(x.trap) +
              "</dd><dt>原因</dt><dd>" +
              esc(x.why) +
              "</dd><dt>纠正</dt><dd>" +
              esc(x.fix) +
              "</dd></dl>",
          )
          .join(""),
      ) +
      block(
        "真题映射",
        p.examMap.length &&
          items(
            p.examMap.map((x) =>
              [
                x.paper,
                x.questionId,
                x.year,
                x.source === "official" ? "课程原题（见源笔记）" : "",
                x.note,
              ]
                .filter(Boolean)
                .join(" · "),
            ),
          ),
      ) +
      block(
        "自测",
        p.selfCheck
          .map(
            (x) =>
              "<details><summary>" +
              esc(x.q) +
              "</summary><p>" +
              esc(x.answer) +
              "</p></details>",
          )
          .join(""),
      ) +
      block(
        "相关知识点",
        p.related
          .map((id) => {
            const m = modules.find((m) => points(m).some((p) => p.id === id)),
              rel = m && points(m).find((p) => p.id === id);
            return rel ? link(esc(rel.title), pointUrl(m, rel)) : "";
          })
          .join(""),
      ) +
      '<p class="source">' +
      (p.source === "official" ? "官方题源" : "笔记整理") +
      " · " +
      (p.lastVerified
        ? "内容复核 " + esc(p.lastVerified)
        : "源笔记迁移，待逐项复核") +
      (p.needsAuthored.length
        ? " · " + p.needsAuthored.length + " 项待补写"
        : "") +
      "</p>"
    );
  }
  function controls(m, p) {
    const { done, total } = metrics(m);
    return (
      '<div class="actions">' +
      ring(done, total) +
      '<label>掌握度 <select class="control" data-mastery="' +
      p.id +
      '">' +
      levels
        .map(
          (s, i) =>
            '<option value="' +
            i +
            '" ' +
            (level(p) === i ? "selected" : "") +
            ">" +
            s +
            "</option>",
        )
        .join("") +
      "</select></label>" +
      link("知识点详情", pointUrl(m, p)) +
      '<button class="btn" data-copy-url="' +
      pointUrl(m, p) +
      '">复制链接</button></div>'
    );
  }
  const detail = (m, p) => window.KCL_NOTE_DETAILS[m.id].units[p.slug];
  function chapter(m, c) {
    const list = filtered(c.points),
      open = new Set((route.params.get("kp") || "").split(","));
    const rows = list
      .map((p) => {
        const expanded = open.has(p.slug);
        return (
          '<article class="kp"><button class="kp-head" data-kp="' +
          p.slug +
          '" aria-expanded="' +
          expanded +
          '" aria-controls="body-' +
          p.slug +
          '"><span><small>' +
          esc(c.short) +
          " · " +
          typeNames[p.type] +
          "</small><strong>" +
          esc(p.title) +
          '</strong><span class="summary">' +
          esc(p.summary) +
          "</span></span>" +
          badge(level(p)) +
          icon("down", 16) +
          '</button><div class="kp-body" id="body-' +
          p.slug +
          '" ' +
          (expanded ? "" : "hidden") +
          ">" +
          (expanded
            ? controls(m, p) +
              '<div class="prose">' +
              sections(detail(m, p)) +
              "</div>"
            : "") +
          "</div></article>"
        );
      })
      .join("");
    return (
      heading(c.title, m.code + " · " + c.short) +
      '<div class="actions">' +
      link("章节打印版", "#/print/" + m.code + "/" + c.n) +
      button("全部展开", "expand") +
      button("全部收起", "collapse") +
      "</div>" +
      filters(m, true) +
      '<div class="reader"><nav aria-label="本章目录"><b>本章目录</b>' +
      list
        .map(
          (p) =>
            '<button data-jump="' + p.slug + '">' + esc(p.title) + "</button>",
        )
        .join("") +
      '</nav><div class="kp-list">' +
      (md(window.KCL_NOTE_DETAILS[m.id].intros[c.n])
        ? '<div class="prose intro">' +
          md(window.KCL_NOTE_DETAILS[m.id].intros[c.n]) +
          "</div>"
        : "") +
      (rows || Hub.empty("试试其他关键词或掌握度。", chapterUrl(m, c))) +
      "</div></div>"
    );
  }
  function search() {
    const q = route.params.get("q") || "",
      code = route.params.get("module"),
      type = route.params.get("type");
    const rows = index().filter(
      (i) =>
        (!code || i.code === code) &&
        (!type || i.group === type) &&
        Hub.matches(i, q),
    );
    return (
      heading("全站搜索") +
      '<form class="filters"><label>关键词<input name="q" type="search" value="' +
      esc(q) +
      '" placeholder="搜索知识点、章节或工具"></label>' +
      select(
        "module",
        "课程",
        any(
          "全部课程",
          modules.map((m) => [m.code, names[m.id]]),
        ),
      ) +
      select(
        "type",
        "条目类型",
        any(
          "全部类型",
          ["知识点", "章节", "模块", "工具"].map((t) => [t, t]),
        ),
      ) +
      "</form>" +
      subhead(
        "搜索结果",
        '<span aria-live="polite">' + rows.length + " 条</span>",
      ) +
      '<div class="list">' +
      (rows
        .map(
          (i) =>
            '<a class="result-row" href="' +
            esc(i.href) +
            '"><span><small>' +
            esc([i.code, i.group].filter(Boolean).join(" · ")) +
            "</small><strong>" +
            esc(i.label) +
            "</strong></span>" +
            icon("arrow", 16) +
            "</a>",
        )
        .join("") || Hub.empty("推荐搜索 Nernst、MATLAB 或 Vectors。")) +
      "</div>"
    );
  }
  function classroomProgress() {
    const series = [
      [
        "数学知识点",
        "kcl4ccyb061-revision-20261127",
        "mastered",
        "math",
        "home",
      ],
      ["物理讲次", "kcl-4ccyb050-v1", "done", "physics", "home"],
      ["MATLAB 章节", "kcl-4ccyb040-v1", "done", "programming", "home"],
      ["解剖生理周次", "kcl-4ccyb010-v1", "done", "anatomy", "home"],
      ["每日计划复习块", "kcl-bme-dec17-first-pass-v1", "done", "plan", "plan"],
    ];
    return (
      subhead("互动课堂记录") +
      '<div class="list">' +
      series
        .map(([label, key, field, group, part]) => {
          const count = Object.values(Hub.read(key, {})[field] || {}).filter(
            (v) => v === true,
          ).length;
          return (
            '<a class="result-row" href="#/practice/' +
            group +
            "/" +
            part +
            '"><strong>' +
            label +
            "</strong><span>已完成 " +
            count +
            "</span>" +
            icon("arrow", 16) +
            "</a>"
          );
        })
        .join("") +
      "</div>"
    );
  }
  function progress() {
    const queue = route.params.get("tab") === "queue",
      dueList = all()
        .filter(due)
        .sort((a, b) => snapshot[a.id].due - snapshot[b.id].due);
    const matrix =
      '<div class="table-scroll"><table class="matrix"><caption>各课程知识点掌握度</caption><thead><tr><th>课程</th>' +
      levels.map((l) => "<th>" + l + "</th>").join("") +
      "</tr></thead><tbody>" +
      modules
        .map(
          (m) =>
            "<tr><th>" +
            link(names[m.id], m.base) +
            "</th>" +
            levels
              .map(
                (_, i) =>
                  "<td>" +
                  points(m).filter((p) => level(p) === i).length +
                  "</td>",
              )
              .join("") +
            "</tr>",
        )
        .join("") +
      "</tbody></table></div>";
    return (
      heading(
        "我的进度",
        "按最近一次标记安排复习。四档掌握度分别间隔 1、3、7、14 天。",
      ) +
      '<div class="actions">' +
      button("导出 JSON", "export") +
      button("导入 JSON", "import") +
      '<input id="backup-file" type="file" accept=".json,application/json" hidden></div><div class="tabs" role="tablist" aria-label="进度视图">' +
      [
        [false, "掌握度矩阵"],
        [true, "到期队列 · " + dueList.length],
      ]
        .map(
          ([q, t]) =>
            '<a role="tab" aria-controls="progress-panel" aria-selected="' +
            (q === queue) +
            '" tabindex="' +
            (q === queue ? 0 : -1) +
            '" href="#/progress' +
            (q ? "?tab=queue" : "") +
            '">' +
            t +
            "</a>",
        )
        .join("") +
      '</div><div role="tabpanel" id="progress-panel" aria-label="' +
      (queue ? "到期队列" : "掌握度矩阵") +
      '">' +
      (queue
        ? dueList
            .map((p) => {
              const m = modules.find((m) => m.code === p.module);
              return (
                '<a class="result-row" href="' +
                pointUrl(m, p) +
                '">' +
                esc(p.title) +
                badge(level(p)) +
                "</a>"
              );
            })
            .join("") ||
          '<div class="state"><h3>今天已清空</h3><p>下次到期后，知识点会出现在这里。</p>' +
            link("浏览课程", "#/home") +
            "</div>"
        : matrix + classroomProgress()) +
      "</div>"
    );
  }
  function setQuery(name, value, replace = false) {
    const u = new URLSearchParams(route.params);
    if (value) u.set(name, value);
    else u.delete(name);
    const href = "#/" + route.path + (u.size ? "?" + u : "");
    if (href === location.hash) return;
    const editing = replace && history.state?.editing === route.path;
    history[editing ? "replaceState" : "pushState"](
      replace ? { editing: route.path } : null,
      "",
      href,
    );
    render(true);
  }
  function refresh() {
    render(true);
  }
  function changedRecord(id, newLevel) {
    const state = records(),
      previous = state[id],
      date = new Date();
    date.setDate(date.getDate() + [1, 3, 7, 14][newLevel]);
    state[id] = { level: newLevel, due: date.getTime() };
    try {
      localStorage.setItem(key, JSON.stringify(state));
      refresh();
      Hub.toast("已标为「" + levels[newLevel] + "」", () => {
        const latest = records();
        if (previous) latest[id] = previous;
        else delete latest[id];
        localStorage.setItem(key, JSON.stringify(latest));
        refresh();
      });
    } catch {
      Hub.toast("保存失败，请检查浏览器存储空间");
    }
  }
  const allowed = (k) =>
    /^(?:kcl-bme-|kcl-blind-v1\/|kcl-hub-|kcl-study-v3\/|kcl-4ccyb|kcl4ccyb)/i.test(
      k,
    );
  function backup() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (allowed(k)) data[k] = localStorage.getItem(k);
    }
    const url = URL.createObjectURL(
      new Blob([JSON.stringify({ version: 2, data }, null, 2)], {
        type: "application/json",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "kcl-bme-progress.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    Hub.toast("已导出进度");
  }
  async function restore(file) {
    try {
      const { data } = JSON.parse(await file.text());
      if (!data || Array.isArray(data) || typeof data !== "object")
        throw Error();
      const entries = Object.entries(data).filter(([k]) => allowed(k));
      if (!entries.length) throw Error();
      for (const [k, v] of entries) {
        if (typeof v !== "string") throw Error();
        if (k === "kcl-bme-theme") {
          if (!["light", "dark"].includes(v)) throw Error();
          continue;
        }
        const parsed = JSON.parse(v);
        if (k === "kcl-hub-recent") {
          if (
            !Array.isArray(parsed) ||
            parsed.some((h) => typeof h !== "string")
          )
            throw Error();
          continue;
        }
        if (k === "kcl-hub-sidebar") {
          if (typeof parsed !== "boolean") throw Error();
          continue;
        }
        if (
          k === key &&
          Object.keys(parsed || {}).some(
            (id) => !/^4[A-Z0-9]+\.[\w.-]+$/i.test(id),
          )
        )
          throw Error();
        if (k === key) {
          const state = JSON.parse(v);
          if (
            !state ||
            Array.isArray(state) ||
            typeof state !== "object" ||
            Object.values(state).some(
              (r) =>
                !r ||
                !Number.isInteger(r.level) ||
                r.level < 0 ||
                r.level > 3 ||
                !Number.isFinite(r.due),
            )
          )
            throw Error();
        }
      }
      const prior = entries.map(([k]) => [k, localStorage.getItem(k)]);
      const rollback = () => {
        for (const [k, v] of prior)
          v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
      };
      try {
        for (const [k, v] of entries) localStorage.setItem(k, v);
      } catch (e) {
        rollback();
        throw e;
      }
      reloadLegacy = true;
      Hub.restorePreferences();
      refresh();
      Hub.toast("已恢复 " + entries.length + " 项记录", () => {
        rollback();
        reloadLegacy = true;
        Hub.restorePreferences();
        refresh();
      });
    } catch {
      Hub.toast("导入失败，请选择有效的学习进度 JSON");
    }
  }
  outlet.addEventListener("submit", (e) => e.preventDefault());
  outlet.addEventListener("input", (e) => {
    if (e.target.matches("input[name=q]")) setQuery("q", e.target.value, true);
  });
  outlet.addEventListener("change", (e) => {
    const t = e.target;
    if (t.matches("select[name]")) setQuery(t.name, t.value);
    if (t.matches("[data-mastery]"))
      changedRecord(t.dataset.mastery, Number(t.value));
    if (t.id === "backup-file" && t.files[0]) restore(t.files[0]);
  });
  outlet.addEventListener("keydown", (e) => {
    if (
      e.target.matches('[role="tab"]') &&
      ["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)
    ) {
      e.preventDefault();
      const tabs = [...outlet.querySelectorAll('[role="tab"]')];
      tabs[
        e.key === "Home" ? 0 : e.key === "End" ? 1 : 1 - tabs.indexOf(e.target)
      ].click();
      setTimeout(
        () => outlet.querySelector('[aria-selected="true"]')?.focus(),
        0,
      );
    }
  });
  outlet.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const slug = b.dataset.kp || b.dataset.jump,
      action = b.dataset.action;
    if (slug || ["expand", "collapse"].includes(action)) {
      const open = new Set(
        (route.params.get("kp") || "").split(",").filter(Boolean),
      );
      if (action === "expand")
        outlet
          .querySelectorAll("[data-kp]")
          .forEach((el) => open.add(el.dataset.kp));
      else if (action === "collapse") open.clear();
      else if (!b.dataset.jump && open.has(slug)) open.delete(slug);
      else open.add(slug);
      setQuery("kp", [...open].join(","));
      if (b.dataset.jump)
        outlet
          .querySelector('[data-kp="' + slug + '"]')
          ?.scrollIntoView({ block: "center" });
      return;
    }
    if (b.dataset.copyUrl)
      Hub.copy(location.href.split("#")[0] + b.dataset.copyUrl, b);
    if (action === "retry") {
      if (window.catalogFailed) location.reload();
      else refresh();
    }
    if (action === "demo-toast") Hub.toast("操作已完成");
    if (action === "export") backup();
    if (action === "import") $("backup-file").click();
    if (action === "print") window.print();
  });
  function focusInfo() {
    const el = document.activeElement;
    if (!outlet.contains(el) || !el.matches("input,select,button")) return null;
    const attr = [
      "name",
      "data-kp",
      "data-jump",
      "data-mastery",
      "data-action",
    ].find((a) => el.hasAttribute(a));
    return attr
      ? {
          selector:
            "[" + attr + '="' + CSS.escape(el.getAttribute(attr)) + '"]',
          pos: el.selectionStart,
        }
      : null;
  }
  async function render(keep = false) {
    snapshot = Hub.read(key, {});
    const token = ++serial,
      focus = keep ? focusInfo() : null;
    route = Hub.getRoute();
    const [page, id, sub, part] = route.parts,
      m = modules.find((x) => x.code === id || x.id === id);
    let active = "#/" + page,
      crumbs = [],
      html = "",
      legacy;
    if (page !== "print") document.getElementById("paper-header")?.remove();
    document.body.classList.toggle("print-view", page === "print");
    outlet.hidden = false;
    showLegacy(null);
    try {
      if (window.catalogFailed)
        throw Error(
          "课程索引加载失败。请确认 assets/notes-data.js 完整后重试。",
        );
      if (page === "home") {
        html = home() + calendar();
        crumbs = [["学习总览", active]];
      } else if (page === "search") {
        html = search();
        crumbs = [["全站搜索", active]];
      } else if (page === "progress") {
        html = progress();
        crumbs = [["我的进度", active]];
      } else if (page === "components") {
        html = Hub.demo();
        crumbs = [["组件预览", active]];
      } else if ((page === "module" || page === "print") && m) {
        active = m.base;
        crumbs = [[names[m.id], m.base]];
        if (!sub && page === "module") html = modulePage(m);
        else {
          const p =
            sub === "kp" ? points(m).find((x) => x.slug === part) : null;
          const c = m.chapters.find(
            (x) =>
              String(x.n) ===
              String(p?.chapter ?? (page === "print" ? sub : part)),
          );
          if (!c || (!p && sub === "kp")) throw Error("此章节或知识点不存在。");
          if (!window.KCL_NOTE_DETAILS?.[m.id]) {
            outlet.innerHTML = Hub.skeleton();
            await loadModule(m);
            if (token !== serial) return;
          }
          crumbs.push([c.short, chapterUrl(m, c)]);
          if (page === "print") {
            const header =
              document.getElementById("paper-header") ||
              document.head.appendChild(document.createElement("style"));
            header.id = "paper-header";
            header.textContent =
              "@page{@top-left{content:" +
              JSON.stringify(m.code + " · " + c.short) +
              ";font:9pt sans-serif}}";
            crumbs.push(["打印版", route.href]);
            html =
              heading(m.code + " · " + c.title) +
              button("打印 / 存为 PDF", "print") +
              '<article class="print-sheet prose">' +
              md(window.KCL_NOTE_DETAILS[m.id].intros[c.n]) +
              c.points
                .map(
                  (p) =>
                    "<h2>" +
                    esc(p.title) +
                    "</h2>" +
                    sections(detail(m, p), true),
                )
                .join("") +
              "</article>";
          } else if (p) {
            crumbs.push([p.title, pointUrl(m, p)]);
            html =
              heading(p.title, m.code + " · " + c.short) +
              controls(m, p) +
              '<div class="prose detail">' +
              sections(detail(m, p)) +
              "</div>";
          } else if (sub === "chapter") html = chapter(m, c);
          else throw Error("未知的课程视图。");
        }
      } else if (page === "training" || page === "practice") {
        const group = page === "training" ? "training" : id,
          path =
            page === "training" ? route.parts.slice(1) : route.parts.slice(2);
        if (
          ![
            "anatomy",
            "math",
            "physics",
            "programming",
            "plan",
            "notes",
            "training",
          ].includes(group)
        )
          throw Error("工具不存在。");
        if (group === "training" && path[0] === "blind") {
          const subject = modules.find((m) => m.code === path[1]);
          if (subject) path[1] = subject.id;
          if (!["math", "physics", "programming"].includes(path[1]))
            throw Error("可选择数学、物理或 MATLAB 盲测。");
        }
        const target = modules.find(
          (m) => m.id === (group === "notes" ? path[0] : group),
        );
        if (target) {
          if (!window.KCL_NOTE_DETAILS?.[target.id]) {
            outlet.innerHTML = Hub.skeleton();
            await loadModule(target);
            if (token !== serial) return;
          }
          active = target.base;
          crumbs.push([names[target.id], active]);
        }
        const tool = Hub.tools.find(
          (t) =>
            t[2] === route.href ||
            (page === "training" && t[2].startsWith("#/training/" + id + "/")),
        );
        if (tool) active = tool[2];
        crumbs.push([
          tool?.[1] || (group === "notes" ? "完整笔记" : "互动课堂"),
          route.href,
        ]);
        legacy = [group, "#" + path.join("/")];
      } else throw Error("这个地址没有对应的页面。");
    } catch (e) {
      if (token !== serial) return;
      html = Hub.error(e.message);
      crumbs.push(["打开失败", route.href]);
    }
    Hub.chrome(crumbs, active);
    const total = all().length,
      done = all().filter((p) => level(p) === 3).length;
    $("top-progress").innerHTML =
      icon("progress", 17) +
      "<span>" +
      (total ? Math.round((100 * done) / total) : 0) +
      "%</span>";
    $("top-progress").setAttribute(
      "aria-label",
      "查看学习进度 " + (total ? Math.round((100 * done) / total) : 0) + "%",
    );
    $("top-progress").title = "脱稿掌握 " + done + " / " + total;
    if (legacy) {
      if (reloadLegacy) {
        location.reload();
        return;
      }
      outlet.hidden = true;
      showLegacy(...legacy);
    } else {
      outlet.innerHTML = html;
      window.KCLTypesetElement?.(outlet);
    }
    if (!keep) {
      window.scrollTo(0, 0);
      if (index().some((i) => i.href === route.href)) Hub.remember(route.href);
    }
    if (focus) {
      const el = outlet.querySelector(focus.selector);
      el?.focus({ preventScroll: true });
      if (el?.type === "search" && focus.pos != null)
        el.setSelectionRange(focus.pos, focus.pos);
    }
  }
  window.addEventListener("hashchange", () => render());
  window.addEventListener("storage", refresh);
  window.addEventListener("DOMContentLoaded", () => render());
})();
