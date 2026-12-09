/* Mapa radial de las 10 áreas (3 a 12 puntos), interactivo, con el antes y el después en el mismo gráfico.
   - Tocar o hacer clic en un área (punta o nombre) la selecciona y avisa con o.onSelect(id): la página lleva la lista a esa área.
   - La leyenda agrupa por resultado (▲ creció, ▼ para conversar, ● estable, ◆ en su máximo, ↗ para reforzar). Tocar un grupo filtra el gráfico.
   - "Ver el avance" reproduce animado el paso del inicio al final y recorre los grupos en el mismo orden que la leyenda.
   FMRA_RADAR.items(D, F, nowDims, preDims?) arma los datos con la regla determinista de FMRA.compare.
   FMRA_RADAR.render(host, { items, colors, names, labels, aria, onSelect, selected }) dibuja y devuelve { select, filter, replay }. */
(function (root) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var SHORT = { autoeficacia: "Confianza", error: "Errores", valentia: "Hablar", creatividad: "Ideas", liderazgo: "Equipo", emprendedor: "Escuchar", perseverancia: "Constancia", identidad: "Identidad", proposito: "Impacto", curiosidad: "Curiosidad" };
  var NAMES_ADULT = { up: "Creció", same: "Estable", down: "Para conversar", top: "En su máximo", ref: "Para reforzar" };
  var SYM = { crecio: "▲", atencion: "▼", estable: "●", techo: "◆", ref: "↗", fuerte: "★" };
  var CSS = ".rw{display:grid;grid-template-columns:minmax(0,1fr);gap:14px 28px;align-items:start;color:var(--r-ink)}" +
    "@media(min-width:900px){.rw.has-panel{grid-template-columns:minmax(0,1.45fr) minmax(280px,1fr)}}" +
    ".rw button{font:inherit;color:inherit}" +
    ".rw .r-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;min-height:40px;margin-bottom:4px}" +
    ".rw .r-play{display:inline-flex;align-items:center;gap:8px;border:2px solid var(--r-now);background:transparent;color:var(--r-now);font-weight:700;font-size:14px;padding:8px 16px;border-radius:999px;cursor:pointer}" +
    ".rw .r-play:hover{background:var(--r-nowfill)}.rw .r-play:focus-visible,.rw button:focus-visible{outline:3px solid var(--r-now);outline-offset:2px}" +
    ".rw .r-cap{font-size:14px;color:var(--r-mute);flex:1;min-width:140px}.rw .r-cap b{color:var(--r-ink)}" +
    ".rw svg{display:block;width:100%;height:auto;margin:0 auto;overflow:visible}" +
    ".rw .pt{cursor:pointer;transition:opacity .25s}.rw .pt:focus{outline:none}.rw .pt:focus-visible .halo{stroke-dasharray:4 3;display:block!important}" +
    ".rw .panel{background:var(--r-panel);border:1px solid var(--r-grid);border-radius:16px;padding:16px 16px 14px}" +
    ".rw .panel h4{margin:0 0 10px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--r-mute);font-weight:700}" +
    ".rw .keys{display:flex;flex-direction:column;gap:6px;font-size:14px;margin-bottom:14px}.rw .keys span{display:flex;align-items:center;gap:10px}" +
    ".rw .lgg{border-top:1px solid var(--r-grid);padding:10px 0 4px}.rw .lgg:first-of-type{border-top:0}" +
    ".rw .lgh{display:flex;align-items:center;gap:10px;width:100%;background:transparent;border:0;padding:6px 8px;margin:0 -8px;border-radius:10px;cursor:pointer;text-align:left;font-size:15px;font-weight:700}" +
    ".rw .lgh:hover{background:var(--r-nowfill)}.rw .lgh[aria-pressed=true]{background:var(--r-nowfill);box-shadow:inset 0 0 0 2px var(--c)}" +
    ".rw .lgh .sy{color:var(--c);font-size:17px;width:20px;text-align:center}.rw .lgh .ct{margin-left:auto;font-size:13px;color:var(--r-mute);font-weight:600}" +
    ".rw .lgn{display:flex;flex-wrap:wrap;gap:6px;padding:4px 0 2px 22px}" +
    ".rw .nm{border:1px solid var(--r-grid);background:transparent;border-radius:999px;padding:6px 12px;font-size:14px;cursor:pointer;min-height:34px}" +
    ".rw .nm:hover{border-color:var(--c)}.rw .nm[aria-current=true]{background:var(--c);color:var(--r-bg);border-color:var(--c);font-weight:700}" +
    ".rw .hint{margin:10px 0 0;font-size:13px;color:var(--r-mute)}" +
    "@media(prefers-reduced-motion:reduce){.rw .pt{transition:none}}";

  function S(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function H(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function frac(raw) { return (Math.max(3, Math.min(12, raw)) - 3) / 9; }
  function fmt(v) { return v.toFixed(1); }
  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function style() { if (document.getElementById("radar-css")) return; var s = document.createElement("style"); s.id = "radar-css"; s.textContent = CSS; document.head.appendChild(s); }

  function items(D, F, nowDims, preDims) {
    var cmp = preDims ? F.compare({ dims: preDims }, { dims: nowDims }) : null, by = {};
    if (cmp) cmp.dims.forEach(function (x) { by[x.id] = x; });
    return D.DIMENSIONS.map(function (d) {
      var st = F.stateOf(nowDims[d.id]);
      return { id: d.id, icon: d.icon, now: nowDims[d.id], pre: preDims ? preDims[d.id] : undefined, label: by[d.id] ? by[d.id].label : null, delta: by[d.id] ? by[d.id].delta : 0, ref: st === "ent" || st === "con" };
    });
  }

  function render(host, o) {
    style();
    var c = o.colors, nm = o.names || NAMES_ADULT, it = o.items, n = it.length;
    var hasPre = it.some(function (i) { return typeof i.pre === "number"; });
    var col = { crecio: c.up, estable: c.same, atencion: c.down, techo: c.top, ref: c.ref, fuerte: c.up };
    var st = { sel: o.selected || null, flt: null, timers: [], raf: 0, w: 0, playing: false };
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var by = {}; it.forEach(function (x) { by[x.id] = x; });

    var groups = hasPre
      ? [["crecio", nm.up, function (x) { return x.label === "crecio"; }], ["atencion", nm.down, function (x) { return x.label === "atencion"; }],
         ["estable", nm.same, function (x) { return x.label === "estable"; }], ["techo", nm.top, function (x) { return x.label === "techo"; }], ["ref", nm.ref, function (x) { return x.ref; }]]
      : [["ref", nm.ref, function (x) { return x.ref; }], ["fuerte", nm.strong || "Fortalezas", function (x) { return !x.ref; }]];
    groups = groups.map(function (g) { return { k: g[0], name: g[1], has: g[2], list: it.filter(g[2]) }; }).filter(function (g) { return g.list.length; });
    function inGroup(k, id) { return groups.some(function (g) { return g.k === k && g.list.some(function (x) { return x.id === id; }); }); }
    function describe(x) {
      var s = (SHORT[x.id] || x.id);
      var parts = []; groups.forEach(function (g) { if (g.list.indexOf(x) >= 0) parts.push(g.name); });
      return s + (parts.length ? ": " + parts.join(", ") : "");
    }

    var wrap = H("div", "rw has-panel"), ref = {}, cap, svgBox, panel, size = 0;
    var cs = wrap.style; cs.setProperty("--r-ink", c.ink); cs.setProperty("--r-mute", c.mute); cs.setProperty("--r-grid", c.grid); cs.setProperty("--r-bg", c.bg || "#fff"); cs.setProperty("--r-now", c.now); cs.setProperty("--r-nowfill", c.nowFill || "transparent"); cs.setProperty("--r-panel", c.panel || "transparent");
    host.textContent = ""; host.appendChild(wrap);
    var stage = H("div", "stage"); wrap.appendChild(stage);
    var bar = H("div", "r-bar"); stage.appendChild(bar);
    var play = null;
    if (hasPre) { play = H("button", "r-play", "▶ Ver el avance"); play.type = "button"; play.setAttribute("aria-label", "Ver el avance, del inicio al final, animado"); bar.appendChild(play); }
    cap = H("div", "r-cap"); cap.setAttribute("aria-live", "polite"); bar.appendChild(cap);
    svgBox = H("div"); stage.appendChild(svgBox);
    panel = H("div", "panel"); wrap.appendChild(panel);

    /* ---------- gráfico ---------- */
    function draw() {
      var W = Math.max(300, Math.min(700, Math.round(svgBox.clientWidth || host.clientWidth || 360)));
      size = W; svgBox.textContent = ""; ref = { marks: {}, tr: {}, pt: {}, halo: {}, lab: {} };
      var cx = W / 2, cy = W / 2, margin = W < 420 ? 76 : 118, R = Math.max(80, W / 2 - margin), fs = W < 420 ? 12 : 15;
      var svg = S("svg", { viewBox: "0 0 " + W + " " + W, role: "group", "aria-label": o.aria || "Mapa de áreas" }, svgBox);
      function pt(i, f) { var a = -Math.PI / 2 + 2 * Math.PI * i / n; return [cx + R * f * Math.cos(a), cy + R * f * Math.sin(a)]; }
      function pts(f) { return it.map(function (_, i) { var p = pt(i, f(i)); return fmt(p[0]) + "," + fmt(p[1]); }).join(" "); }
      [5.5, 8.5, 10.5, 12].forEach(function (r, k) { S("polygon", { points: pts(function () { return frac(r); }), fill: k === 3 ? (c.ring || "none") : "none", stroke: c.grid, "stroke-width": k === 3 ? 1.6 : 1 }, svg); });
      it.forEach(function (_, i) { var p = pt(i, 1); S("line", { x1: cx, y1: cy, x2: fmt(p[0]), y2: fmt(p[1]), stroke: c.grid, "stroke-width": 1 }, svg); });
      (W < 420 ? [] : [["En construcción", 8.5], ["Fuerte", 10.5], ["Superpoder", 12]]).forEach(function (z) {
        var t = S("text", { x: cx + 5, y: fmt(cy - R * frac(z[1]) + 13), "font-size": 11, fill: c.mute, "paint-order": "stroke", stroke: c.bg || "none", "stroke-width": c.bg ? 3 : 0 }, svg); t.textContent = z[0];
      });
      if (hasPre) ref.pre = S("polygon", { points: pts(function (i) { return frac(typeof it[i].pre === "number" ? it[i].pre : 3); }), fill: "none", stroke: c.pre, "stroke-width": 2.4, "stroke-linejoin": "round", "stroke-dasharray": "7 5" }, svg);
      ref.now = S("polygon", { fill: c.nowFill, stroke: c.now, "stroke-width": 3, "stroke-linejoin": "round" }, svg);
      // tramos del antes al después, con el color de lo que pasó
      it.forEach(function (x, i) {
        if (!hasPre || typeof x.pre !== "number" || x.pre === x.now) return;
        ref.tr[x.id] = S("line", { stroke: col[x.label] || c.same, "stroke-width": 6, "stroke-linecap": "round", opacity: .95 }, svg);
      });
      // puntas: marca, halo de selección, etiqueta y zona de toque (≥ 44 px)
      it.forEach(function (x, i) {
        var a = -Math.PI / 2 + 2 * Math.PI * i / n, cos = Math.cos(a), lp = [cx + (R + 20) * cos, cy + (R + 20) * Math.sin(a)];
        var g = S("g", { "class": "pt", tabindex: 0, role: "button", "aria-label": describe(x) + ". Ver su detalle.", "data-id": x.id }, svg); ref.pt[x.id] = g;
        var k = x.label, fill = k ? col[k] : c.now, s = 8;
        var m = S("g", {}, g); ref.marks[x.id] = m;
        S("circle", { r: 24, fill: "transparent" }, m);
        ref.halo[x.id] = S("circle", { r: 17, fill: "none", stroke: c.sel || c.ref, "stroke-width": 3.5, style: "display:none" }, m);
        var shp;
        if (k === "crecio") shp = S("polygon", { points: [[0, -s], [s, s * .8], [-s, s * .8]].join(" ") }, m);
        else if (k === "atencion") shp = S("polygon", { points: [[0, s], [s, -s * .8], [-s, -s * .8]].join(" ") }, m);
        else if (k === "techo") shp = S("polygon", { points: [[0, -s * 1.15], [s * 1.15, 0], [0, s * 1.15], [-s * 1.15, 0]].join(" ") }, m);
        else shp = S("circle", { r: 6.5 }, m);
        shp.setAttribute("fill", fill); shp.setAttribute("stroke", c.bg || "#fff"); shp.setAttribute("stroke-width", 2);
        var anchor = cos > .3 ? "start" : cos < -.3 ? "end" : "middle";
        var t = S("text", { x: fmt(lp[0]), y: fmt(lp[1] + 5), "text-anchor": anchor, "font-size": fs, "font-weight": x.ref ? 700 : 600, fill: x.ref ? c.ref : c.ink }, g); ref.lab[x.id] = t;
        if (x.ref) t.setAttribute("text-decoration", "underline");
        t.textContent = (x.icon ? x.icon + " " : "") + (SHORT[x.id] || x.id);
        S("rect", { x: fmt(anchor === "start" ? lp[0] - 4 : anchor === "end" ? lp[0] - 118 : lp[0] - 59), y: fmt(lp[1] - 18), width: 122, height: 34, fill: "transparent" }, g);
        function go() { choose(x.id, true); }
        g.addEventListener("click", go);
        g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
        ref.geo = ref.geo || {}; ref.geo[x.id] = { pre: typeof x.pre === "number" ? pt(i, frac(x.pre)) : null, now: pt(i, frac(x.now)) };
      });
      place(1); view();
    }
    // posición de las marcas y del polígono de hoy según el avance t (0 = inicio, 1 = ahora)
    function place(t) {
      var arr = [];
      it.forEach(function (x, i) {
        var g = ref.geo[x.id], a = g.pre || g.now, b = g.now, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        arr.push(fmt(p[0]) + "," + fmt(p[1]));
        ref.marks[x.id].setAttribute("transform", "translate(" + fmt(p[0]) + "," + fmt(p[1]) + ")");
        if (ref.tr[x.id]) { ref.tr[x.id].setAttribute("x1", fmt(a[0])); ref.tr[x.id].setAttribute("y1", fmt(a[1])); ref.tr[x.id].setAttribute("x2", fmt(p[0])); ref.tr[x.id].setAttribute("y2", fmt(p[1])); }
      });
      ref.now.setAttribute("points", arr.join(" "));
    }
    function view() {
      it.forEach(function (x) {
        var off = st.flt && !inGroup(st.flt, x.id), sel = st.sel === x.id;
        ref.pt[x.id].style.opacity = off ? .2 : 1;
        ref.halo[x.id].style.display = sel ? "block" : "none";
        ref.lab[x.id].setAttribute("font-weight", sel ? 800 : (x.ref ? 700 : 600));
        ref.pt[x.id].setAttribute("aria-current", sel ? "true" : "false");
      });
      Object.keys(ref.tr).forEach(function (id) { ref.tr[id].style.opacity = st.flt && !inGroup(st.flt, id) ? .12 : .95; });
      panel.querySelectorAll(".lgh").forEach(function (b) { b.setAttribute("aria-pressed", st.flt === b.getAttribute("data-k") ? "true" : "false"); });
      panel.querySelectorAll(".nm").forEach(function (b) { b.setAttribute("aria-current", st.sel === b.getAttribute("data-id") ? "true" : "false"); });
    }

    /* ---------- leyenda ---------- */
    function buildPanel() {
      panel.textContent = "";
      panel.appendChild(H("h4", null, "Cómo leer el mapa"));
      var keys = H("div", "keys");
      function key(html, text) { var s = H("span"); s.innerHTML = html; s.appendChild(document.createTextNode(text)); keys.appendChild(s); }
      if (hasPre) key('<i style="display:inline-block;width:26px;border-top:3px dashed ' + c.pre + '"></i>', (o.labels && o.labels.pre) || "Al inicio");
      key('<i style="display:inline-block;width:26px;border-top:4px solid ' + c.now + '"></i>', hasPre ? ((o.labels && o.labels.now) || "Ahora") : ((o.labels && o.labels.now) || "Resultado"));
      panel.appendChild(keys);
      panel.appendChild(H("h4", null, hasPre ? "Qué pasó en cada área" : "Para mirar primero"));
      groups.forEach(function (g) {
        var box = H("div", "lgg"); box.style.setProperty("--c", col[g.k]);
        var head = H("button", "lgh"); head.type = "button"; head.setAttribute("data-k", g.k); head.setAttribute("aria-pressed", "false");
        head.appendChild(H("span", "sy", SYM[g.k])); head.appendChild(H("span", null, g.name)); head.appendChild(H("span", "ct", String(g.list.length)));
        head.setAttribute("aria-label", g.name + ", " + g.list.length + (g.list.length === 1 ? " área" : " áreas") + ". Tocar para resaltar en el mapa.");
        head.addEventListener("click", function () { stopPlay(); st.flt = st.flt === g.k ? null : g.k; cap.textContent = st.flt ? g.name + ": " + g.list.map(function (x) { return SHORT[x.id]; }).join(", ") : ""; view(); });
        head.addEventListener("mouseenter", function () { if (!st.playing && !st.flt) { st.tmp = true; st.flt = g.k; view(); } });
        head.addEventListener("mouseleave", function () { if (st.tmp) { st.tmp = false; st.flt = null; view(); } });
        head.addEventListener("click", function () { st.tmp = false; });
        box.appendChild(head);
        var ln = H("div", "lgn");
        g.list.forEach(function (x) {
          var b = H("button", "nm", (x.icon ? x.icon + " " : "") + SHORT[x.id]); b.type = "button"; b.setAttribute("data-id", x.id);
          b.addEventListener("click", function () { choose(x.id, true); }); ln.appendChild(b);
        });
        box.appendChild(ln); panel.appendChild(box);
      });
      panel.appendChild(H("p", "hint", "Toca un área, en el mapa o aquí, para ir a su detalle en la lista."));
    }

    function choose(id, notify) { stopPlay(); st.sel = id; view(); if (notify && o.onSelect) o.onSelect(id); }

    /* ---------- repetición animada del avance ---------- */
    function stopPlay() { st.timers.forEach(clearTimeout); st.timers = []; if (st.raf) cancelAnimationFrame(st.raf); st.raf = 0; if (st.playing) { st.playing = false; place(1); Object.keys(ref.tr).forEach(function (id) { ref.tr[id].style.display = ""; }); if (play) play.textContent = "▶ Ver el avance"; } }
    function later(fn, ms) { st.timers.push(setTimeout(fn, ms)); }
    function replay() {
      if (!hasPre) return;
      stopPlay(); st.sel = null; st.flt = null;
      var seq = groups.filter(function (g) { return g.k !== "ref"; });
      function finish() { st.playing = false; st.flt = null; play.textContent = "↻ Ver otra vez"; cap.innerHTML = ""; var b = H("b", null, "Listo. "); cap.appendChild(b); cap.appendChild(document.createTextNode("Toca un área para ver su plan.")); place(1); view(); }
      if (reduce) { st.playing = true; finish(); return; }
      st.playing = true; play.textContent = "■ Detener"; place(0); view();
      Object.keys(ref.tr).forEach(function (id) { ref.tr[id].style.display = "none"; });
      cap.textContent = (o.labels && o.labels.pre ? o.labels.pre : "Al inicio") + ": así empezó."; var t0 = null;
      later(function () {
        cap.textContent = "Y ahora, el cambio…";
        function step(ts) {
          if (t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / 1700); place(ease(p));
          if (p < 1) st.raf = requestAnimationFrame(step); else after();
        }
        st.raf = requestAnimationFrame(step);
      }, 1100);
      function after() {
        Object.keys(ref.tr).forEach(function (id) { ref.tr[id].style.display = ""; });
        var i = 0;
        (function next() {
          if (i >= seq.length) { finish(); return; }
          var g = seq[i++]; st.flt = g.k; view();
          cap.textContent = g.name + ": " + g.list.map(function (x) { return SHORT[x.id]; }).join(", ");
          later(next, 1500);
        })();
      }
    }
    if (play) play.addEventListener("click", function () { if (st.playing) { stopPlay(); st.flt = null; cap.textContent = ""; view(); } else replay(); });

    buildPanel(); draw();
    // el gráfico se redibuja si cambia el ancho (giro de pantalla, pestañas ocultas al dibujar)
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { var w = Math.round(svgBox.clientWidth); if (w && Math.abs(w - size) > 24 && !st.playing) { var s0 = st.sel; draw(); st.sel = s0; view(); } });
      ro.observe(svgBox);
    }
    var ctrl = {
      select: function (id, notify) { choose(id, !!notify); },
      filter: function (k) { stopPlay(); st.flt = k || null; view(); },
      replay: replay
    };
    return ctrl;
  }
  root.FMRA_RADAR = { render: render, items: items, SHORT: SHORT };
})(window);
