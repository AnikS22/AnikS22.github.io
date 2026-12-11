(function () {
  if (window.__anikContactControls) return;
  window.__anikContactControls = true;

  var actions = {
    email: "mailto:Aksahai07@gmail.com",
    phone: "tel:+15618976001"
  };
  var titles = { email: "Email Aksahai07@gmail.com", phone: "Call +1 (561) 897-6001" };
  var ICON = {
    email: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>'
  };
  // Text the template's round contact pills can carry (Framer renders them
  // lower-case and uppercases with CSS), plus the glyphs an older version wrote.
  var CODES = { gh: 1, "in": 1, ph: 1, em: 1, "✉": 1, "☎": 1 };

  function pillOf(leaf) {
    var n = leaf;
    for (var i = 0; i < 8 && n; i++, n = n.parentElement) {
      if (typeof n.className === "string" && /-container(?:\s|$)/.test(n.className)) return n;
    }
    return null;
  }

  // Idempotent: only touches leaves that still hold a code, so the observer
  // below settles after one pass and React re-renders just get converted again.
  function update(root) {
    var groups = [];
    (root || document).querySelectorAll("p, span").forEach(function (leaf) {
      if (leaf.children.length || !CODES[(leaf.textContent || "").trim().toLowerCase()]) return;
      var pill = pillOf(leaf);
      if (!pill || !pill.parentElement) return;
      var g = groups.filter(function (x) { return x.parent === pill.parentElement; })[0];
      if (!g) groups.push(g = { parent: pill.parentElement, pills: [] });
      if (!g.pills.some(function (x) { return x.pill === pill; })) g.pills.push({ pill: pill, leaf: leaf });
    });
    groups.forEach(function (g) {
      // already-converted pills in this group keep their slot
      var done = [].slice.call(g.parent.children).filter(function (c) { return c.dataset && c.dataset.contactAction; });
      g.pills.forEach(function (p) {
        var kind = done.length === 0 ? "email" : done.length === 1 ? "phone" : null;
        if (!kind) { p.pill.style.display = "none"; return; }
        p.leaf.innerHTML = ICON[kind];
        p.pill.dataset.contactAction = kind;
        p.pill.title = titles[kind];
        p.pill.setAttribute("aria-label", titles[kind]);
        done.push(p.pill);
      });
    });
  }

  document.addEventListener("click", function (event) {
    var control = event.target.closest && event.target.closest("[data-contact-action]");
    if (!control) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    window.location.href = actions[control.dataset.contactAction];
  }, true);

  // Framer hydrates (and the mobile menu mounts) after load, so keep watching.
  // ponytail: one debounced full-document pass per mutation burst; scope it to
  // the nav if this ever shows up in a profile.
  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }
  // Framer pages collapse their nav to MENU below 1200px and the Contact button goes
  // with it. Add a matching one at body level, leaving the hydrated nav alone (see
  // book-cta.js). Pages with the shared bar already have theirs (build-topbar.py).
  function contactButton() {
    if (window.__anikTopbar || !document.body) return;
    var st = document.createElement("style");
    st.textContent = "#anik-contact{display:none;position:fixed;top:8px;right:16px;z-index:2147483000;height:32px;padding:0 12px;align-items:center;gap:8px;background:#fff;color:#111212;border:1px solid #111212;font:13px/1 'DM Mono',ui-monospace,Menlo,monospace;letter-spacing:.02em;text-transform:uppercase;text-decoration:none}@media(max-width:1199.98px){#anik-contact{display:inline-flex}}";
    var a = document.createElement("a");
    a.id = "anik-contact";
    a.href = "/contact";
    a.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-9 12-9 12Z"/></svg>Contact';
    document.body.appendChild(st);
    document.body.appendChild(a);
  }
  if (document.body) contactButton(); else document.addEventListener("DOMContentLoaded", contactButton);

  update();
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();
