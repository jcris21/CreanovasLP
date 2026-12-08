/* Mapa radial de las 10 áreas (3 a 12 puntos), con el antes y el después en el mismo gráfico.
   Cada punta dice qué pasó: ▲ creció, ● estable, ▼ para conversar, ◆ en su máximo. Las áreas por reforzar llevan la etiqueta subrayada.
   FMRA_RADAR.items(D, F, nowDims, preDims?) arma los datos con la regla determinista de FMRA.compare.
   FMRA_RADAR.render(host, { items, colors, names, labels, aria }) dibuja. */
(function (root) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var SHORT = { autoeficacia: "Confianza", error: "Errores", valentia: "Hablar", creatividad: "Ideas", liderazgo: "Equipo", emprendedor: "Escuchar", perseverancia: "Constancia", identidad: "Identidad", proposito: "Impacto", curiosidad: "Curiosidad" };
  var NAMES_ADULT = { up: "Creció", same: "Estable", down: "Para conversar", top: "En su máximo", ref: "Para reforzar" };
  function S(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function frac(raw) { return (Math.max(3, Math.min(12, raw)) - 3) / 9; }
  function fmt(v) { return v.toFixed(1); }

  function items(D, F, nowDims, preDims) {
    var cmp = preDims ? F.compare({ dims: preDims }, { dims: nowDims }) : null, by = {};
    if (cmp) cmp.dims.forEach(function (x) { by[x.id] = x; });
    return D.DIMENSIONS.map(function (d) {
      var st = F.stateOf(nowDims[d.id]);
      return { id: d.id, icon: d.icon, now: nowDims[d.id], pre: preDims ? preDims[d.id] : undefined, label: by[d.id] ? by[d.id].label : null, delta: by[d.id] ? by[d.id].delta : 0, ref: st === "ent" || st === "con" };
    });
  }

  function render(host, o) {
    var c = o.colors, nm = o.names || NAMES_ADULT, it = o.items, n = it.length, cx = 200, cy = 200, R = 98;
    var hasPre = it.some(function (i) { return typeof i.pre === "number"; });
    host.textContent = "";
    var wrap = document.createElement("div"); wrap.className = "radar";
    var svg = S("svg", { viewBox: "0 0 400 400", role: "img", "aria-label": o.aria || "Mapa de áreas" }, wrap);
    svg.style.cssText = "width:100%;max-width:440px;display:block;margin:0 auto;height:auto";
    function pt(i, f) { var a = -Math.PI / 2 + 2 * Math.PI * i / n; return [cx + R * f * Math.cos(a), cy + R * f * Math.sin(a)]; }
    function poly(f) { return it.map(function (_, i) { var p = pt(i, f); return fmt(p[0]) + "," + fmt(p[1]); }).join(" "); }
    [5.5, 8.5, 10.5, 12].forEach(function (r, k) { S("polygon", { points: poly(frac(r)), fill: "none", stroke: c.grid, "stroke-width": k === 3 ? 1.5 : 1 }, svg); });
    it.forEach(function (_, i) { var p = pt(i, 1); S("line", { x1: cx, y1: cy, x2: fmt(p[0]), y2: fmt(p[1]), stroke: c.grid, "stroke-width": 1 }, svg); });
    [["En construcción", 8.5], ["Fuerte", 10.5], ["Superpoder", 12]].forEach(function (z) {
      var t = S("text", { x: cx + 4, y: fmt(cy - R * frac(z[1]) + 11), "font-size": 8.5, fill: c.mute, "paint-order": "stroke", stroke: c.bg || "none", "stroke-width": c.bg ? 3 : 0 }, svg); t.textContent = z[0];
    });
    function line(key, stroke, fill, dash) {
      var pts = it.map(function (x, i) { return pt(i, frac(typeof x[key] === "number" ? x[key] : 3)); });
      S("polygon", { points: pts.map(function (p) { return fmt(p[0]) + "," + fmt(p[1]); }).join(" "), fill: fill, stroke: stroke, "stroke-width": 2.2, "stroke-linejoin": "round", "stroke-dasharray": dash || "" }, svg);
    }
    if (hasPre) line("pre", c.pre, "none", "6 4");
    line("now", c.now, c.nowFill);
    var col = { crecio: c.up, estable: c.same, atencion: c.down, techo: c.top };
    // 1) tramo antes → después de cada área, con el color de lo que pasó
    if (hasPre) it.forEach(function (x, i) {
      if (typeof x.pre !== "number" || x.pre === x.now) return;
      var a = pt(i, frac(x.pre)), b = pt(i, frac(x.now));
      S("line", { x1: fmt(a[0]), y1: fmt(a[1]), x2: fmt(b[0]), y2: fmt(b[1]), stroke: col[x.label] || c.same, "stroke-width": 5, "stroke-linecap": "round", opacity: .95 }, svg);
    });
    // 2) marca en el punto de hoy: forma distinta para cada resultado (no depende solo del color)
    it.forEach(function (x, i) {
      var p = pt(i, frac(x.now)), x0 = p[0], y0 = p[1], k = x.label, fill = k ? col[k] : c.now, s = 6.5, shp;
      var ring = { stroke: c.bg || "#fff", "stroke-width": 1.6, fill: fill };
      if (k === "crecio") shp = S("polygon", { points: [[x0, y0 - s], [x0 + s, y0 + s * .8], [x0 - s, y0 + s * .8]].map(function (q) { return fmt(q[0]) + "," + fmt(q[1]); }).join(" ") }, svg);
      else if (k === "atencion") shp = S("polygon", { points: [[x0, y0 + s], [x0 + s, y0 - s * .8], [x0 - s, y0 - s * .8]].map(function (q) { return fmt(q[0]) + "," + fmt(q[1]); }).join(" ") }, svg);
      else if (k === "techo") shp = S("polygon", { points: [[x0, y0 - s * 1.1], [x0 + s * 1.1, y0], [x0, y0 + s * 1.1], [x0 - s * 1.1, y0]].map(function (q) { return fmt(q[0]) + "," + fmt(q[1]); }).join(" ") }, svg);
      else shp = S("circle", { cx: fmt(x0), cy: fmt(y0), r: 5 }, svg);
      for (var a in ring) shp.setAttribute(a, ring[a]);
    });
    // 3) etiquetas; las áreas por reforzar van subrayadas y en color de aviso
    it.forEach(function (x, i) {
      var a = -Math.PI / 2 + 2 * Math.PI * i / n, px = cx + (R + 14) * Math.cos(a), py = cy + (R + 14) * Math.sin(a), cs = Math.cos(a);
      var t = S("text", { x: fmt(px), y: fmt(py + 4), "text-anchor": cs > 0.3 ? "start" : cs < -0.3 ? "end" : "middle", "font-size": 13, "font-weight": x.ref ? 700 : 600, fill: x.ref ? c.ref : c.ink }, svg);
      if (x.ref) t.setAttribute("text-decoration", "underline");
      t.textContent = (x.icon ? x.icon + " " : "") + (SHORT[x.id] || x.id);
    });

    // leyenda
    var lg = document.createElement("div"); lg.style.cssText = "display:flex;gap:6px 16px;justify-content:center;flex-wrap:wrap;font-size:13px;margin-top:8px;color:" + c.mute; lg.className = "radar-legend";
    function key(sym, color, text) { var s = document.createElement("span"); s.style.cssText = "display:inline-flex;align-items:center;gap:6px"; var b = document.createElement("b"); b.textContent = sym; b.style.cssText = "color:" + color + ";font-size:15px;line-height:1"; b.setAttribute("aria-hidden", "true"); s.appendChild(b); s.appendChild(document.createTextNode(text)); lg.appendChild(s); }
    function dash(color, text) { var s = document.createElement("span"); s.style.cssText = "display:inline-flex;align-items:center;gap:6px"; var b = document.createElement("i"); b.style.cssText = "display:inline-block;width:20px;border-top:3px dashed " + color; s.appendChild(b); s.appendChild(document.createTextNode(text)); lg.appendChild(s); }
    if (hasPre) { dash(c.pre, (o.labels && o.labels.pre) || "Al inicio"); }
    var sol = document.createElement("span"); sol.style.cssText = "display:inline-flex;align-items:center;gap:6px"; var sb = document.createElement("i"); sb.style.cssText = "display:inline-block;width:20px;border-top:3px solid " + c.now; sol.appendChild(sb); sol.appendChild(document.createTextNode((o.labels && o.labels.now) || "Ahora")); lg.appendChild(sol);
    if (hasPre) { key("▲", c.up, nm.up); key("●", c.same, nm.same); key("▼", c.down, nm.down); if (it.some(function (x) { return x.label === "techo"; })) key("◆", c.top, nm.top); }
    var rf = document.createElement("span"); rf.style.cssText = "color:" + c.ref + ";text-decoration:underline;font-weight:600"; rf.textContent = nm.ref; lg.appendChild(rf);
    wrap.appendChild(lg);

    // resumen en texto de qué área quedó en cada grupo (también para lectores de pantalla)
    var parts = [];
    function group(label, arr, sym, color) { if (!arr.length) return; var p = document.createElement("p"); p.style.cssText = "margin:6px 0 0;font-size:13.5px;text-align:center;color:" + c.ink; var b = document.createElement("b"); b.style.color = color; b.textContent = sym + " " + label + ": "; p.appendChild(b); p.appendChild(document.createTextNode(arr.map(function (x) { return (SHORT[x.id] || x.id) + (x.delta ? " (" + (x.delta > 0 ? "+" : "−") + Math.abs(x.delta) + ")" : ""); }).join(", "))); wrap.appendChild(p); parts.push(label + ": " + arr.map(function (x) { return SHORT[x.id]; }).join(", ")); }
    if (hasPre) {
      group(nm.up, it.filter(function (x) { return x.label === "crecio"; }), "▲", c.up);
      group(nm.down, it.filter(function (x) { return x.label === "atencion"; }), "▼", c.down);
      group(nm.same, it.filter(function (x) { return x.label === "estable"; }), "●", c.same);
      group(nm.top, it.filter(function (x) { return x.label === "techo"; }), "◆", c.top);
    }
    group(nm.ref, it.filter(function (x) { return x.ref; }), "↗", c.ref);
    svg.setAttribute("aria-label", (o.aria || "Mapa de áreas") + (parts.length ? ". " + parts.join(". ") : ""));
    host.appendChild(wrap);
    return wrap;
  }
  root.FMRA_RADAR = { render: render, items: items };
})(window);
