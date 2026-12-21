/* Paper page: theme toggle, copy buttons, lazy videos.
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

  // A small "Copy" label with an icon in the top-right corner of each code
  // block; it reads "Copied" for 2 s after a click.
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
    var setState = function (icon, text) {
      btn.innerHTML = icon + '<span class="copy-text">' + text + "</span>";
    };
    setState(ICON_COPY, "Copy");
    btn.addEventListener("click", function () {
      copyText(code.textContent).then(function () {
        setState(ICON_CHECK, "Copied");
        btn.classList.add("copied");
        announce("Copied to clipboard");
      }, function () {
        setState(ICON_COPY, "Select and copy");
        announce("Copy failed. Select the text and copy it manually.");
      }).then(function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          setState(ICON_COPY, "Copy");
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
})();
