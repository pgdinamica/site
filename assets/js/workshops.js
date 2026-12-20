/* Vitrine de workshops: destaque e seções acompanham a data (junto com o oferta.js) e filtro por tema.
 * O tema fica no endereço (?tema=sql) para poder ser compartilhado. */
(function () {
  "use strict";
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var heroes = all(".ws-hero"), sections = all("[data-ws-section]");
  var cards = all(".ws-grid > li[data-topics]"), chips = all("#wsFilter .topic-chip");
  var empty = document.getElementById("wsEmpty");

  function visible(li) { return !li.hidden && !li.classList.contains("is-filtered"); }

  function refresh() {
    var now = Date.now();
    // destaque: o primeiro que ainda não terminou (estão em ordem de data); senão, o mais recente
    var next = heroes.filter(function (h) { return Date.parse(h.getAttribute("data-end")) >= now; })[0] || heroes[heroes.length - 1];
    heroes.forEach(function (h) { h.hidden = h !== next; });
    sections.forEach(function (s) {
      s.hidden = !Array.prototype.some.call(s.querySelectorAll("li[data-topics]"), visible);
    });
    if (empty) empty.hidden = cards.some(visible);
  }

  function apply(topic, push) {
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-topic") === topic)); });
    cards.forEach(function (li) {
      li.classList.toggle("is-filtered", !!topic && (" " + li.getAttribute("data-topics") + " ").indexOf(" " + topic + " ") < 0);
    });
    if (push) {
      var url = new URL(location.href);
      if (topic) url.searchParams.set("tema", topic); else url.searchParams.delete("tema");
      history.replaceState(null, "", url);
    }
    refresh();
  }

  chips.forEach(function (c) { c.addEventListener("click", function () { apply(c.getAttribute("data-topic"), true); }); });
  var initial = new URLSearchParams(location.search).get("tema") || "";
  apply(chips.some(function (c) { return c.getAttribute("data-topic") === initial; }) ? initial : "", false);
  setInterval(refresh, 1000);
})();
