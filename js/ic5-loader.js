
(function () {
  "use strict";
  var root = document.documentElement;
  var overlay = document.getElementById("ic5-loader");
  if (!overlay) { root.classList.remove("ic5-loading"); return; }
  var finished = false;
  function finishLoading() {
    if (finished) return;
    finished = true;
    overlay.classList.add("ic5-loader-hidden");
    root.classList.remove("ic5-loading");
    window.setTimeout(function () {
      if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 700);
  }
  if (document.readyState === "complete") {
    window.setTimeout(finishLoading, 250);
  } else {
    window.addEventListener("load", function () {
      window.setTimeout(finishLoading, 300);
    }, { once: true });
  }
  // Fail-safe: never leave the visitor behind a loading screen.
  window.setTimeout(finishLoading, 6500);
})();
