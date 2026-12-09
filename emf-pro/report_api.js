/* Lectura del registro de UNA hija o hijo para sus reportes (vista hija y vista adulto).
   Entrada: { code, email, cred?, slot }. El servidor busca la familia por el correo en la pestaña `familias`,
   arma child_key = family_id-slot y lee `submissions` (inicio y final). Con READ_BACK apagado (piloto) o sin webhook: lee el caché del navegador. */
(function (root) {
  var CFG = root.FMRA_CONFIG, F = root.FMRA;
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  var KEYS = { db: "fmra_cache_db", fam: "fmra_cache_fam", last: "fmra_last" };
  // Caché: solo puntajes por dimensión, acompañamiento, variante, edad y género; nunca las respuestas por pregunta.
  function local() { return !CFG.WEBHOOK_URL || !CFG.READ_BACK; }
  function purge() {
    var lim = Date.now() - (CFG.CACHE_DAYS || 180) * 864e5, db = lsGet(KEYS.db, {}), ch = false;
    Object.keys(db).forEach(function (k) {
      ["pre", "post"].forEach(function (f) { if (db[k][f] && db[k][f].ts && Date.parse(db[k][f].ts) < lim) { db[k][f] = null; ch = true; } });
      if (!db[k].pre && !db[k].post) delete db[k];
    });
    try { if (ch) localStorage.setItem(KEYS.db, JSON.stringify(db)); var l = lsGet(KEYS.last, null); if (l && l.ts && l.ts < lim) localStorage.removeItem(KEYS.last); } catch (e) {}
  }
  function forget() { try { Object.keys(KEYS).forEach(function (k) { localStorage.removeItem(KEYS[k]); }); } catch (e) {} }
  // Recuperar: pide al servidor el registro de UNA hija o hijo aunque READ_BACK esté apagado y lo guarda en el caché.
  function recover(s) {
    var em = F.normalizeEmail(s && s.email);
    if (!CFG.WEBHOOK_URL || !CFG.RECOVER || !em || !/^H[1-3]$/.test(s.slot || "")) return Promise.resolve({ notFound: true });
    var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, CFG.REQUEST_TIMEOUT_MS || 10000);
    return fetch(new URL(CFG.WEBHOOK_URL, location.href).toString(), { method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl.signal,
      body: JSON.stringify({ action: "report", code: s.code, email: em.display, google_credential: s.cred || undefined, child_slot: s.slot }) })
      .then(function (r) {
        clearTimeout(to);
        if (r.status === 404 || r.status === 403 || r.status === 401) return { notFound: true };
        if (r.status === 429) return { tooMany: true };
        if (!r.ok) throw new Error("http " + r.status);
        return r.json();
      }).then(function (j) {
        if (!j || !j.child || (!j.child.pre && !j.child.post)) return { notFound: true };
        var fam = lsGet(KEYS.fam, {}), db = lsGet(KEYS.db, {});
        fam[em.key] = { email: em.display, family_id: j.family_id };
        var k = j.family_id + "-" + s.slot; db[k] = db[k] || {};
        ["pre", "post"].forEach(function (f) { var d = j.child[f]; if (d && d.dims) db[k][f] = { dims: d.dims, total_raw: d.total_raw, acomp: d.acomp, variant: d.variant, edad_rango: d.edad_rango, genero: j.child.genero || d.genero, ts: d.ts || new Date().toISOString() }; });
        try { localStorage.setItem(KEYS.fam, JSON.stringify(fam)); localStorage.setItem(KEYS.db, JSON.stringify(db)); } catch (e) {}
        return { ok: true };
      });
  }
  function fetchReport(s, again) {
    var em = F.normalizeEmail(s && s.email);
    if (!em || !/^H[1-3]$/.test(s.slot || "")) return Promise.resolve({ notFound: true });
    if (local()) {
      var fam = lsGet(KEYS.fam, {})[em.key], db = lsGet(KEYS.db, {});
      var d = fam && db[fam.family_id + "-" + s.slot];
      if (!d || (!d.pre && !d.post)) {
        // sin caché en este dispositivo: si la recuperación está activa, se pide al servidor el último resultado de esa hija o hijo y se guarda
        if (!again && CFG.RECOVER && CFG.WEBHOOK_URL) return recover(s).then(function (r) { return r.ok ? fetchReport(s, true) : r; }, function () { return { notFound: true }; });
        return Promise.resolve({ notFound: true });
      }
      return Promise.resolve({ ok: true, family_id: fam.family_id, child: { slot: s.slot, genero: (d.post || d.pre || {}).genero || null, pre: d.pre || null, post: d.post || null } });
    }
    var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, CFG.REQUEST_TIMEOUT_MS || 10000);
    return fetch(new URL(CFG.WEBHOOK_URL, location.href).toString(), { method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl.signal,
      body: JSON.stringify({ action: "report", code: s.code, email: em.display, google_credential: s.cred || undefined, child_slot: s.slot }) })
      .then(function (r) {
        clearTimeout(to);
        if (r.status === 404 || r.status === 403 || r.status === 401) return { notFound: true };
        if (r.status === 429) return { tooMany: true };
        if (!r.ok) throw new Error("http " + r.status);
        return r.json().then(function (j) { return j && j.child ? { ok: true, family_id: j.family_id, child: j.child } : { notFound: true }; });
      });
  }
  root.FMRA_REPORT = { fetch: fetchReport, recover: recover, KEYS: KEYS, local: local, purge: purge, forget: forget };
})(typeof window !== "undefined" ? window : this);
