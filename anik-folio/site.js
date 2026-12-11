/* Scroll behavior for the hand-built pages. Everything is opt-in by class, and
   nothing hides unless motion is welcome and the observer exists. */
(function () {
  var calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var $ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  $(".letters").forEach(function (h) {
    var text = h.textContent;
    h.setAttribute("aria-label", text);
    h.textContent = "";
    var i = 0;
    // letters live inside per-word wrappers, so a heading only ever breaks between words
    text.split(" ").forEach(function (word) {
      var w = document.createElement("b");
      w.className = "word";
      word.split("").forEach(function (c) {
        var s = document.createElement("span");
        s.textContent = c;
        s.setAttribute("aria-hidden", "true");
        s.style.setProperty("--i", i++);
        w.appendChild(s);
      });
      h.appendChild(w);
    });
  });

  function countUp(n) {
    var m = /^([\d,.]+)(\D*)$/.exec(n.textContent);
    if (!m) return;
    var raw = m[1].replace(/,/g, ""), goal = parseFloat(raw), places = (raw.split(".")[1] || "").length;
    var t0 = performance.now();
    (function tick(t) {
      var k = Math.min(1, (t - t0) / 1100);
      k = 1 - Math.pow(1 - k, 3);
      n.textContent = (goal * k).toLocaleString("en-US", { minimumFractionDigits: places, maximumFractionDigits: places }) + m[2];
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }

  if (!calm && "IntersectionObserver" in window) {
    document.documentElement.classList.add("anim");
    var io = new IntersectionObserver(function (hits) {
      hits.forEach(function (h) {
        if (!h.isIntersecting) return;
        h.target.classList.add("in");
        io.unobserve(h.target);
        if (h.target.hasAttribute("data-count")) countUp(h.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    $(".rv,.wipe,.letters,[data-count]").forEach(function (n) { io.observe(n); });
  }

  // scroll-scrubbed: active step plus its panel, sideways strips, photo drift
  var steps = $(".step"), pics = $(".photo img"), strips = $(".strip div"), rails = $("[data-rail]"), queued = false;
  function frame() {
    queued = false;
    var vh = window.innerHeight, line = vh * 0.5;
    $(".pinned").forEach(function (pin) {
      var own = $(".step", pin), panels = $(".stage .photo,.stage [data-panel]", pin), on = 0;
      own.forEach(function (s, i) { if (s.getBoundingClientRect().top < line) on = i; });
      own.forEach(function (s, i) { s.classList.toggle("on", i === on); });
      panels.forEach(function (p, i) { p.classList.toggle("on", i === on); });
      var rail = pin.querySelector("[data-rail]");
      if (rail) {
        var b = pin.getBoundingClientRect();
        rail.style.transform = "scaleY(" + Math.max(0, Math.min(1, (line - b.top) / b.height)) + ")";
      }
    });
    if (calm) return;
    pics.forEach(function (img) {
      var box = img.parentNode.getBoundingClientRect();
      if (box.bottom < 0 || box.top > vh) return;
      var k = (box.top + box.height / 2 - vh / 2) / vh;
      img.style.transform = "translateY(" + (k * box.height * 0.12).toFixed(1) + "px)";
    });
    strips.forEach(function (t) {
      var b = t.getBoundingClientRect();
      if (b.bottom > 0 && b.top < vh) t.style.transform = "translateX(" + (-(vh - b.top) * 0.75).toFixed(1) + "px)";
    });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  frame();
})();
