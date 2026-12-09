/* Configuración de Creanova FMRA. Edita solo este archivo al desplegar. */
window.FMRA_CONFIG = {
  // URL del webhook de n8n (ver SCHEMA.md). Vacío = MODO DEMOSTRACIÓN: los datos quedan solo en este navegador.
  WEBHOOK_URL: "https://n8n.odooconcept.com/webhook/98414783-f8ed-42e2-b899-21da32b4ca45",
  INSTRUMENT_VERSION: "fmra-1.0-piloto",
  CONSENT_VERSION: "consent-v1-borrador",
  MIN_SECONDS: 120,          // por debajo de esto el envío se marca "rapido" (no se descarta)
  DEMO_ACCESS_CODE: "CREA100PRE", // código de acceso común; se usa en modo demostración y mientras CHECK_CODE_REMOTE sea false.
  GOOGLE_CLIENT_ID: "",      // opcional: ID de cliente OAuth de Google para "Continuar con Google". Vacío = solo correo escrito.
  CHILD_PAGE: "./",   // ruta de la página de la hija/o (para el enlace del post en la página familiar)
  REQUEST_TIMEOUT_MS: 10000,
  // PILOTO: el servidor NO devuelve resultados. La comparación antes/después y los reportes salen del caché de este dispositivo
  // (solo puntajes, nunca respuestas). El webhook solo recibe y guarda. Poner true cuando exista una prueba de pertenencia (PIN, código por familia o Google).
  READ_BACK: false,
  // Recuperación opcional: si el caché se borró, un botón pide al servidor SOLO el inicio de la hija o hijo elegido (acción `report`). Requiere WEBHOOK_URL.
  RECOVER: true,
  // El webhook actual solo REGISTRA envíos (action:"submit"). Mientras no atienda `check_code`, el código se compara aquí (puerta suave: el código queda visible en el código de la página). Poner true cuando n8n valide el código.
  CHECK_CODE_REMOTE: false,
  LIVE_URL: "https://inspire-canvas-spark.lovable.app/",   // enlace de Creanovas in live (el mismo de la landing)
  LIVE_PROMO: "Promoción especial para familias Creanova.",
  CACHE_DAYS: 180            // el caché local se borra solo pasado este tiempo
};
