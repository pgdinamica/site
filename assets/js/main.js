/* Programação Dinâmica — interactions */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Current year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Sticky header background on scroll ---- */
  var header = document.getElementById("siteHeader");
  var onScroll = function () {
    if (!header) return;
    if (window.scrollY > 24) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Mobile navigation ---- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
  var setMenu = function (open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    links.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  links.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
  }

  /* ---- Scroll reveal ---- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---- Animated stat counters ---- */
  var counters = Array.prototype.slice.call(document.querySelectorAll(".num[data-count]"));
  var runCounter = function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.querySelector(".plus");
    var suffixHTML = suffix ? suffix.outerHTML : "";
    if (reduceMotion) { el.innerHTML = target + suffixHTML; return; }
    var start = null, dur = 1400;
    var step = function (ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target % 1 === 0 ? Math.round(target * eased) : (target * eased).toFixed(0);
      el.innerHTML = val + suffixHTML;
      if (p < 1) requestAnimationFrame(step);
      else el.innerHTML = target + suffixHTML;
    };
    requestAnimationFrame(step);
  };
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
    } else {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { runCounter(entry.target); co.unobserve(entry.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { co.observe(el); });
    }
  }

  /* ---- Active nav link highlighting (home sections, via data-spy) ---- */
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[data-spy]"));
  var spied = spyLinks
    .map(function (a) { return { link: a, el: document.getElementById(a.getAttribute("data-spy")) }; })
    .filter(function (x) { return x.el; });
  if ("IntersectionObserver" in window && spied.length) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        spied.forEach(function (x) { x.link.classList.toggle("active", x.el === entry.target); });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    spied.forEach(function (x) { so.observe(x.el); });
  }

  /* ---- Profile sub-navigation highlighting ---- */
  var subLinks = Array.prototype.slice.call(document.querySelectorAll(".profile-nav a[href^='#']"));
  if ("IntersectionObserver" in window && subLinks.length) {
    var po = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        subLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id); });
      });
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
    subLinks.forEach(function (a) { var el = document.querySelector(a.getAttribute("href")); if (el) po.observe(el); });
  }

  /* ---- Module cards 3D flip ---- */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".module-flip-btn");
    if (!btn) return;
    btn.setAttribute("aria-expanded", btn.getAttribute("aria-expanded") === "true" ? "false" : "true");
  });

  /* ---- Floating career cards 3D hover ---- */
  if (!reduceMotion) {
    document.querySelectorAll(".career-float").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") return;
        var r = card.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width;
        var ny = (e.clientY - r.top) / r.height;
        card.style.setProperty("--rx", ((0.5 - ny) * 6).toFixed(2) + "deg");
        card.style.setProperty("--ry", ((nx - 0.5) * 7).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---- Hero 3-layer subtle mouse parallax ---- */
  if (!reduceMotion) {
    document.querySelectorAll(".course-hero.has-fg, .ws-hero.has-fg").forEach(function (hero) {
      hero.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") return;
        var r = hero.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        hero.style.setProperty("--px", (nx * 16).toFixed(1) + "px");
        hero.style.setProperty("--py", (ny * 9).toFixed(1) + "px");
      });
      hero.addEventListener("pointerleave", function () {
        hero.style.setProperty("--px", "0px");
        hero.style.setProperty("--py", "0px");
      });
    });
  }

  /* ---- Interactive "É para você se..." checklist ---- */
  document.querySelectorAll(".fit-checks").forEach(function (wrap) {
    var box = wrap.closest(".audience-card");
    var res = box && box.querySelector(".fit-result");
    var total = wrap.querySelectorAll('input[type="checkbox"]').length;
    if (!res) return;

    wrap.addEventListener("change", function () {
      var n = wrap.querySelectorAll('input[type="checkbox"]:checked').length;
      if (!n) {
        res.hidden = true;
        return;
      }
      res.hidden = false;
      res.innerHTML = "<span><b>" + n + " de " + total + " sinais marcados:</b> este curso foi feito para o seu momento.</span>" +
        '<a href="#oferta">Ver a oferta →</a>';
    });
  });
})();
