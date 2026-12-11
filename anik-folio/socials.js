/* The one list of where to find Anik. Renders a footer strip at the end of every
   page, and fills any [data-socials] grid (the contact page). Edit links here. */
(function () {
  if (window.__anikSocials) return;
  window.__anikSocials = true;

  var ME = [
    ["LinkedIn", "https://www.linkedin.com/in/aniksahai/", "in/aniksahai"],
    ["GitHub", "https://github.com/AnikS22", "AnikS22"],
    ["Instagram", "https://www.instagram.com/anik.so7/", "@anik.so7"],
    ["X", "https://x.com/n1kdev", "@n1kdev"]
  ];
  var LAB = [
    ["The Ethics Lab", "https://ethicslabs.ai", "ethicslabs.ai"],
    ["Lab on YouTube", "https://www.youtube.com/@ethics-lab", "@ethics-lab"],
    ["Lab on Instagram", "https://www.instagram.com/the_ethics_lab", "@the_ethics_lab"],
    ["Lab on LinkedIn", "https://www.linkedin.com/company/the-ethics-lab/", "the-ethics-lab"],
    ["The Step One Podcast", "https://podcasts.apple.com/us/podcast/can-ai-be-trusted-healthcare-ethics-and/id1895502241?i=1000788073320", "my interview"]
  ];

  var css = document.createElement("style");
  css.textContent =
    "#anik-socials{position:relative;z-index:2;background:#111212;color:#fff;padding:22px clamp(16px,5vw,56px);font:12.5px/1.4 'DM Mono','Mono',monospace}" +
    "#anik-socials div{max-width:1120px;margin:auto;display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center}" +
    "#anik-socials b{font-weight:500;color:rgba(255,255,255,.6);margin-right:auto}" +
    "#anik-socials a{color:#fff;text-decoration:underline;text-underline-offset:3px}" +
    "#anik-socials a:hover{color:#36C5F0}" +
    "[data-socials]{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}" +
    "[data-socials] a{display:block;padding:16px 18px;border:1.5px solid #111212;background:#fff;color:#111212;text-decoration:none;transition:translate .15s ease,box-shadow .15s ease}" +
    "[data-socials] a:hover{translate:-3px -3px;box-shadow:5px 5px 0 #111212}" +
    "[data-socials] b{display:block;font-size:17px;font-weight:700;letter-spacing:-.01em}" +
    "[data-socials] span{display:block;margin-top:3px;font:12.5px 'Mono',monospace;color:#5b5e60}";
  document.head.appendChild(css);

  function link(item) {
    var a = document.createElement("a");
    a.href = item[1];
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  function render() {
    [["me", ME], ["lab", LAB]].forEach(function (group) {
      var grid = document.querySelector('[data-socials="' + group[0] + '"]');
      if (!grid) return;
      group[1].forEach(function (item) {
        var a = link(item), name = document.createElement("b"), handle = document.createElement("span");
        name.textContent = item[0];
        handle.textContent = item[2];
        a.appendChild(name);
        a.appendChild(handle);
        grid.appendChild(a);
      });
    });

    var strip = document.createElement("footer");
    strip.id = "anik-socials";
    var row = document.createElement("div");
    var who = document.createElement("b");
    who.textContent = "Anik Sahai · find me";
    row.appendChild(who);
    ME.concat(LAB.slice(0, 2)).forEach(function (item) {
      var a = link(item);
      a.textContent = item[0];
      row.appendChild(a);
    });
    strip.appendChild(row);
    document.body.appendChild(strip);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
