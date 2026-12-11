Object.assign(
  Hub,
  (() => {
    const { $, esc, icon } = Hub,
      dialog = $("overlay");
    const levels = ["未接触", "生疏", "查笔记能做", "脱稿能做"];
    const groups = ["知识点", "章节", "模块", "工具"];
    let timer,
      selected = -1,
      opener;
    const button = (label, action) =>
      '<button class="btn" data-action="' + action + '">' + label + "</button>";
    const link = (label, href, primary = false) =>
      '<a class="btn ' +
      (primary ? "primary" : "") +
      '" href="' +
      esc(href) +
      '">' +
      label +
      "</a>";
    const empty = (message, url = "#/search") =>
      '<section class="state"><h3>没有匹配结果</h3><p>' +
      esc(message) +
      "</p>" +
      link("清除筛选", url) +
      "</section>";
    const error = (message) =>
      '<section class="state error" role="alert"><h3>无法打开此页</h3><p>' +
      esc(message) +
      "</p>" +
      button("重试", "retry") +
      link("学习总览", "#/home") +
      "</section>";
    const skeleton = () =>
      '<div class="skeleton" role="status" aria-label="正在加载课程">' +
      Array(3).fill("<i></i>").join("") +
      "</div>";
    const badge = (l) => '<span class="badge mastery">' + levels[l] + "</span>";
    const ring = (done, total) => {
      const pct = total ? Math.round((done / total) * 100) : 0;
      return (
        '<span class="ring" style="--fraction:' +
        pct +
        '%" aria-label="脱稿掌握 ' +
        pct +
        '%"><b>' +
        pct +
        "%</b></span>"
      );
    };
    function toast(message, undo) {
      clearTimeout(timer);
      const box = $("toast");
      box.textContent = message;
      if (undo) {
        const b = document.createElement("button");
        b.textContent = "撤销";
        b.onclick = async () => {
          try {
            await undo();
            toast("已撤销");
          } catch {
            toast("撤销失败，请重试");
          }
        };
        box.append(b);
      }
      box.classList.add("visible");
      timer = setTimeout(
        () => box.classList.remove("visible"),
        undo ? 8000 : 2600,
      );
    }
    let previousCopy;
    const copyLabels = new WeakMap();
    async function writeClipboard(value, b) {
      if (navigator.clipboard) await navigator.clipboard.writeText(value);
      else {
        const t = document.createElement("textarea");
        t.value = value;
        document.body.append(t);
        t.select();
        const ok = document.execCommand("copy");
        t.remove();
        b.focus();
        if (!ok) throw Error();
      }
    }
    async function copy(value, b) {
      try {
        const before = previousCopy;
        await writeClipboard(value, b);
        previousCopy = value;
        const old = copyLabels.get(b) || b.textContent;
        copyLabels.set(b, old);
        b.textContent = "已复制";
        toast(
          "已复制到剪贴板",
          before !== undefined
            ? async () => {
                await writeClipboard(before, b);
                previousCopy = before;
              }
            : undefined,
        );
        setTimeout(() => (b.textContent = old), 1400);
      } catch {
        toast("复制失败，可选中文字后复制");
      }
    }
    function open(html) {
      opener = document.activeElement;
      dialog.innerHTML = html;
      dialog.showModal();
      (
        dialog.querySelector("input") || dialog.querySelector("button")
      )?.focus();
    }
    dialog.addEventListener("close", () => {
      if (opener?.isConnected) opener.focus();
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog || e.target.closest("[data-close],a"))
        dialog.close();
    });
    const close =
      '<button class="icon-btn" data-close aria-label="关闭">' +
      icon("close") +
      "</button>";
    function matches(item, q) {
      const text = (item.label + " " + (item.text || "")).toLowerCase();
      return q
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .every((word) => {
          if (text.includes(word)) return true;
          let pos = -1;
          return [...word].every(
            (ch) => (pos = item.label.toLowerCase().indexOf(ch, pos + 1)) >= 0,
          );
        });
    }
    function remember(href) {
      try {
        localStorage.setItem(
          "kcl-hub-recent",
          JSON.stringify(
            [
              href,
              ...Hub.read("kcl-hub-recent", []).filter((x) => x !== href),
            ].slice(0, 8),
          ),
        );
      } catch {}
    }
    function results() {
      const q = $("command-query").value.trim(),
        items = Hub.searchIndex?.() || [],
        out = $("command-results");
      const row = (i) =>
        '<a href="' +
        esc(i.href) +
        '"><span>' +
        esc(i.label) +
        "</span><small>" +
        esc(i.code || i.group) +
        "</small></a>";
      const block = (title, list) =>
        list.length
          ? "<section><h3>" +
            title +
            "</h3>" +
            list.slice(0, 5).map(row).join("") +
            "</section>"
          : "";
      let html = "";
      if (!q)
        html += block(
          "最近访问",
          Hub.read("kcl-hub-recent", [])
            .map((h) => items.find((i) => i.href === h))
            .filter(Boolean),
        );
      for (const group of groups)
        html += block(
          group,
          items.filter((i) => i.group === group && matches(i, q)),
        );
      out.innerHTML =
        html ||
        '<div class="state"><h3>换个词试试</h3><p>推荐搜索</p>' +
          ["MATLAB", "Nernst", "Vectors"]
            .map(
              (t) =>
                '<button class="btn" data-term="' + t + '">' + t + "</button>",
            )
            .join("") +
          "</div>";
      selected = -1;
    }
    function command() {
      if (dialog.open) dialog.close();
      open(
        '<header><h2 id="dialog-title">全站搜索</h2>' +
          close +
          '</header><div class="command-input">' +
          icon("search") +
          '<input id="command-query" type="search" aria-label="搜索知识点、章节、模块和工具" placeholder="搜索课程、知识点或工具…"></div><div id="command-results"></div><footer>↑ ↓ 选择　 Enter 打开　 Esc 关闭</footer>',
      );
      results();
    }
    dialog.addEventListener("input", (e) => {
      if (e.target.id === "command-query") results();
    });
    dialog.addEventListener("click", (e) => {
      const t = e.target.closest("[data-term]");
      if (t) {
        $("command-query").value = t.dataset.term;
        results();
        $("command-query").focus();
      }
    });
    dialog.addEventListener("keydown", (e) => {
      if (!dialog.querySelector("#command-query")) return;
      const rows = [...dialog.querySelectorAll("#command-results a")];
      if (!rows.length) return;
      if (e.key === "Enter" && e.target.id === "command-query") {
        e.preventDefault();
        rows[Math.max(selected, 0)].click();
        return;
      }
      if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
      e.preventDefault();
      selected =
        selected < 0
          ? e.key === "ArrowDown"
            ? 0
            : rows.length - 1
          : (selected + (e.key === "ArrowDown" ? 1 : -1) + rows.length) %
            rows.length;
      rows.forEach((a, i) => a.classList.toggle("chosen", i === selected));
      rows[selected].focus();
    });
    function help() {
      open(
        '<header><h2 id="dialog-title">键盘快捷键</h2>' +
          close +
          '</header><dl class="shortcuts">' +
          [
            ["Ctrl / ⌘ K", "打开全站搜索"],
            ["/", "聚焦本页搜索"],
            ["↑ ↓ / Enter", "选择并打开搜索结果"],
            ["Space / Enter", "展开知识点"],
            ["Esc", "关闭浮层"],
            ["?", "快捷键帮助"],
          ]
            .map(([a, b]) => "<dt><kbd>" + a + "</kbd></dt><dd>" + b + "</dd>")
            .join("") +
          '</dl><footer><a href="#/components">组件与状态预览</a></footer>',
      );
    }
    $("command-open").onclick = command;
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-help]")) help();
      const b = e.target.closest("[data-copy-code]");
      if (b) copy(b.dataset.copyCode, b);
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        command();
        return;
      }
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        dialog.open ||
        e
          .composedPath()[0]
          ?.matches?.("input,textarea,select,[contenteditable]")
      )
        return;
      if (e.key === "?") help();
      if (e.key === "/") {
        e.preventDefault();
        const input = document.querySelector("#workspace input[type=search]");
        input ? input.focus() : command();
      }
    });
    function demo() {
      return (
        '<h1>组件预览</h1><div class="stack"><section class="panel">' +
        button("显示提示", "demo-toast") +
        ' <button class="btn" popovertarget="mastery-tip">掌握度说明</button><div id="mastery-tip" popover class="panel">根据能否独立解题，选择四档掌握度。标记后自动安排下次复习。</div>' +
        " <button disabled>不可用</button> " +
        badge(2) +
        " " +
        ring(3, 5) +
        ' <button class="btn" data-help>快捷键帮助</button></section>' +
        '<section class="panel"><h2>知识点与表单</h2><details><summary>掌握度示例</summary>' +
        levels.map((_, i) => badge(i)).join(" ") +
        '</details><label>课程 <select class="control"><option>生物医学工程数学</option><option>人体解剖与生理</option></select></label></section><section class="panel"><h2>进度与筛选</h2>' +
        link("掌握度矩阵与到期队列", "#/progress") +
        link("章节筛选与排序", Hub.moduleUrl("math")) +
        link("搜索面板", "#/search") +
        "</section>" +
        skeleton() +
        empty("试试 MATLAB 或减少筛选条件。") +
        error("示例错误，可使用重试按钮。") +
        "</div>"
      );
    }
    return {
      levels,
      button,
      link,
      empty,
      error,
      skeleton,
      badge,
      ring,
      toast,
      copy,
      matches,
      remember,
      demo,
      command,
    };
  })(),
);
