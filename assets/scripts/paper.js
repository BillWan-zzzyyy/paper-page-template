/* Paper page: theme toggle, copy buttons, lazy videos, slide dots.
 * Plain script, no dependencies. Load with <script defer src="assets/scripts/paper.js">. */
(function () {
  "use strict";

  var root = document.documentElement;
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };
  var noop = function () {};
  var media = function (q) { return window.matchMedia ? window.matchMedia(q) : null; };
  var reduceMotionQuery = media("(prefers-reduced-motion: reduce)");
  var reduceMotion = !!(reduceMotionQuery && reduceMotionQuery.matches);

  /* ---------------------------------------------------------------- Theme
   * localStorage.theme = "light" | "dark"; absent = follow the system.
   * html[data-theme-setting] = system | light | dark (what the user chose)
   * html[data-theme]         = light | dark          (what is shown)      */
  var darkQuery = media("(prefers-color-scheme: dark)");
  var toggles = document.querySelectorAll(".theme-toggle");
  var NEXT = { system: "light", light: "dark", dark: "system" };

  function readSetting() {
    try {
      var v = localStorage.getItem("theme");
      return v === "light" || v === "dark" ? v : "system";
    } catch (e) { return "system"; }
  }

  function saveSetting(s) {
    try {
      if (s === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", s);
    } catch (e) { /* storage blocked: the choice lasts for this page view */ }
  }

  var setting = readSetting();

  function applyTheme() {
    var resolved = setting === "system" ? (darkQuery && darkQuery.matches ? "dark" : "light") : setting;
    root.setAttribute("data-theme-setting", setting);
    root.setAttribute("data-theme", resolved);
    each(toggles, function (btn) {
      btn.setAttribute("aria-label", "Theme: " + setting);
      btn.setAttribute("title", "Theme: " + setting);
    });
  }

  var transitionTimer;
  each(toggles, function (btn) {
    btn.addEventListener("click", function () {
      setting = NEXT[setting] || "system";
      saveSetting(setting);
      if (!reduceMotion) {
        root.classList.add("theme-transition");
        clearTimeout(transitionTimer);
        transitionTimer = setTimeout(function () { root.classList.remove("theme-transition"); }, 250);
      }
      applyTheme();
    });
  });

  if (darkQuery) {
    var onSystemChange = function () { if (setting === "system") applyTheme(); };
    if (darkQuery.addEventListener) darkQuery.addEventListener("change", onSystemChange);
    else if (darkQuery.addListener) darkQuery.addListener(onSystemChange);
  }

  // Keep several open tabs in step.
  window.addEventListener("storage", function (e) {
    if (e.key === "theme" || e.key === null) { setting = readSetting(); applyTheme(); }
  });

  applyTheme();

  /* ---------------------------------------------------------------- Copy buttons */
  var liveRegion;
  function announce(msg) {
    if (!liveRegion) {
      liveRegion = document.createElement("div");
      liveRegion.className = "visually-hidden";
      liveRegion.setAttribute("aria-live", "polite");
      document.body.appendChild(liveRegion);
    }
    liveRegion.textContent = "";
    setTimeout(function () { liveRegion.textContent = msg; }, 50);
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) resolve(); else reject(new Error("copy failed"));
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  // Clarity's copy button: an icon that widens to show "Copied" for 2 s.
  var svg = function (d) {
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  };
  var ICON_COPY = svg("M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3");
  var ICON_CHECK = svg("M5 12.5l4.5 4.5L19 7.5");

  each(document.querySelectorAll("pre"), function (pre) {
    var code = pre.querySelector("code");
    if (!code || pre.querySelector(".code-copy-btn")) return;
    var btn = document.createElement("button");
    var timer;
    btn.type = "button";
    btn.className = "code-copy-btn";
    btn.setAttribute("aria-label", "Copy");
    btn.title = "Copy";
    btn.innerHTML = ICON_COPY + '<span class="copy-text"></span>';
    var label = btn.querySelector(".copy-text");
    var setState = function (icon, text) {
      btn.querySelector("svg").outerHTML = icon; // swap the icon, keep the label (it animates)
      label.textContent = text;
    };
    btn.addEventListener("click", function () {
      copyText(code.textContent).then(function () {
        setState(ICON_CHECK, "Copied");
        btn.classList.add("copied");
        announce("Copied to clipboard");
      }, function () {
        setState(ICON_COPY, "Select and copy");
        btn.classList.add("copied");
        announce("Copy failed. Select the text and copy it manually.");
      }).then(function () {
        btn.focus();
        clearTimeout(timer);
        timer = setTimeout(function () {
          setState(ICON_COPY, "");
          btn.classList.remove("copied");
        }, 2000);
      });
    });
    pre.appendChild(btn);
  });

  /* ---------------------------------------------------------------- Lazy videos
   * <video muted loop playsinline preload="none" poster="..." data-src="clip.mp4" data-autoplay>
   * Loads near the viewport; data-autoplay plays while at least 25% is visible. */
  var videos = document.querySelectorAll("video[data-src], video[data-autoplay]");

  function loadVideo(v) {
    if (v.dataset.src && !v.getAttribute("src")) {
      v.src = v.dataset.src;
      v.load();
    }
  }

  function hasSource(v) { return !!(v.getAttribute("src") || v.querySelector("source")); }

  function playVideo(v) {
    loadVideo(v);
    if (!hasSource(v)) return;
    var p = v.play();
    if (p && p.catch) p.catch(noop);
  }

  if (reduceMotion) {
    each(videos, function (v) { v.removeAttribute("autoplay"); v.controls = true; });
  } else {
    // Autoplaying clips have no controls: a click pauses or resumes them.
    each(videos, function (v) {
      if (!v.hasAttribute("data-autoplay") || v.controls) return;
      v.addEventListener("click", function () {
        if (v.paused) playVideo(v); else v.pause();
      });
    });
  }

  if (!("IntersectionObserver" in window)) {
    each(videos, loadVideo);
  } else if (videos.length) {
    var loader = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { loadVideo(e.target); loader.unobserve(e.target); }
      });
    }, { rootMargin: "200px 0px" });

    var player = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && e.intersectionRatio >= 0.25) playVideo(e.target);
        else if (!e.target.paused) e.target.pause();
      });
    }, { threshold: [0, 0.25] });

    each(videos, function (v) {
      if (v.dataset.src) loader.observe(v);
      if (!reduceMotion && v.hasAttribute("data-autoplay")) player.observe(v);
    });
  }

  /* ---------------------------------------------------------------- Slide dots
   * <div data-slides>
   *   <div class="slide-menu"><ul class="dots"><li class="dot active"></li><li class="dot"></li></ul></div>
   *   <div class="slide-content">...</div><div class="slide-content" style="display:none">...</div>
   * </div>
   * Each [data-slides] box is independent, so a page can have several. */
  each(document.querySelectorAll("[data-slides]"), function (box) {
    var own = function (sel) {
      return Array.prototype.filter.call(box.querySelectorAll(sel), function (el) {
        return el.closest("[data-slides]") === box;
      });
    };
    var dots = own(".dot");
    var slides = own(".slide-content");
    if (!dots.length || !slides.length) return;

    function show(idx) {
      dots.forEach(function (d, i) {
        d.classList.toggle("active", i === idx);
        d.setAttribute("aria-pressed", i === idx ? "true" : "false");
      });
      slides.forEach(function (s, i) { s.style.display = i === idx ? "" : "none"; });
    }

    var list = dots[0].parentElement;
    if (list && /^(UL|OL)$/.test(list.tagName) && dots[0].tagName === "LI") {
      list.setAttribute("role", "group");
      if (!list.hasAttribute("aria-label")) list.setAttribute("aria-label", "Slides");
    }

    dots.forEach(function (d, i) {
      if (d.tagName !== "BUTTON") { d.setAttribute("role", "button"); d.tabIndex = 0; }
      if (!d.hasAttribute("aria-label")) d.setAttribute("aria-label", "Slide " + (i + 1) + " of " + dots.length);
      d.addEventListener("click", function () { show(i); });
      d.addEventListener("keydown", function (e) {
        var step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(i); }
        else if (step) {
          e.preventDefault();
          var j = (i + step + dots.length) % dots.length;
          show(j);
          dots[j].focus();
        }
      });
    });

    var start = dots.findIndex(function (d) { return d.classList.contains("active"); });
    show(start < 0 ? 0 : Math.min(start, slides.length - 1));
  });
})();
