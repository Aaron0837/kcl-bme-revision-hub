/* Classic scripts also run when the entry page is opened from disk. */
const Hub = (() => {
  const $ = (id) => document.getElementById(id);
  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );
  const paths = {
    pulse: "M2 12h5l3-8 4 16 3-8h5",
    home: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
    book: "M4 4h6l2 2 2-2h6v15h-6l-2 2-2-2H4z M12 6v15",
    progress: "M4 20V5 M4 20h17 M8 16v-4 M13 16V7 M18 16v-7",
    search: "M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
    menu: "M3 4h18v16H3z M9 4v16",
    theme: "M20 14A8 8 0 0 1 10 4a8.5 8.5 0 1 0 10 10z",
    arrow: "M4 12h15 M13 6l6 6-6 6",
    down: "M6 9l6 6 6-6",
    time: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 7v5l3 2",
    calc: "M5 2h14v20H5z M8 6h8 M8 11h2 M14 11h2 M8 16h2 M14 16h2",
    close: "M5 5l14 14 M5 19L19 5",
    help: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M9 9a3 3 0 1 1 5 2c-1 1-2 1-2 3 M12 17h.01",
    calendar: "M3 5h18v16H3z M3 10h18 M8 2v6 M16 2v6",
    layers: "M2 8l10-5 10 5-10 5z M3 12l9 5 9-5 M3 16l9 5 9-5",
  };
  const icon = (name, size = 20) =>
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[name] +
    '"/></svg>';
  const names = {
    anatomy: "人体解剖与生理",
    programming: "MATLAB 编程",
    math: "生物医学工程数学",
    physics: "生物医学工程物理",
    stats: "计算统计与先修",
  };
  const catalog = window.KCL_BME_NOTES || [];
  const moduleUrl = (id) =>
    "#/module/" + catalog.find((m) => m.id === id).code.split(" ")[0];
  const tools = [
    ["home", "学习总览", "#/home"],
    ["progress", "我的进度", "#/progress"],
    ["search", "全站搜索", "#/search"],
    ["time", "限时盲测", "#/training/blind/math"],
    ["calc", "均分计算器", "#/training/grades/1"],
    ["calendar", "每日复习计划", "#/practice/plan/plan"],
    ["layers", "进阶练习", "#/training/home"],
  ];
  function canonical(hash) {
    const raw = hash.replace(/^#\/?/, "");
    if (!raw || ["home", "hub", "main-area"].includes(raw)) return "#/home";
    if (hash.startsWith("#/")) return hash;
    const [group, part, third] = raw.split("/");
    if (group === "notes")
      return moduleUrl(
        Object.hasOwn(names, part)
          ? part
          : Object.hasOwn(names, third)
            ? third
            : "anatomy",
      );
    if (Object.hasOwn(names, group) && (!part || part === "home"))
      return moduleUrl(group);
    if (group === "training") return "#/" + raw;
    return (
      "#/practice/" +
      raw +
      (part ? "" : "/" + (group === "plan" ? "plan" : "home"))
    );
  }
  function getRoute() {
    const hash = canonical(location.hash);
    if (hash !== location.hash) history.replaceState(null, "", hash);
    const [path, query] = hash.slice(2).split("?");
    return {
      path,
      parts: path.split("/"),
      params: new URLSearchParams(query),
      href: hash,
    };
  }
  function read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }
  function nav() {
    const row = ([symbol, label, href]) =>
      '<a href="' +
      href +
      '" title="' +
      label +
      '" ' +
      (hub.active === href ? 'aria-current="page"' : "") +
      ">" +
      icon(symbol) +
      "<span>" +
      label +
      "</span></a>";
    return (
      '<a class="identity" href="#/home"><i>' +
      icon("pulse", 25) +
      '</i><span lang="en">Revision Hub<small>KCL Biomedical Engineering</small></span></a><nav aria-label="学习导航"><h2>工作区</h2>' +
      tools.slice(0, 3).map(row).join("") +
      "<h2>课程模块</h2>" +
      catalog.map((m) => row(["book", names[m.id], moduleUrl(m.id)])).join("") +
      "<h2>复习工具</h2>" +
      tools.slice(3).map(row).join("") +
      '</nav><button class="help-btn" data-help>' +
      icon("help") +
      "<span>键盘快捷键</span><kbd>?</kbd></button>"
    );
  }
  function chrome(crumbs, active) {
    hub.active = active;
    $("sidebar").innerHTML = nav();
    $("crumbs").innerHTML = [["工作区", "#/home"], ...crumbs]
      .map(
        ([label, url], i) =>
          "<a " +
          (i === crumbs.length ? 'aria-current="page" ' : "") +
          'href="' +
          esc(url) +
          '">' +
          esc(label) +
          "</a>",
      )
      .join('<span aria-hidden="true">/</span>');
    document.title = (crumbs.at(-1)?.[0] || "学习总览") + " · Revision Hub";
  }
  function theme(dark) {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    $("theme").innerHTML = icon("theme");
    $("theme").setAttribute(
      "aria-label",
      dark ? "切换浅色主题" : "切换深色主题",
    );
    $("theme").title = $("theme").getAttribute("aria-label");
    document
      .querySelectorAll(".module")
      .forEach((el) =>
        dark
          ? el.setAttribute("data-dark", "1")
          : el.removeAttribute("data-dark"),
      );
  }
  function toggleNav() {
    if (matchMedia("(max-width:1023px)").matches) {
      $("drawer").innerHTML =
        '<button class="icon-btn" aria-label="关闭导航" data-close>' +
        icon("close") +
        "</button>" +
        nav();
      $("drawer").showModal();
    } else {
      const collapsed = document.body.classList.toggle("collapsed");
      try {
        localStorage.setItem("kcl-hub-sidebar", JSON.stringify(collapsed));
      } catch {}
    }
    syncToggle();
  }
  function syncToggle() {
    $("nav-toggle").setAttribute(
      "aria-expanded",
      String(
        matchMedia("(max-width:1023px)").matches
          ? $("drawer").open
          : !document.body.classList.contains("collapsed"),
      ),
    );
  }
  $("drawer").addEventListener("click", (e) => {
    if (e.target.closest("a,button") || e.target === $("drawer"))
      $("drawer").close();
  });
  $("drawer").addEventListener("close", syncToggle);
  matchMedia("(max-width:1023px)").addEventListener("change", syncToggle);
  document.body.classList.toggle("collapsed", read("kcl-hub-sidebar", false));
  syncToggle();
  let dark = false;
  try {
    dark = localStorage.getItem("kcl-bme-theme") === "dark";
  } catch {}
  theme(dark);
  $("theme").onclick = () => {
    const next = document.documentElement.dataset.theme !== "dark";
    theme(next);
    try {
      localStorage.setItem("kcl-bme-theme", next ? "dark" : "light");
    } catch {}
  };
  $("nav-toggle").innerHTML = icon("menu");
  $("nav-toggle").onclick = toggleNav;
  $("command-open").innerHTML =
    icon("search", 17) + "<span>搜索知识点</span><kbd>Ctrl K</kbd>";
  $("top-progress").innerHTML = icon("progress");
  function restorePreferences() {
    try {
      theme(localStorage.getItem("kcl-bme-theme") === "dark");
      document.body.classList.toggle(
        "collapsed",
        read("kcl-hub-sidebar", false),
      );
      syncToggle();
    } catch {}
  }
  const hub = {
    restorePreferences,
    $,
    esc,
    icon,
    names,
    tools,
    catalog,
    moduleUrl,
    getRoute,
    canonical,
    read,
    chrome,
  };
  return hub;
})();
