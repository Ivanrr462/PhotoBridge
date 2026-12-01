// Idioma de las páginas de PhotoBridge: español para es/ca/gl/eu y inglés para el resto.
// El HTML está escrito en español; los elementos con data-en (texto) o data-en-label /
// data-en-title (atributos) llevan su versión en inglés. En el JS se usa t("es", "en").
(function () {
  "use strict";
  var first = (navigator.languages && navigator.languages[0]) || navigator.language || "es";
  var lang = /^(es|ca|gl|eu)\b/i.test(first) ? "es" : "en";
  var forced = /[?&]lang=(es|en)\b/.exec(location.search);
  if (forced) lang = forced[1];

  window.PB_LANG = lang;
  window.t = function (es, en) {
    return lang === "en" ? en : es;
  };

  function apply(root) {
    if (lang !== "en") return;
    (root || document).querySelectorAll("[data-en]").forEach(function (el) {
      el.innerHTML = el.getAttribute("data-en");
    });
    (root || document).querySelectorAll("[data-en-label]").forEach(function (el) {
      el.setAttribute("aria-label", el.getAttribute("data-en-label"));
    });
    (root || document).querySelectorAll("[data-en-title]").forEach(function (el) {
      el.title = el.getAttribute("data-en-title");
    });
  }
  window.PB_applyLang = apply;

  // Se carga al final del <body>, justo antes del script de la página: el HTML ya está listo.
  document.documentElement.lang = lang;
  apply();
})();
