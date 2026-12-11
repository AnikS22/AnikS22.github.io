/* "Book a call" CTA -> cal.com. Injected at body level so it never touches the
   hydrated Framer nav (that's what froze the renderer before). Works identically
   on the Framer SSR pages and the standalone shadow-bar pages. */
(function () {
  if (window.__anikBook) return;
  window.__anikBook = true;
  var URL = "/meet";

  function make(text, big) {
    var a = document.createElement("a");
    a.href = URL;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = text;
    a.setAttribute("aria-label", "Book a call on Cal.com");
    a.style.cssText =
      "position:fixed;z-index:2147483100;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;" +
      "letter-spacing:.02em;text-decoration:none;border:2px solid #111212;border-radius:999px;" +
      "background:" + (big ? "#111212" : "#fff") + ";color:" + (big ? "#fff" : "#111212") + ";" +
      "box-shadow:3px 4px 0 rgba(17,18,18,.9);transition:transform .16s ease,box-shadow .16s ease;" +
      (big
        ? "left:50%;bottom:26px;transform:translateX(-50%);padding:14px 26px;font-size:15px;font-weight:600;"
        : "right:22px;bottom:22px;padding:11px 18px;font-size:13px;");
    a.onmouseenter = function () {
      a.style.transform = (big ? "translateX(-50%) " : "") + "translateY(-2px)";
      a.style.boxShadow = "4px 6px 0 rgba(17,18,18,.95)";
    };
    a.onmouseleave = function () {
      a.style.transform = big ? "translateX(-50%)" : "none";
      a.style.boxShadow = "3px 4px 0 rgba(17,18,18,.9)";
    };
    return a;
  }

  function mount() {
    var body = document.body;
    if (!body) return;
    body.appendChild(make("Book a call", false));
    // contact page gets a second, prominent CTA (centered, filled).
    if (/contact/.test(location.pathname)) {
      body.appendChild(make("Book a call →", true));
    }
  }

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
