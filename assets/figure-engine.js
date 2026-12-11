/* Illustrations are drawn locally in CSS pixels. Print uses the same geometry. */
(() => {
  const library = new Map(),
    routes = new Map(),
    live = new Set();
  const light = {
    ink: "#193747",
    muted: "#4e6977",
    green: "#087b70",
    blue: "#3269a0",
    orange: "#a64c21",
    pale: "#d7efe6",
    sky: "#dcecf8",
    sand: "#f7e3cf",
    grid: "#ccdcd9",
    paper: "#fbfdfa",
  };
  const dark = {
    ink: "#e4f1f2",
    muted: "#b2c6cd",
    green: "#6de0bd",
    blue: "#93c5ff",
    orange: "#ffb986",
    pale: "#143c35",
    sky: "#1d344d",
    sand: "#4e352c",
    grid: "#37505a",
    paper: "#14252d",
  };
  let printing = false;
  function drawing(canvas) {
    const palette =
      !printing && document.documentElement.dataset.theme === "dark"
        ? dark
        : light;
    const c = canvas.getContext("2d"),
      W = 400,
      H = 200;
    canvas.width = W * 2;
    canvas.height = H * 2;
    c.scale(2, 2);
    c.lineCap = "round";
    c.lineJoin = "round";
    const { ink, muted, green, grid, paper } = palette;
    c.fillStyle = paper;
    c.fillRect(0, 0, W, H);
    function path(points, color = green, width = 2, fill = null, dash = []) {
      if (!points.length) return;
      c.beginPath();
      points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      if (fill) {
        c.closePath();
        c.fillStyle = fill;
        c.fill();
      }
      if (width) {
        c.strokeStyle = color;
        c.lineWidth = width;
        c.setLineDash(dash);
        c.stroke();
        c.setLineDash([]);
      }
    }
    function line(x, y, X, Y, color = ink, w = 2, dash = []) {
      path(
        [
          [x, y],
          [X, Y],
        ],
        color,
        w,
        null,
        dash,
      );
    }
    function arrow(x, y, X, Y, color = green, w = 2.5) {
      line(x, y, X, Y, color, w);
      const a = Math.atan2(Y - y, X - x),
        l = 8;
      path(
        [
          [X - l * Math.cos(a - 0.48), Y - l * Math.sin(a - 0.48)],
          [X, Y],
          [X - l * Math.cos(a + 0.48), Y - l * Math.sin(a + 0.48)],
        ],
        color,
        w,
      );
    }
    function ellipse(x, y, rx, ry, fill = palette.pale, stroke = green, w = 2) {
      c.beginPath();
      c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      if (fill) {
        c.fillStyle = fill;
        c.fill();
      }
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = w;
        c.stroke();
      }
    }
    function rect(x, y, w, h, fill = palette.pale, stroke = grid) {
      if (fill) {
        c.fillStyle = fill;
        c.fillRect(x, y, w, h);
      }
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = 1.5;
        c.strokeRect(x, y, w, h);
      }
    }
    function label(
      t,
      x,
      y,
      color = ink,
      size = 15,
      align = "center",
      max = 360,
    ) {
      c.font = "600 " + size + 'px "Microsoft YaHei","PingFang SC",sans-serif';
      c.fillStyle = color;
      c.textAlign = align;
      c.textBaseline = "middle";
      c.fillText(String(t), x, y, max);
    }
    function arc(x, y, r, a, b, color = green) {
      c.beginPath();
      c.arc(x, y, r, a, b);
      c.strokeStyle = color;
      c.lineWidth = 2;
      c.stroke();
    }
    function gridTable(rows, x, y, w, h, marked = []) {
      const cw = w / rows[0].length,
        ch = h / rows.length;
      rows.forEach((r, i) =>
        r.forEach((v, j) => {
          const on = marked.includes(i + "," + j);
          rect(
            x + j * cw,
            y + i * ch,
            cw,
            ch,
            on ? palette.pale : paper,
            on ? green : grid,
          );
          label(
            v,
            x + (j + 0.5) * cw,
            y + (i + 0.5) * ch,
            on ? green : ink,
            16,
            "center",
            cw - 6,
          );
        }),
      );
    }
    function plot(range, curves, axes, opts = {}) {
      const [xmin, xmax, ymin, ymax] = range,
        L = 52,
        R = 372,
        T = 32,
        B = 157;
      const X = (x) => L + ((x - xmin) / (xmax - xmin)) * (R - L),
        Y = (y) => B - ((y - ymin) / (ymax - ymin)) * (B - T);
      const fmt = (n) => Number(n.toFixed(2)).toString();
      for (let i = 0; i <= 4; i++) {
        const x = L + ((R - L) * i) / 4,
          y = T + ((B - T) * i) / 4;
        line(x, T, x, B, grid, 0.7);
        line(L, y, R, y, grid, 0.7);
      }
      line(L, T, L, B, muted, 1.5);
      line(L, B, R, B, muted, 1.5);
      if (xmin < 0 && xmax > 0) line(X(0), T, X(0), B, muted, 1);
      if (ymin < 0 && ymax > 0) line(L, Y(0), R, Y(0), muted, 1);
      label(axes[1], L, 13, muted, 13, "left", 290);
      label(axes[0], (L + R) / 2, 189, muted, 13);
      label(fmt(xmin), L, 172, muted, 12);
      label(fmt(xmax), R, 172, muted, 12);
      label(fmt(ymin), L - 6, B, muted, 12, "right", 42);
      label(fmt(ymax), L - 6, T, muted, 12, "right", 42);
      c.save();
      c.beginPath();
      c.rect(L, T, R - L, B - T);
      c.clip();
      curves.forEach((curve, i) => {
        const pts = [];
        const color = [green, palette.orange, palette.blue][i % 3];
        for (let n = 0; n <= 240; n++) {
          const x = xmin + ((xmax - xmin) * n) / 240,
            y = curve(x);
          if (!Number.isFinite(y)) {
            path(pts, color, 2.7);
            pts.length = 0;
            continue;
          }
          pts.push([X(x), Y(y)]);
        }
        path(pts, color, 2.7, null, i === 1 ? [6, 3] : []);
      });
      for (const [x, y] of opts.dots || [])
        ellipse(X(x), Y(y), 4, 4, palette.orange, paper, 1);
      c.restore();
      if (opts.legend) label(opts.legend, R, 13, ink, 12, "right", 190);
      return { X, Y };
    }
    return {
      ...palette,
      c,
      path,
      line,
      arrow,
      ellipse,
      rect,
      label,
      arc,
      gridTable,
      plot,
    };
  }
  const add = (key, title, caption, draw, control) => {
    if (library.has(key)) throw Error("Duplicate figure " + key);
    library.set(key, { key, title, caption, draw, control });
  };
  function graph(key, title, caption, range, axes, curves, opts) {
    add(key, title, caption, (d) => d.plot(range, curves, axes, opts));
  }
  function steps(key, title, caption, stages) {
    add(key, title, caption, (d) => {
      const count = stages.length,
        spacing = 374 / count;
      stages.forEach(([head, body], i) => {
        const x = 13 + i * spacing,
          w = spacing - 12;
        d.label(head, x + w / 2, 55, d.muted, 14, "center", w);
        d.rect(x, 76, w, 54, i === count - 1 ? d.pale : d.sky, null);
        d.label(body, x + w / 2, 103, d.ink, 18, "center", w - 8);
        if (i < count - 1)
          d.arrow(x + w + 1, 103, x + spacing - 1, 103, d.green, 1.8);
      });
      d.line(20, 153, 380, 153, d.grid, 1);
    });
  }
  function bars(key, title, caption, rows, unit) {
    add(key, title, caption, (d) => {
      const max = Math.max(...rows.map((x) => x[1])),
        h = Math.min(42, 125 / rows.length);
      d.label(unit, 95, 22, d.muted, 13, "left");
      rows.forEach(([name, n], i) => {
        const y = 43 + i * h,
          w = (n / max) * 210;
        d.label(name, 88, y + 11, d.ink, 14, "right", 85);
        d.rect(96, y, w, 22, i % 2 ? d.sky : d.pale, d.green);
        d.label(n, 103 + w, y + 11, d.ink, 14, "left", 64);
      });
    });
  }
  function table(key, title, caption, rows, marked = []) {
    add(key, title, caption, (d) =>
      d.gridTable(rows, 25, 30, 350, 140, marked),
    );
  }
  function bind(key, figs) {
    for (const f of figs)
      if (!library.has(f)) throw Error("Unknown figure " + f);
    routes.set(key, figs);
  }
  function html(id) {
    return (routes.get(id) || [])
      .map((k) => '<study-figure data-figure="' + k + '"></study-figure>')
      .join("");
  }
  const css =
    ":host{display:block;margin:16px 0;break-inside:avoid;color:var(--text-primary,#193747)}figure{margin:0;border:1px solid var(--border,#ccdcd9);border-radius:10px;overflow:hidden;background:var(--surface,#fff)}figcaption{display:flex;align-items:center;gap:8px;justify-content:space-between}.zoom{flex:none;background:transparent;color:var(--link,#087b70);border:0;cursor:pointer;font:600 13px system-ui;min-height:44px;padding:4px}.zoom:focus-visible{outline:2px solid #087b70}:host([data-large]) canvas{max-height:none}.zoom:hover{text-decoration:underline}figcaption{padding:6px 14px 7px;font:650 16px/1.5 system-ui,sans-serif}canvas{display:block;width:100%;height:auto;max-height:290px;object-fit:contain;background:var(--sheet,#fbfdfa)}p{margin:0;padding:10px 14px 13px;font:14px/1.65 system-ui,sans-serif}label{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:7px 14px;font:13px/1.5 system-ui,sans-serif}input{min-width:90px;flex:1;min-height:44px;accent-color:#087b70}output{min-width:4em}input:focus-visible{outline:2px solid #087b70}@media print{label,.zoom{display:none}canvas{max-height:170px}figure{background:white;color:black}p,figcaption{font-size:10pt}}";
  class StudyFigure extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) {
        live.add(this);
        if (!this.dataset.drawn) observer?.observe(this);
        return;
      }
      const spec = library.get(this.dataset.figure);
      if (!spec) return;
      const doc = this.attachShadow({ mode: "open" });
      doc.innerHTML =
        "<style>" +
        css +
        '</style><figure><figcaption></figcaption><canvas width="400" height="200" role="img"></canvas><p></p></figure>';
      this.spec = spec;
      this.canvas = doc.querySelector("canvas");
      doc.querySelector("figcaption").textContent = spec.title;
      doc.querySelector("p").textContent = spec.caption;
      this.canvas.setAttribute("aria-label", spec.title + "。" + spec.caption);
      if (spec.control) {
        const [text, min, max, value, unit] = spec.control;
        const label = document.createElement("label"),
          input = document.createElement("input"),
          out = document.createElement("output");
        input.type = "range";
        input.min = min;
        input.max = max;
        input.value = value;
        input.setAttribute("aria-label", text);
        this.value = Number(value);
        out.textContent = value + unit;
        label.append(text, input, out);
        this.canvas.after(label);
        input.addEventListener("input", () => {
          this.value = Number(input.value);
          out.textContent = input.value + unit;
          this.draw();
        });
      }
      if (!this.hasAttribute("data-large")) {
        const zoom = document.createElement("button");
        zoom.textContent = "放大图";
        zoom.type = "button";
        zoom.className = "zoom";
        zoom.setAttribute("aria-label", "放大图：" + spec.title);
        doc.querySelector("figcaption").append(zoom);
        zoom.onclick = () => openLarge(this, zoom);
      }
      live.add(this);
      if (observer) observer.observe(this);
      else this.draw();
    }
    draw() {
      this.style.setProperty(
        "--sheet",
        !printing && document.documentElement.dataset.theme === "dark"
          ? dark.paper
          : light.paper,
      );
      this.spec.draw(drawing(this.canvas), this.value);
      this.dataset.drawn = "true";
    }
    disconnectedCallback() {
      live.delete(this);
      observer?.unobserve(this);
    }
  }
  function openLarge(source, button) {
    const dialog = document.createElement("dialog");
    dialog.setAttribute("aria-label", source.spec.title + " 放大图");
    dialog.className = "figure-dialog";
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "关闭";
    close.autofocus = true;
    const scroll = document.createElement("div");
    scroll.className = "figure-scroll";
    scroll.tabIndex = 0;
    scroll.setAttribute("aria-label", "放大示意图，可左右滚动");
    const fig = document.createElement("study-figure");
    fig.dataset.figure = source.spec.key;
    fig.setAttribute("data-large", "");
    scroll.append(fig);
    dialog.append(close, scroll);
    document.body.append(dialog);
    if (source.spec.control) {
      const slider = fig.shadowRoot.querySelector("input");
      slider.value = source.value;
      slider.dispatchEvent(new Event("input"));
    }
    close.onclick = () => dialog.close();
    dialog.addEventListener(
      "close",
      () => {
        dialog.remove();
        button.focus();
      },
      { once: true },
    );
    dialog.showModal();
    fig.draw();
  }
  window.addEventListener("hashchange", () =>
    document.querySelector("dialog.figure-dialog[open]")?.close(),
  );
  const observer = window.IntersectionObserver
    ? new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.draw();
              observer.unobserve(e.target);
            }
          }),
        { rootMargin: "240px" },
      )
    : null;
  function repaint() {
    for (const f of live) if (f.dataset.drawn || printing) f.draw();
  }
  new MutationObserver(repaint).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  window.addEventListener("beforeprint", () => {
    printing = true;
    repaint();
  });
  window.addEventListener("afterprint", () => {
    printing = false;
    repaint();
  });
  customElements.define("study-figure", StudyFigure);
  window.KCLFigures = { add, graph, steps, bars, table, bind, html };
})();
