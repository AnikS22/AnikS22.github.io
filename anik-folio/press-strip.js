/* "As seen on" marquee for the Framer home page. Injected after hydration and
   re-inserted if React ever drops it, same body-level-safe approach as book-cta.js.
   ponytail: the outlet list also lives, server-rendered, in awards.html — two
   copies of 8 links beats a build step or a fetch; sync both when adding one. */
(function () {
  if (window.__anikPress) return;
  window.__anikPress = true;

  var IMG = "/framerusercontent.com/images/press/";
  var OUTLETS = [
    ["Inc.", "inc.png", "https://www.inc.com/georgia-fearn/america-startup-boom-just-hit-record-high-criticis-say-not-what-it-seems/91381351"],
    ["The Step One Podcast", "steponepod.png", "https://podcasts.apple.com/us/podcast/can-ai-be-trusted-healthcare-ethics-and/id1895502241?i=1000788073320"],
    ["GoDaddy", "godaddy.png", "https://www.godaddy.com/research/discover-the-most-entrepreneurial-cities-of-2026/"],
    ["Florida Weekly", "floridaweekly.png", "https://www.floridaweekly.com/articles/fort-myers-arts-and-entertainment-news/fort-myers/bonita-springs/spotlight-on-success/"],
    ["Associated Press", "apnews.png", "https://www.csmonitor.com/USA/Education/2024/0507/Florida-school-creative-curriculum-inspires"],
    ["Venture Tech Chronicle", "vtchronicle.png", "https://www.vtchronicle.com/blog/the-next-generation-of-founders-takes-flight-at-faus-2026-business-pitch-competition"],
    ["Congressional App Challenge", "cac.png", "https://www.congressionalappchallenge.us/25-FL23/"],
    ["FAU", "fau.png", "https://adhus.fau.edu/news/science-fair-regionals-awards-23/"]
  ];

  var CSS =
    "#anik-press{padding:30px 0 18px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace}" +
    "#anik-press .ap-label{max-width:1200px;margin:0 auto 12px;padding:0 clamp(18px,5vw,56px);" +
      "font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:#7a7d7f}" +
    "#anik-press .ap-mask{position:relative;overflow:hidden;padding:6px 0;background:transparent;" +
      "-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);" +
      "mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}" +
    "#anik-press .ap-track{display:flex;width:max-content;gap:18px;padding-left:18px;animation:anikPress 52s linear infinite}" +
    "#anik-press .ap-mask:hover .ap-track,#anik-press .ap-mask:focus-within .ap-track{animation-play-state:paused}" +
    "@keyframes anikPress{from{transform:translateX(0)}to{transform:translateX(-33.333%)}}" +
    "#anik-press a{flex:none;display:inline-flex;align-items:center;gap:12px;padding:11px 22px 11px 11px;" +
      "border:2px solid #111212;border-radius:999px;background:#fff;color:#111212;text-decoration:none;" +
      "font-size:14px;letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;transition:background .16s ease}" +
    "#anik-press a:hover,#anik-press a:focus-visible{background:#A4E5F8}" +
    "#anik-press img{width:34px;height:34px;border-radius:50%;object-fit:cover;background:#fff;display:block}" +
    "@media(prefers-reduced-motion:reduce){#anik-press .ap-track{animation:none}#anik-press .ap-mask{overflow-x:auto}}";

  function style() {
    if (document.getElementById("anik-press-css")) return;
    var el = document.createElement("style");
    el.id = "anik-press-css";
    el.textContent = CSS;
    (document.head || document.documentElement).appendChild(el);
  }

  function build() {
    var sec = document.createElement("section");
    sec.id = "anik-press";
    sec.setAttribute("aria-label", "Press coverage");

    var label = document.createElement("div");
    label.className = "ap-label";
    label.textContent = "/ As seen on";

    var mask = document.createElement("div");
    mask.className = "ap-mask";
    var track = document.createElement("div");
    track.className = "ap-track";

    // three passes so the -33.333% loop is seamless
    for (var pass = 0; pass < 3; pass++) {
      for (var i = 0; i < OUTLETS.length; i++) {
        var o = OUTLETS[i];
        var a = document.createElement("a");
        a.href = o[2];
        a.target = "_blank";
        a.rel = "noopener";
        if (pass > 0) a.setAttribute("aria-hidden", "true");
        var img = document.createElement("img");
        img.src = IMG + o[1];
        img.alt = "";
        img.loading = "lazy";
        a.appendChild(img);
        a.appendChild(document.createTextNode(o[0]));
        track.appendChild(a);
      }
    }

    mask.appendChild(track);
    sec.appendChild(label);
    sec.appendChild(mask);
    return sec;
  }

  function hero() {
    return (
      document.querySelector('[data-framer-name="Hero Section"]') ||
      document.querySelector('[data-framer-name="Hero + About"]')
    );
  }

  function mount() {
    if (document.getElementById("anik-press")) return true;
    var h = hero();
    if (!h || !h.parentNode) return false;
    style();
    h.parentNode.insertBefore(build(), h.nextSibling);
    return true;
  }

  function start() {
    if (mount()) return;
    var obs = new MutationObserver(function () {
      if (mount()) obs.disconnect();
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    // hydration can swap the subtree out from under us; give up after 15s
    setTimeout(function () {
      obs.disconnect();
    }, 15000);
  }

  // let Framer hydrate first, then insert
  if (document.readyState === "complete") setTimeout(start, 400);
  else window.addEventListener("load", function () { setTimeout(start, 400); });
})();
