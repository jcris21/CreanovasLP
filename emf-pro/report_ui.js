/* Bloques del reporte compartidos por la vista de la hija o hijo (index.html) y la del adulto (familia.html):
   - cards: lista detallada, una tarjeta colapsable por área con su plan (todas las áreas, las de reforzar primero).
   - calendar: calendario semanal sugerido con seguimiento, según las áreas elegidas.
   - prompt: texto listo para pegar en un asistente de IA, con los resultados y el contexto del curso.
   - live: apartado de Creanovas in live.
   Todo se calcula en el navegador con las reglas de FMRA y los textos de retos.js. No envía nada. */
(function (root) {
  "use strict";
  var F = root.FMRA, D = root.FMRA_DATA, R = root.FMRA_RETOS, CFG = root.FMRA_CONFIG || {};
  var SHORT = root.FMRA_RADAR ? root.FMRA_RADAR.SHORT : {};
  var CHIP = { crecio: "Creció", estable: "Estable", atencion: "Para conversar", techo: "En su máximo" };
  var ZONE_SIZE = [3, 3, 2, 2];
  var DAYS = [["Lun", "Minireto 1"], ["Mié", "Minireto 2"], ["Vie", "Minireto 3"]];
  var CSS = [
    ".rp{--rp-ink:#1B1533;--rp-mute:#5B5280;--rp-line:#E1DBF5;--rp-card:#fff;--rp-soft:#EEE9FC;--rp-acc:#4B3BA8;--rp-acc-ink:#fff;--rp-ref:#B45309;--rp-up:#0F766E;--rp-down:#B45309;color:var(--rp-ink)}",
    ".rp button,.rp input,.rp textarea{font:inherit;color:inherit}.rp button:focus-visible,.rp input:focus-visible,.rp textarea:focus-visible,.rp a:focus-visible{outline:3px solid var(--rp-acc);outline-offset:2px}",
    ".rp h3.rp-h{font:700 20px 'Baloo 2',Inter,sans-serif;margin:30px 0 4px}.rp .rp-sub{margin:0 0 14px;color:var(--rp-mute);font-size:14.5px}",
    ".dc{border:1px solid var(--rp-line);background:var(--rp-card);border-radius:16px;margin:0 0 10px;transition:box-shadow .2s,border-color .2s}",
    ".dc.pinned{border-color:var(--rp-acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--rp-acc) 28%,transparent)}",
    ".dc.ref{border-left:6px solid var(--rp-ref)}",
    ".dc-row{display:flex;align-items:center;gap:8px}",
    ".dc-t{all:unset;box-sizing:border-box;flex:1;min-width:0;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:14px 16px;cursor:pointer;border-radius:16px}",
    ".dc-t:focus-visible{outline:3px solid var(--rp-acc);outline-offset:-3px}",
    ".dc .pin{font-size:20px;line-height:1;animation:rp-pop .5s ease}@keyframes rp-pop{0%{transform:scale(.3) translateY(-8px)}70%{transform:scale(1.25)}100%{transform:none}}",
    ".dc .ic{font-size:22px}.dc .nm{font-weight:700;font-size:16.5px}.dc .chips{display:flex;gap:6px;flex-wrap:wrap}",
    ".dc .chip{font-size:12.5px;font-weight:700;padding:3px 10px;border-radius:999px;background:var(--rp-soft);color:var(--rp-acc)}",
    ".dc .chip.crecio{background:color-mix(in srgb,var(--rp-up) 18%,transparent);color:var(--rp-up)}.dc .chip.atencion,.dc .chip.ref{background:color-mix(in srgb,var(--rp-ref) 18%,transparent);color:var(--rp-ref)}",
    ".dc .car{margin-left:auto;font-size:18px;transition:transform .2s;color:var(--rp-mute)}.dc-t[aria-expanded=true] .car{transform:rotate(180deg)}",
    ".dc-sel{display:flex;align-items:center;gap:8px;padding:0 14px 0 0;font-size:13.5px;color:var(--rp-mute);cursor:pointer;white-space:nowrap}",
    ".dc-sel input{width:20px;height:20px;accent-color:var(--rp-acc)}",
    ".dc-mt{padding:0 16px 12px}.mt{position:relative;display:flex;height:12px;border-radius:7px;overflow:hidden}.mt i{flex:1;border-right:2px solid var(--rp-card)}.mt i:last-child{border-right:0}",
    ".mt .z0{background:#F3DDE0}.mt .z1{background:#FBEBC8}.mt .z2{background:#D9EFD9}.mt .z3{background:#C9E8E2}",
    ".mtw{position:relative}.mk{position:absolute;top:50%;width:16px;height:16px;border-radius:50%;transform:translate(-50%,-50%);border:3px solid var(--rp-ink)}.mk.pre{background:var(--rp-card)}.mk.now{background:var(--rp-ink);border-color:var(--rp-card);box-shadow:0 0 0 2px var(--rp-ink)}",
    ".mlg{display:flex;gap:18px;flex-wrap:wrap;margin-top:8px;font-size:13px;font-weight:600;color:var(--rp-ink)}.mlk{display:inline-flex;align-items:center;gap:7px}.mlk .mk{position:static;display:inline-block;transform:none;flex:none}",
    ".mtl{display:flex;justify-content:space-between;font-size:11.5px;color:var(--rp-mute);margin-top:4px}",
    ".dc-b{padding:2px 18px 18px;border-top:1px dashed var(--rp-line);margin:0 0 0}.dc-b p{margin:10px 0 0}.dc-b .small{font-size:14px;color:var(--rp-mute)}",
    ".dc-b dl{margin:12px 0 0;display:grid;grid-template-columns:auto 1fr;gap:6px 14px}.dc-b dt{font-weight:700;color:var(--rp-acc);text-transform:uppercase;font-size:12px;letter-spacing:.06em;padding-top:3px}.dc-b dd{margin:0}",
    ".dc-b h4{margin:16px 0 6px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--rp-mute)}.dc-b ul,.dc-b ol{margin:0;padding-left:22px}.dc-b li{margin:4px 0}",
    ".dc-b .tagp{display:inline-block;font-size:12.5px;font-weight:700;padding:3px 10px;border-radius:999px;background:var(--rp-soft);color:var(--rp-acc)}",
    ".dc-b .les{background:var(--rp-soft);border-radius:10px;padding:8px 12px;font-size:14px}",
    ".rp-tools{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.rp-btn{border:1.5px solid var(--rp-acc);background:transparent;color:var(--rp-acc);border-radius:999px;padding:8px 16px;font-weight:700;font-size:14px;cursor:pointer;text-decoration:none;display:inline-block}",
    ".rp-btn:hover{background:var(--rp-soft)}.rp-btn.solid{background:var(--rp-acc);color:var(--rp-acc-ink)}",
    /* calendario */
    ".cal{display:grid;gap:14px}.wk{border:1px solid var(--rp-line);border-radius:16px;background:var(--rp-card);overflow:hidden}",
    ".wk-h{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 16px;background:var(--rp-soft);font-weight:700}.wk-h .dt{font-weight:500;color:var(--rp-mute);font-size:13.5px}.wk-h .pg{margin-left:auto;font-size:13px;color:var(--rp-mute);font-weight:600}",
    ".wk ul{list-style:none;margin:0;padding:6px 8px 10px}.wk li{display:grid;grid-template-columns:44px 1fr;gap:6px 10px;padding:8px;border-radius:10px;align-items:start}.wk li:hover{background:var(--rp-soft)}",
    ".wk .dy{font-weight:800;font-size:13px;color:var(--rp-acc);padding-top:2px}.wk label{display:flex;gap:10px;align-items:flex-start;cursor:pointer}.wk label input{margin-top:3px;width:20px;height:20px;flex:none;accent-color:var(--rp-acc)}",
    ".wk .tk b{display:block;font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:var(--rp-mute)}.wk .done .tx{text-decoration:line-through;opacity:.6}",
    ".wk .fb{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.wk .fb button{border:1.5px solid var(--rp-line);background:transparent;border-radius:999px;padding:6px 12px;cursor:pointer;font-size:13.5px}.wk .fb button[aria-pressed=true]{background:var(--rp-acc);color:var(--rp-acc-ink);border-color:var(--rp-acc)}",
    ".rp-empty{border:1.5px dashed var(--rp-line);border-radius:14px;padding:16px;color:var(--rp-mute)}",
    /* prompt */
    ".ai textarea{width:100%;min-height:230px;max-height:420px;resize:vertical;background:var(--rp-card);border:1.5px solid var(--rp-line);border-radius:14px;padding:14px;font-size:13.5px;line-height:1.5;font-family:ui-monospace,Menlo,Consolas,monospace}",
    ".ai .row{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 0}.ai .ok{font-size:14px;font-weight:700;color:var(--rp-up);margin-top:8px;min-height:20px}",
    /* Creanovas in live: colores propios para que destaque en cualquier tema */
    ".live{margin-top:34px;border-radius:22px;padding:26px 24px;background:linear-gradient(135deg,#0B1F3F 0%,#0E4A5C 100%);color:#F2FFFA;box-shadow:0 14px 36px rgba(11,31,63,.35);border:2px solid #C6F432}",
    ".live .tag{display:inline-block;background:#C6F432;color:#10230A;font-weight:800;font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;padding:4px 12px;border-radius:999px}",
    ".live h3{font:800 28px 'Baloo 2',Inter,sans-serif;margin:12px 0 6px;color:#fff;line-height:1.15}.live h3 em{font-style:normal;color:#C6F432}",
    ".live p{margin:8px 0;line-height:1.6;color:#DDF5EE}.live .lv-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin:16px 0}",
    ".live .lv-c{background:rgba(255,255,255,.08);border:1px solid rgba(198,244,50,.45);border-radius:14px;padding:12px 14px}.live .lv-c b{display:block;font-size:16px;color:#fff}.live .lv-c span{font-size:13.5px;color:#C6F432;font-weight:700}",
    ".live .lv-f{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.live .lv-f span{background:rgba(255,255,255,.1);border-radius:999px;padding:6px 12px;font-size:13.5px;color:#fff}",
    ".live .lv-cta{display:inline-flex;align-items:center;gap:8px;background:#C6F432;color:#10230A;font:800 16px 'Baloo 2',Inter,sans-serif;text-decoration:none;padding:13px 24px;border-radius:999px;margin-top:6px;box-shadow:0 6px 18px rgba(198,244,50,.35)}",
    ".live .lv-cta:hover{transform:translateY(-1px)}.live .lv-promo{font-size:13.5px;color:#C6F432;font-weight:700;margin:8px 0 0}",
    "@media(max-width:560px){.dc-row{flex-wrap:wrap}.dc-sel{padding:0 16px 10px}.wk li{grid-template-columns:38px 1fr}.live{padding:20px 16px}.live h3{font-size:24px}}",
    "@media(prefers-reduced-motion:reduce){.dc .pin{animation:none}.dc .car{transition:none}}",
    "@media print{.rp-tools,.dc-sel,.ai .row,.live .lv-cta{display:none!important}.dc-b[hidden]{display:block!important}}"
  ].join("");

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function style(theme) {
    if (!document.getElementById("rp-css")) { var s = document.createElement("style"); s.id = "rp-css"; s.textContent = CSS; document.head.appendChild(s); }
  }
  function theme(node, t) {
    var m = { ink: "--rp-ink", mute: "--rp-mute", line: "--rp-line", card: "--rp-card", soft: "--rp-soft", acc: "--rp-acc", accInk: "--rp-acc-ink", ref: "--rp-ref", up: "--rp-up", down: "--rp-down" };
    for (var k in m) if (t && t[k]) node.style.setProperty(m[k], t[k]);
  }
  function box(host, t) { style(); host.textContent = ""; var b = el("div", "rp"); theme(b, t); host.appendChild(b); return b; }
  function markerLeft(raw) {
    var z = F.stateOf(raw), zi = { ent: 0, con: 1, fue: 2, sup: 3 }[z], start = [3, 6, 9, 11][zi];
    return (zi * 25 + ((raw - start + 0.5) / ZONE_SIZE[zi]) * 25).toFixed(1) + "%";
  }
  function gen(t, g) { return F.gen(t, g || "f"); }
  function reducedMotion() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }

  /* Orden de prioridad: primero las áreas por reforzar (de menor a mayor puntaje), después las fuertes (de menor a mayor). */
  function priority(dims) {
    return D.DIMENSIONS.map(function (d, i) { var st = dims[d.id].state; return { id: d.id, raw: dims[d.id].raw, ref: st === "ent" || st === "con", i: i }; })
      .sort(function (a, b) { return (b.ref - a.ref) || (a.raw - b.raw) || (a.i - b.i); }).map(function (x) { return x.id; });
  }
  function defaultSelection(ctx) {
    var pr = priority(ctx.dims), refs = pr.filter(function (id) { var s = ctx.dims[id].state; return s === "ent" || s === "con"; });
    return (refs.length ? refs : pr).slice(0, refs.length ? 3 : 1);
  }
  function planOf(ctx, id) { return R.next(F, D, ctx.dims, ctx.cmp || null, ctx.age || "10-12", id); }

  /* ---------- tarjetas por área ---------- */
  function cards(host, ctx, o) {
    o = o || {};
    var kid = ctx.audience === "kid", out = box(host, ctx.theme), order = priority(ctx.dims), refs = order.filter(function (id) { var s = ctx.dims[id].state; return s === "ent" || s === "con"; });
    var cmpBy = {}; if (ctx.cmp) ctx.cmp.dims.forEach(function (x) { cmpBy[x.id] = x; });
    var sel = o.selected ? o.selected.slice() : defaultSelection(ctx), api = {}, els = {};
    out.appendChild(el("h3", "rp-h", kid ? "Tus áreas, una por una" : "Lista detallada y plan por área"));
    out.appendChild(el("p", "rp-sub", refs.length > 1
      ? (kid ? "Hay " + refs.length + " áreas para entrenar. Abre la que quieras y elige un miniretos." : "Hay " + refs.length + " áreas para reforzar. Se muestran primero. Abran cada tarjeta para ver su plan" + (o.selectable ? " y marquen las que quieran trabajar en el calendario." : "."))
      : (kid ? "Toca cada área para ver tus miniretos." : "Abran cada tarjeta para ver su plan.")));
    if (order.length > 3) {
      var tools = el("div", "rp-tools");
      var ba = el("button", "rp-btn", "Abrir todas"), bc = el("button", "rp-btn", "Cerrar todas"); ba.type = bc.type = "button";
      ba.addEventListener("click", function () { order.forEach(function (id) { open(id, true); }); }); bc.addEventListener("click", function () { order.forEach(function (id) { open(id, false); }); });
      tools.appendChild(ba); tools.appendChild(bc); out.appendChild(tools);
    }
    function open(id, on) { var c = els[id]; c.btn.setAttribute("aria-expanded", on ? "true" : "false"); c.body.hidden = !on; }
    function pin(id) { order.forEach(function (k) { els[k].card.classList.toggle("pinned", k === id); els[k].pin.hidden = k !== id; }); }

    order.forEach(function (id) {
      var d = F.dimById(id), st = ctx.dims[id].state, nowRaw = ctx.dims[id].raw, isRef = st === "ent" || st === "con", pl = planOf(ctx, id);
      var card = el("article", "dc" + (isRef ? " ref" : "")); card.id = "dc-" + id; card.setAttribute("data-id", id);
      var row = el("div", "dc-row"); card.appendChild(row);
      var btn = el("button", "dc-t"); btn.type = "button"; btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "dcb-" + id);
      var pn = el("span", "pin", "📍"); pn.hidden = true; pn.setAttribute("aria-label", "Área elegida en el mapa");
      btn.appendChild(pn); btn.appendChild(el("span", "ic", d.icon)); btn.appendChild(el("span", "nm", kid ? d.child : d.fam));
      var chips = el("span", "chips"); chips.appendChild(el("span", "chip", D.STATES[st].name));
      if (cmpBy[id] && cmpBy[id].label !== "estable") chips.appendChild(el("span", "chip " + cmpBy[id].label, CHIP[cmpBy[id].label]));
      if (isRef) chips.appendChild(el("span", "chip ref", kid ? "Para entrenar" : "Para reforzar"));
      btn.appendChild(chips); btn.appendChild(el("span", "car", "▾")); row.appendChild(btn);
      if (o.selectable) {
        var lab = el("label", "dc-sel"), cb = document.createElement("input"); cb.type = "checkbox"; cb.checked = sel.indexOf(id) >= 0; cb.setAttribute("data-id", id);
        lab.appendChild(cb); lab.appendChild(document.createTextNode("En mi calendario"));
        cb.addEventListener("change", function () {
          sel = order.filter(function (k) { return k === id ? cb.checked : sel.indexOf(k) >= 0; });
          if (o.onSelection) o.onSelection(sel.slice());
        });
        row.appendChild(lab);
      }
      // medidor: dónde está hoy (y dónde estaba al inicio)
      var mt = el("div", "dc-mt"), mw = el("div", "mtw"), tr = el("div", "mt"); ["z0", "z1", "z2", "z3"].forEach(function (z) { tr.appendChild(el("i", z)); }); mw.appendChild(tr);
      var desc = "Hoy: " + D.STATES[st].name + ".";
      if (ctx.pre) { var m1 = el("span", "mk pre"); m1.title = "Resultado anterior"; m1.style.left = markerLeft(ctx.pre[id]); mw.appendChild(m1); desc = "Al inicio: " + D.STATES[F.stateOf(ctx.pre[id])].name + ". Ahora: " + D.STATES[st].name + "."; }
      var m2 = el("span", "mk now"); m2.title = "Resultado actual"; m2.style.left = markerLeft(nowRaw); mw.appendChild(m2);
      mw.setAttribute("role", "img"); mw.setAttribute("aria-label", (kid ? d.child : d.fam) + ". " + desc); mt.appendChild(mw);
      var ml = el("div", "mtl"); ["En entrenamiento", "En construcción", "Fuerte", "Superpoder"].forEach(function (z) { ml.appendChild(el("span", null, z)); }); mt.appendChild(ml);
      var lg = el("div", "mlg"); lg.setAttribute("aria-hidden", "true");
      if (ctx.pre) { var k1 = el("span", "mlk"); k1.appendChild(el("i", "mk pre")); k1.appendChild(document.createTextNode("Resultado anterior")); lg.appendChild(k1); }
      var k2 = el("span", "mlk"); k2.appendChild(el("i", "mk now")); k2.appendChild(document.createTextNode("Resultado actual")); lg.appendChild(k2);
      mt.appendChild(lg); card.appendChild(mt);
      // cuerpo: el plan
      var body = el("div", "dc-b"); body.id = "dcb-" + id; body.hidden = true;
      if (kid) {
        body.appendChild(el("p", null, pl.kid.txt));
        var ol = el("ol"); pl.kid.list.forEach(function (r) { ol.appendChild(el("li", null, r)); }); body.appendChild(ol);
        if (pl.kid.les) body.appendChild(el("p", "les", "📘 " + pl.kid.les));
      } else {
        body.appendChild(el("p", null, d.family[st]));
        var tg = el("p"); tg.appendChild(el("span", "tagp", pl.adult.tag)); body.appendChild(tg);
        if (pl.adult.txt) body.appendChild(el("p", null, pl.adult.txt)); else { var q = el("p"); q.appendChild(el("b", null, "Para abrir la conversación: ")); q.appendChild(document.createTextNode(d.conversa)); body.appendChild(q); }
        var dl = el("dl"); [["Qué", pl.adult.qpc.que], ["Por qué", pl.adult.qpc.por], ["Cómo", pl.adult.qpc.como]].forEach(function (z) { dl.appendChild(el("dt", null, z[0])); dl.appendChild(el("dd", null, z[1])); }); body.appendChild(dl);
        body.appendChild(el("h4", null, "Miniretos para elegir (según su edad)"));
        var ul = el("ul"); pl.kid.list.forEach(function (r) { ul.appendChild(el("li", null, r)); }); body.appendChild(ul);
        if (pl.adult.les) body.appendChild(el("p", "les", "📘 " + pl.adult.les));
      }
      card.appendChild(body);
      btn.addEventListener("click", function () {
        var on = btn.getAttribute("aria-expanded") !== "true"; open(id, on);
        if (on) { pin(id); if (o.onFocus) o.onFocus(id); }
      });
      els[id] = { card: card, btn: btn, body: body, pin: pn };
      out.appendChild(card);
    });
    F.genDom(out, ctx.g || "f");

    // desde el mapa: abre la tarjeta, la marca con 📍 y lleva el scroll hasta ella
    api.focus = function (id, scroll) {
      if (!els[id]) return;
      open(id, true); pin(id);
      if (scroll !== false) {
        var c = els[id].card, y = c.getBoundingClientRect().top + window.pageYOffset - 16;
        window.scrollTo({ top: Math.max(0, y), behavior: reducedMotion() ? "auto" : "smooth" });
        setTimeout(function () { try { els[id].btn.focus({ preventScroll: true }); } catch (e) { els[id].btn.focus(); } }, reducedMotion() ? 0 : 450);
      }
    };
    api.selected = function () { return sel.slice(); };
    api.setSelected = function (ids) { sel = ids.slice(); order.forEach(function (id) { var cb = els[id].card.querySelector("input[type=checkbox]"); if (cb) cb.checked = sel.indexOf(id) >= 0; }); };
    api.priority = order;
    return api;
  }

  /* ---------- calendario semanal ---------- */
  function startMonday() { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + (8 - (d.getDay() || 7)) % 7); return d; }
  function fmtDay(d) { try { return new Intl.DateTimeFormat("es-PE", { day: "numeric", month: "short" }).format(d).replace(".", ""); } catch (e) { return d.getDate() + "/" + (d.getMonth() + 1); } }
  function calendar(host, ctx, ids) {
    var out = box(host, ctx.theme), store = lsGet("fmra_plan_" + ctx.key, {}); store.done = store.done || {}; store.fb = store.fb || {};
    var order = priority(ctx.dims); ids = order.filter(function (id) { return ids.indexOf(id) >= 0; });
    out.appendChild(el("h3", "rp-h", "Calendario sugerido"));
    out.appendChild(el("p", "rp-sub", "Una área por semana, de la más urgente a la menos urgente: tres miniretos cortos entre semana y un seguimiento de 10 minutos el domingo. Marquen cada paso al hacerlo; se guarda solo en este dispositivo."));
    if (!ids.length) { out.appendChild(el("div", "rp-empty", "Elige al menos un área con «En mi calendario» para armar las semanas.")); return out; }
    var cal = el("div", "cal"), start = startMonday();
    ids.slice(0, 8).forEach(function (id, wi) {
      var d = F.dimById(id), pl = planOf(ctx, id), w = el("section", "wk"), t0 = new Date(start); t0.setDate(t0.getDate() + wi * 7); var t1 = new Date(t0); t1.setDate(t1.getDate() + 6);
      var h = el("div", "wk-h"); h.appendChild(el("span", null, "Semana " + (wi + 1) + " · " + d.icon + " " + (SHORT[id] || id))); h.appendChild(el("span", "dt", fmtDay(t0) + " al " + fmtDay(t1)));
      var pg = el("span", "pg"); h.appendChild(pg); w.appendChild(h);
      var ul = el("ul"), keys = [];
      function row(day, title, text, key) {
        keys.push(key); var li = el("li", store.done[key] ? "done" : ""), dy = el("span", "dy", day), lab = el("label"), cb = document.createElement("input"); cb.type = "checkbox"; cb.checked = !!store.done[key];
        var tk = el("span", "tk"); tk.appendChild(el("b", null, title)); tk.appendChild(el("span", "tx", text));
        lab.appendChild(cb); lab.appendChild(tk); li.appendChild(dy); li.appendChild(lab);
        cb.addEventListener("change", function () { store.done[key] = cb.checked; li.classList.toggle("done", cb.checked); lsSet("fmra_plan_" + ctx.key, store); count(); });
        ul.appendChild(li); return li;
      }
      DAYS.forEach(function (z, i) { row(z[0], z[1], pl.kid.list[i], id + "-" + i); });
      if (wi > 0) { var prev = ids[wi - 1], pd = F.dimById(prev), pp = planOf(ctx, prev); row("Sáb", "Mantener (5 min)", "Repite el minireto que más te gustó de «" + pd.child + "»: " + pp.kid.list[0], id + "-m"); }
      var fl = row("Dom", "Seguimiento (10 min)", "Conversen sin evaluar: " + d.conversa, id + "-s");
      var fb = el("div", "fb"); fb.setAttribute("role", "group"); fb.setAttribute("aria-label", "Cómo le fue en la semana " + (wi + 1));
      [["😕", "Costó"], ["🙂", "Más o menos"], ["🚀", "Lo logró"]].forEach(function (z) {
        var b = el("button", null, z[0] + " " + z[1]); b.type = "button"; b.setAttribute("aria-pressed", store.fb[id] === z[1] ? "true" : "false");
        b.addEventListener("click", function () { store.fb[id] = store.fb[id] === z[1] ? "" : z[1]; lsSet("fmra_plan_" + ctx.key, store); fb.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b && store.fb[id] ? "true" : "false"); }); });
        fb.appendChild(b);
      });
      fl.querySelector(".tk").appendChild(fb);
      function count() { var n = keys.filter(function (k) { return store.done[k]; }).length; pg.textContent = n + " de " + keys.length + " hechos"; }
      count(); w.appendChild(ul); cal.appendChild(w);
    });
    out.appendChild(cal);
    if (ids.length > 8) out.appendChild(el("p", "rp-sub", "Se muestran las 8 primeras semanas. Cuando terminen, vuelvan a elegir las áreas."));
    F.genDom(out, ctx.g || "f");
    return out;
  }

  /* ---------- prompt para el asistente de IA ---------- */
  function buildPrompt(ctx, ids) {
    var g = ctx.g || "f", age = ctx.age || "10-12", L = [];
    var lv = ctx.level ? ctx.level.name : "", rows = D.DIMENSIONS.map(function (d) {
      var st = ctx.dims[d.id].state, line = "- " + d.fam + " (" + (SHORT[d.id] || d.id) + "): ";
      line += ctx.pre ? "inicio " + ctx.pre[d.id] + " → ahora " + ctx.dims[d.id].raw : "puntaje " + ctx.dims[d.id].raw;
      line += " (" + D.STATES[st].name; var c = ctx.cmp && ctx.cmp.dims.filter(function (x) { return x.id === d.id; })[0]; if (c && c.label !== "estable") line += "; " + CHIP[c.label].toLowerCase(); return line + ")";
    });
    var foco = ids.map(function (id) { var d = F.dimById(id); return d.fam + (R.LES[id] ? " (curso: " + R.LES[id].t + " «" + R.LES[id].n + "»)" : ""); });
    L.push("Actúa como coach de emprendimiento juvenil y orientador familiar: cálido, práctico y concreto.");
    L.push("");
    L.push("CONTEXTO");
    L.push("Soy madre/padre/tutor de mi hija de " + age + " años. Ella participa en el curso online «Hijos que Crean el Futuro» de Creanova (Perú), que entrena la mentalidad emprendedora y creadora con tecnología e impacto social en niñas y niños de 10 a 17 años. El curso se complementa con Creanovas in live: equipos en vivo de 3 a 5 menores de edad similar que aplican lo aprendido, construyen soluciones tecnológicas y se preparan para concursos internacionales.");
    L.push("Ella respondió el cuestionario FMRA (Founder Mindset Readiness Assessment) " + (ctx.pre ? "al inicio y al final del curso" : "al inicio del curso") + ". No es una nota ni un diagnóstico: es una guía para acompañar a mi hija.");
    L.push("");
    L.push("RESULTADOS (puntaje por área de 3 a 12: 3-5 En entrenamiento, 6-8 En construcción, 9-10 Fuerte, 11-12 Superpoder)");
    if (lv) L.push("Nivel general: " + lv);
    L.push.apply(L, rows);
    L.push("");
    L.push("ÁREAS QUE QUIERO TRABAJAR PRIMERO: " + (foco.length ? foco.join("; ") : "las que tú veas más útiles"));
    L.push("");
    L.push("LO QUE NECESITO");
    L.push("1. Para cada área que quiero trabajar, 5 actividades en casa de 10 a 20 minutos, adecuadas a su edad, con materiales cotidianos.");
    L.push("2. Preguntas para conversar con mi hija sin presionar ni evaluar.");
    L.push("3. Cómo ajustar mi acompañamiento a su edad (" + age + " años): cuándo guiar y cuándo dejar que mi hija lidere.");
    L.push("4. Dos ideas de miniproyectos con tecnología e impacto social que pueda hacer en dos semanas, y cómo se podrían llevar a un equipo de Creanovas in live.");
    L.push("5. Señales observables para saber cada semana si va avanzando.");
    L.push("");
    L.push("REGLAS");
    L.push("- No diagnostiques, no uses etiquetas negativas y no compares a mi hija con otros niños.");
    L.push("- Respeta que los puntajes son una foto de un momento, no un destino.");
    L.push("- Responde en español, con listas cortas y pasos claros.");
    L.push("- Antes de responder, hazme 3 preguntas breves para conocer mejor a mi hija.");
    return gen(L.join("\n"), g);
  }
  var ASSISTANTS = [["ChatGPT", "https://chatgpt.com/"], ["Gemini", "https://gemini.google.com/app"], ["Claude", "https://claude.ai/new"], ["Grok", "https://grok.com/"]];
  function prompt(host, ctx, ids) {
    var out = box(host, ctx.theme), ai = el("div", "ai");
    out.appendChild(el("h3", "rp-h", "Más ideas con tu asistente de IA"));
    out.appendChild(el("p", "rp-sub", "Este texto ya trae sus resultados por área y el contexto del curso. Cópialo y pégalo en el asistente que prefieras para obtener más actividades y acompañamiento. No incluye su nombre ni su correo; puedes añadirlos si quieres."));
    var ta = document.createElement("textarea"); ta.value = buildPrompt(ctx, ids); ta.setAttribute("aria-label", "Texto para copiar al asistente de IA"); ta.spellcheck = false; ai.appendChild(ta);
    var row = el("div", "row"), ok = el("div", "ok"); ok.setAttribute("role", "status");
    function copy() {
      var done = function () { ok.textContent = "Copiado. Pégalo con Ctrl+V (o ⌘+V) en el asistente."; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(done, function () { ta.select(); try { document.execCommand("copy"); done(); } catch (e) { ok.textContent = "Selecciona el texto y cópialo."; } });
      else { ta.select(); try { document.execCommand("copy"); done(); } catch (e) { ok.textContent = "Selecciona el texto y cópialo."; } }
    }
    var bc = el("button", "rp-btn solid", "Copiar texto"); bc.type = "button"; bc.addEventListener("click", copy); row.appendChild(bc);
    ASSISTANTS.forEach(function (a) {
      var l = el("a", "rp-btn", "Copiar y abrir " + a[0]); l.href = a[1]; l.target = "_blank"; l.rel = "noopener"; l.addEventListener("click", copy); row.appendChild(l);
    });
    ai.appendChild(row); ai.appendChild(ok); out.appendChild(ai);
    var dirty = false; ta.addEventListener("input", function () { dirty = true; });
    out.update = function (newIds) { if (!dirty) ta.value = buildPrompt(ctx, newIds); };
    return out;
  }

  /* ---------- Creanovas in live ---------- */
  function liveUrl() {
    var u = CFG.LIVE_URL || "https://inspire-canvas-spark.lovable.app/";
    return u + (u.indexOf("?") >= 0 ? "&" : "?") + "utm_source=fmra&utm_medium=reporte&utm_campaign=creanovas-in-live";
  }
  function live(host, ctx) {
    var out = box(host, ctx.theme), s = el("section", "live"); s.setAttribute("aria-labelledby", "live-h");
    s.appendChild(el("span", "tag", "Formato en vivo online"));
    var h = el("h3"); h.id = "live-h"; h.innerHTML = "Creanovas <em>in live</em>"; s.appendChild(h);
    s.appendChild(el("p", null, "Hay habilidades que se entrenan mejor con otras personas. En Creanovas in live se forman equipos de 3 a 5 menores de edad similar para poner a prueba, en vivo, el emprendimiento que ganaron en el curso online, implementar soluciones tecnológicas y prepararse para competir en concursos internacionales."));
    var grid = el("div", "lv-g");
    [["liderazgo", "Trabajo en equipo"], ["emprendedor", "Escucha activa"], ["valentia", "Se atreve a hablar"]].forEach(function (z) {
      var c = el("div", "lv-c"); c.appendChild(el("b", null, F.dimById(z[0]).icon + " " + z[1]));
      c.appendChild(el("span", null, "Hoy: " + D.STATES[ctx.dims[z[0]].state].name)); grid.appendChild(c);
    });
    s.appendChild(grid);
    s.appendChild(el("p", null, "Y también se estimulan las demás áreas: confianza, errores, ideas, constancia, identidad, impacto y curiosidad."));
    var f = el("div", "lv-f"); ["Equipos de 3 a 5", "Edades similares", "Sesiones en vivo", "Retos con tecnología", "Rumbo a concursos internacionales"].forEach(function (t) { f.appendChild(el("span", null, t)); }); s.appendChild(f);
    var a = el("a", "lv-cta", "Conocer Creanovas in live →"); a.href = liveUrl(); a.target = "_blank"; a.rel = "noopener"; s.appendChild(a);
    s.appendChild(el("p", "lv-promo", CFG.LIVE_PROMO || "Promoción especial para familias Creanova."));
    out.appendChild(s); F.genDom(out, ctx.g || "f");
    return out;
  }

  root.FMRA_UI = { cards: cards, calendar: calendar, prompt: prompt, live: live, priority: priority, defaultSelection: defaultSelection, buildPrompt: buildPrompt };
})(window);
