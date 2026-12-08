/* Creanova FMRA — núcleo determinista (sin IA, sin red).
   Se usa igual en el navegador y en Node (p. ej. en un nodo Code de n8n para recalcular en el servidor). */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./data.js"));
  else root.FMRA = factory(root.FMRA_DATA);
})(typeof self !== "undefined" ? self : this, function (DATA) {
  "use strict";
  var DIMENSIONS = DATA.DIMENSIONS, ITEMS = DATA.ITEMS, LEVELS = DATA.LEVELS, STATES = DATA.STATES;
  var N = ITEMS.length;
  var LETTERS = "ABCD";
  var ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // sin I, L, O, 0, 1
  var EDADES = ["10-12", "13-14", "15-17"];
  var ACOMP = ["sola", "cerca", "ayuda", "nodice"];
  var DISPOSITIVOS = ["hija", "adulto", "compartido"];

  /* ---------- Códigos ---------- */
  function normalizeCode(input) {
    var s = String(input == null ? "" : input).toUpperCase().replace(/[^A-Z0-9]/g, "");
    var m = s.match(/^CN([A-HJKMNP-Z2-9]{6})H([1-3])$/);
    if (!m) return null;
    return { family: "CN-" + m[1], slot: "H" + m[2], key: "CN-" + m[1] + "-H" + m[2] };
  }
  function normalizeFamily(input) {
    var s = String(input == null ? "" : input).toUpperCase().replace(/[^A-Z0-9]/g, "");
    var m = s.match(/^CN([A-HJKMNP-Z2-9]{6})(H[1-3])?$/);
    return m ? "CN-" + m[1] : null;
  }
  function generateFamilyCode(rand) {
    rand = rand || Math.random;
    var out = "";
    for (var i = 0; i < 6; i++) out += ALPHABET[Math.floor(rand() * ALPHABET.length)];
    return "CN-" + out;
  }

  /* ---------- Correo ---------- */
  // display: lo que escribió (en minúsculas). key: forma canónica para comparar (Gmail ignora puntos y +etiqueta).
  function normalizeEmail(input) {
    var s = String(input == null ? "" : input).trim().toLowerCase();
    if (s.length > 120 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(s)) return null;
    var at = s.lastIndexOf("@"), local = s.slice(0, at), dom = s.slice(at + 1);
    var key = s;
    if (dom === "gmail.com" || dom === "googlemail.com") { local = local.split("+")[0].replace(/\./g, ""); if (!local) return null; key = local + "@gmail.com"; }
    return { display: s, key: key };
  }
  function maskEmail(input) {
    var e = normalizeEmail(input); if (!e) return "";
    var at = e.display.lastIndexOf("@"), l = e.display.slice(0, at);
    return l.charAt(0) + "***" + e.display.slice(at);
  }
  // Estado de una hija según lo guardado: qué medición toca.
  function nextFase(st) { return !st || !st.pre ? "pre" : !st.post ? "post" : "completo"; }

  /* ---------- Aleatorización reproducible ---------- */
  function hashSeed(str) { // FNV-1a 32 bits
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // Devuelve una permutación de [0,1,2,3]: order[posiciónEnPantalla] = índice de opción (puntaje - 1).
  // Semilla = submission_id + fase + id del ítem: el pre y el post de la misma niña salen en órdenes distintos.
  function optionOrder(childKey, fase, itemId) {
    var r = mulberry32(hashSeed(childKey + "|" + fase + "|" + itemId));
    var a = [0, 1, 2, 3];
    for (var i = 3; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ---------- Variantes ---------- */
  function variantFor(edad) { return edad === "10-12" ? "v10" : "v13"; }
  function itemView(item, variant) {
    var stem = item.stem, options = item.options.slice();
    if (variant === "v13" && item.v13) {
      if (item.v13.stem) stem = item.v13.stem;
      if (item.v13.options) Object.keys(item.v13.options).forEach(function (k) { options[+k] = item.v13.options[k]; });
    }
    return { id: item.id, dim: item.dim, stem: stem, options: options };
  }

  /* ---------- Puntaje ---------- */
  function stateOf(raw) { return raw <= 5 ? "ent" : raw <= 8 ? "con" : raw <= 10 ? "fue" : "sup"; } // 3 ítems por dimensión: 3-12
  function pctOf(raw, n) { return Math.round(((raw - n) / (n * 3)) * 100); } // 0% = todo 1, 100% = todo 4
  function levelOf(totalPct) {
    for (var i = 0; i < LEVELS.length; i++) if (totalPct >= LEVELS[i].min && totalPct <= LEVELS[i].max) return { index: i + 1, name: LEVELS[i].name, child: LEVELS[i].child, family: LEVELS[i].family };
    return null;
  }
  function summarizeRaw(rawByDim) { // rawByDim: { autoeficacia: 9, ... } (suma de 3 ítems, 3–12)
    var dims = {}, total = 0, count = 0;
    DIMENSIONS.forEach(function (d) {
      var n = ITEMS.filter(function (it) { return it.dim === d.id; }).length;
      var raw = rawByDim[d.id];
      if (!(Number.isInteger(raw) && raw >= n && raw <= n * 4)) throw new Error("dimensión inválida: " + d.id);
      dims[d.id] = { raw: raw, pct: pctOf(raw, n), state: stateOf(raw) };
      total += raw; count += n;
    });
    var totalPct = pctOf(total, count);
    return { dims: dims, total_raw: total, total_pct: totalPct, level: levelOf(totalPct) };
  }
  function scoreAnswers(scores) { // scores: array de N enteros 1–4, en el orden de ITEMS
    if (!Array.isArray(scores) || scores.length !== N) throw new Error("se esperaban " + N + " respuestas");
    var raw = {};
    DIMENSIONS.forEach(function (d) { raw[d.id] = 0; });
    ITEMS.forEach(function (it, i) {
      var s = scores[i];
      if (!(Number.isInteger(s) && s >= 1 && s <= 4)) throw new Error("respuesta inválida en " + it.id);
      raw[it.dim] += s;
    });
    return summarizeRaw(raw);
  }

  /* ---------- Reporte ---------- */
  function ranked(dims) {
    return DIMENSIONS.map(function (d, i) { return { id: d.id, raw: dims[d.id].raw, order: i }; });
  }
  function topStrengths(dims, k) {
    return ranked(dims).sort(function (a, b) { return b.raw - a.raw || a.order - b.order; }).slice(0, k || 3).map(function (x) { return x.id; });
  }
  function focusDim(dims) { // la dimensión más baja; en empate, la primera del catálogo
    return ranked(dims).sort(function (a, b) { return a.raw - b.raw || a.order - b.order; })[0].id;
  }
  function dimById(id) { return DIMENSIONS.filter(function (d) { return d.id === id; })[0]; }

  /* ---------- Comparación pre vs post ----------
     pre/post: { dims: {id: raw}, acomp, variant }  (forma que devuelve el servidor, sin respuestas ítem por ítem)
     Regla provisional: delta >= +2 crece, <= -2 atención, resto estable; techo si ambas >= 11.
     Recalibrar con un índice de cambio confiable cuando haya ~200 pares. */
  function compare(pre, post) {
    var counts = { crecio: 0, estable: 0, atencion: 0, techo: 0 };
    var dims = DIMENSIONS.map(function (d) {
      var a = pre.dims[d.id], b = post.dims[d.id], delta = b - a, label;
      if (a >= 11 && b >= 11) label = "techo";
      else if (delta >= 2) label = "crecio";
      else if (delta <= -2) label = "atencion";
      else label = "estable";
      counts[label]++;
      return { id: d.id, pre: a, post: b, delta: delta, label: label };
    });
    var sum = function (o) { return DIMENSIONS.reduce(function (s, d) { return s + o.dims[d.id]; }, 0); };
    var flags = [];
    if (pre.acomp === "ayuda" || post.acomp === "ayuda") flags.push("confundido");
    if (pre.acomp === "nodice" || post.acomp === "nodice") flags.push("sin_dato_acomp");
    if (pre.variant && post.variant && pre.variant !== post.variant) flags.push("variante_distinta");
    return {
      dims: dims, counts: counts, total_delta: sum(post) - sum(pre), flags: flags,
      comparable: flags.indexOf("confundido") === -1 && flags.indexOf("variante_distinta") === -1
    };
  }

  /* ---------- Calidad de respuesta ---------- */
  function qualityFlags(o, minSeconds) {
    var flags = [];
    if (typeof o.duracion_seg === "number" && o.duracion_seg < (minSeconds || 120)) flags.push("rapido");
    if (typeof o.posiciones === "string" && o.posiciones.length === N) {
      var c = {}; o.posiciones.split("").forEach(function (l) { c[l] = (c[l] || 0) + 1; });
      var max = Math.max.apply(null, Object.keys(c).map(function (k) { return c[k]; }));
      if (max >= Math.ceil(N * 0.8)) flags.push("patron_posicion");
    }
    return flags;
  }

  /* ---------- Validación (referencia para el webhook) ---------- */
  // La semilla del orden de opciones es el submission_id: no depende de quién sea la familia y cambia en cada medición.
  var SLOTS = ["H1", "H2", "H3"];
  function validateSubmission(p, opts) {
    opts = opts || {};
    var errors = [], flags = [], computed = null;
    if (!p || typeof p !== "object") return { ok: false, errors: ["payload"], flags: [], computed: null };
    if (SLOTS.indexOf(p.child_slot) === -1) errors.push("child_slot");
    if (["pre", "post"].indexOf(p.fase) === -1) errors.push("fase");
    if (EDADES.indexOf(p.edad_rango) === -1) errors.push("edad_rango");
    else if (p.variant !== variantFor(p.edad_rango)) errors.push("variant");
    if (GENEROS.indexOf(p.genero) === -1) errors.push("genero");
    if (ACOMP.indexOf(p.acompanamiento) === -1) errors.push("acompanamiento");
    if (DISPOSITIVOS.indexOf(p.dispositivo) === -1) errors.push("dispositivo");
    if (p.consent_tutor !== true) errors.push("consent_tutor");
    if (typeof p.submission_id !== "string" || p.submission_id.length < 8) errors.push("submission_id");
    if (typeof p.posiciones !== "string" || !new RegExp("^[ABCD]{" + N + "}$").test(p.posiciones)) errors.push("posiciones");
    try { computed = scoreAnswers(p.answers); } catch (e) { errors.push("answers"); }
    if (computed && errors.indexOf("posiciones") === -1 && errors.indexOf("submission_id") === -1 && ["pre", "post"].indexOf(p.fase) !== -1) {
      for (var i = 0; i < N; i++) {
        var order = optionOrder(p.submission_id, p.fase, ITEMS[i].id);
        if (order[LETTERS.indexOf(p.posiciones[i])] + 1 !== p.answers[i]) { errors.push("integridad"); break; }
      }
      if (typeof p.total_raw === "number" && p.total_raw !== computed.total_raw) flags.push("score_mismatch");
    }
    qualityFlags(p, opts.minSeconds).forEach(function (f) { flags.push(f); });
    return { ok: errors.length === 0, errors: errors, flags: flags, computed: computed };
  }


  /* ---------- Género de la persona que responde ----------
     Los textos están escritos en femenino (el curso nació para niñas). El adulto indica al inicio si es niña o niño
     y estas reglas ajustan, solo al mostrar, las referencias a ella/hija/niña y los adjetivos. No cambian datos ni puntajes.
     Se aplican únicamente a lo que habla de la hija o hijo: "otras personas", "todas las áreas" o "la idea" no se tocan. */
  var GENEROS = ["f", "m"];
  var MASC = { nerviosa: "nervioso", segura: "seguro", curiosa: "curioso", tranquila: "tranquilo", callada: "callado", orgullosa: "orgulloso",
    adulta: "adulto", creadora: "creador", fundadora: "fundador", exploradora: "explorador", constructora: "constructor",
    innovadora: "innovador", compañera: "compañero", amigas: "amigos", niñas: "niños", niña: "niño", hija: "hijo" };
  var MASC_RE = new RegExp("\\b(" + Object.keys(MASC).join("|") + ")\\b", "gi");
  function keepCase(from, to) { return from.charAt(0) !== from.charAt(0).toLowerCase() ? to.charAt(0).toUpperCase() + to.slice(1) : to; }
  var GEN_RULES = [
    [/\b(de|a) la (hija|niña)\b/gi, function (m, p, n) { return keepCase(p, p.toLowerCase() === "de" ? "del" : "al") + " " + MASC[n.toLowerCase()]; }],
    [/\bla misma niña\b/gi, "el mismo niño"],
    [/\b(la|una) (hija|niña|fundadora|creadora|compañera|exploradora|constructora|innovadora)\b/gi, function (m, a, n) { return keepCase(a, a.toLowerCase() === "la" ? "el" : "un") + " " + keepCase(n, MASC[n.toLowerCase()]); }],
    [/\b(Una|una) (?=Aprendiz|aprendiz|Exploradora|Constructora|Innovadora)/g, function (m, a) { return a === "Una" ? "Un " : "un "; }],
    [/\b(mí|ti|sí|tú|yo|conmigo|contigo|consigo) misma\b/gi, function (m, a) { return a + " mismo"; }],
    [/\buna misma\b/gi, "uno mismo"],
    [/\bde ella\b/gi, function (m) { return m.charAt(0) === "D" ? "De él" : "de él"; }],
    [/\bella\b/gi, function (m) { return m.charAt(0) === "E" ? "Él" : "él"; }],
    [/\bqué la (hace|detuvo)\b/gi, "qué lo $1"],
    [/\bla (ayudan|vean|detiene|prepara|rodean)\b/gi, "lo $1"],
    [/\b(desanimar|comparar)la\b/gi, "$1lo"],
    [/\b(ayúda|escúcha|acompáña)la\b/gi, "$1lo"],
    [/(?<!\buna )\bsola\b(?!\s+(persona|parte|vez|cosa|idea|frase|sugerencia))/gi, "solo"],
    [/\btodas\b(?!\s+(las|los|sus|tus|mis|estas|esas|aquellas)\b)/gi, "todos"],
    [/\blas demás\b(?!\s+(personas|áreas))/gi, "los demás"],
    [MASC_RE, function (m) { return keepCase(m, MASC[m.toLowerCase()]); }]
  ];
  function gen(text, g) {
    if (g !== "m" || typeof text !== "string" || !text) return text;
    // "hija o hijo" ya es neutro: se protege con una marca de letras para que no quede "hijo o hijo"
    var saved = [], masked = text.replace(/\b(hija|hijo) o (hijo|hija)\b/gi, function (m) { saved.push(m); return "qqneutro" + (saved.length - 1) + "qq"; });
    return GEN_RULES.reduce(function (t, r) { return t.replace(r[0], r[1]); }, masked).replace(/qqneutro(\d+)qq/g, function (m, i) { return saved[+i]; });
  }
  // Ajusta los textos de un bloque ya dibujado (incluye el texto del SVG). Guarda el original para poder volver a femenino.
  function genDom(root, g) {
    if (!root || typeof document === "undefined") return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (n.__fo === undefined) n.__fo = n.nodeValue;
      var v = gen(n.__fo, g); if (v !== n.nodeValue) n.nodeValue = v;
    }
  }

  return {
    N: N, LETTERS: LETTERS, ALPHABET: ALPHABET, EDADES: EDADES, ACOMP: ACOMP, DISPOSITIVOS: DISPOSITIVOS, GENEROS: GENEROS, gen: gen, genDom: genDom,
    normalizeEmail: normalizeEmail, maskEmail: maskEmail, nextFase: nextFase,
    normalizeCode: normalizeCode, normalizeFamily: normalizeFamily, generateFamilyCode: generateFamilyCode,
    hashSeed: hashSeed, optionOrder: optionOrder, variantFor: variantFor, itemView: itemView,
    stateOf: stateOf, pctOf: pctOf, levelOf: levelOf, summarizeRaw: summarizeRaw, scoreAnswers: scoreAnswers,
    topStrengths: topStrengths, focusDim: focusDim, dimById: dimById, compare: compare,
    qualityFlags: qualityFlags, validateSubmission: validateSubmission
  };
});
