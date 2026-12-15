/* Mini executor Python 3 no navegador (Skulpt 1.2.0 carregado sob demanda no 1º clique) */
(function () {
  "use strict";

  var SKULPT_CORE = "https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js";
  var SKULPT_STDLIB = "https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js";
  var carregando = null;

  function carregarScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = resolve;
      s.onerror = function () {
        reject(new Error("Não consegui carregar o interpretador Python agora. Confira sua conexão."));
      };
      document.head.appendChild(s);
    });
  }

  function garantirPython() {
    if (window.Sk && window.Sk.builtinFiles) return Promise.resolve(window.Sk);
    if (carregando) return carregando;

    carregando = carregarScript(SKULPT_CORE)
      .then(function () { return carregarScript(SKULPT_STDLIB); })
      .then(function () {
        if (!window.Sk || !window.Sk.misceval) {
          throw new Error("Não foi possível inicializar o Python.");
        }
        return window.Sk;
      })
      .catch(function (err) {
        carregando = null;
        throw err;
      });

    return carregando;
  }

  function formatarSaida(txt) {
    return txt
      .replace(/\s+$/, "")
      .split("\n")
      .map(function (l) { return ">>> " + l; })
      .join("\n");
  }

  function formatarErro(err) {
    var msg = err && typeof err.toString === "function" ? err.toString() : String(err || "Erro ao executar o código.");
    if (/TimeLimitError/i.test(msg)) {
      return "Tempo limite atingido (3 s) — confira se há um loop infinito.";
    }
    return msg.replace(/ on line (\d+)/g, " (linha $1)").trim();
  }

  function init() {
    var box = document.querySelector(".py-interactive");
    if (!box) return;

    var editor = document.getElementById("py-mini-code");
    var btnRun = document.getElementById("py-mini-run");
    var btnReset = document.getElementById("py-mini-reset");
    var out = document.getElementById("py-mini-out");
    if (!editor || !btnRun || !out) return;

    var original = editor.value;

    async function rodar() {
      btnRun.disabled = true;
      if (!(window.Sk && window.Sk.builtinFiles)) {
        out.className = "py-out is-loading";
        out.textContent = "Ligando o Python 3 no navegador…";
      }
      try {
        var Sk = await garantirPython();
        var saida = "";
        Sk.configure({
          output: function (txt) { saida += txt; },
          read: function (x) {
            if (!Sk.builtinFiles || !Sk.builtinFiles.files[x]) {
              throw "Módulo não disponível nesta prévia: " + x;
            }
            return Sk.builtinFiles.files[x];
          },
          __future__: Sk.python3,
          execLimit: 3000,
        });
        await Sk.misceval.asyncToPromise(function () {
          return Sk.importMainWithBody("<stdin>", false, editor.value, true);
        });
        out.className = "py-out";
        var limpo = saida.replace(/\s+$/, "");
        out.textContent = limpo ? formatarSaida(limpo) : "✓ Executado sem saída (use print(...) para mostrar algo).";
      } catch (e) {
        out.className = "py-out is-error";
        out.textContent = formatarErro(e);
      } finally {
        btnRun.disabled = false;
      }
    }

    btnRun.addEventListener("click", rodar);
    if (btnReset) {
      btnReset.addEventListener("click", function () {
        editor.value = original;
        rodar();
      });
    }
    editor.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        rodar();
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        var ini = editor.selectionStart || 0;
        var fim = editor.selectionEnd || 0;
        editor.value = editor.value.slice(0, ini) + "    " + editor.value.slice(fim);
        editor.setSelectionRange(ini + 4, ini + 4);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
