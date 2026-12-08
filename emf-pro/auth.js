/* Inicio de sesión con Google (opcional). Solo se activa si FMRA_CONFIG.GOOGLE_CLIENT_ID tiene valor.
   El navegador solo usa el correo para rellenar el campo; la verificación real la hace el webhook con el token. */
(function () {
  "use strict";
  var CFG = window.FMRA_CONFIG || {};
  function decode(jwt) {
    try {
      var p = jwt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      return JSON.parse(decodeURIComponent(escape(atob(p + "===".slice((p.length + 3) % 4)))));
    } catch (e) { return null; }
  }
  window.FMRA_AUTH = {
    enabled: function () { return !!CFG.GOOGLE_CLIENT_ID; },
    // Pinta el botón en `box`; al elegir cuenta llama onPick(correo, credencial).
    mount: function (box, onPick) {
      if (!CFG.GOOGLE_CLIENT_ID || !box) return;
      var s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true;
      s.onload = function () {
        try {
          google.accounts.id.initialize({ client_id: CFG.GOOGLE_CLIENT_ID, callback: function (r) {
            var c = decode(r.credential); if (c && c.email) onPick(c.email, r.credential);
          } });
          google.accounts.id.renderButton(box, { theme: "outline", size: "large", text: "continue_with", locale: "es", width: Math.min(320, box.clientWidth || 320) });
          box.parentNode.hidden = false;
        } catch (e) {}
      };
      document.head.appendChild(s);
    }
  };
})();
