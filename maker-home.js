/* aniks22.github.io home: keep aniksahai.com's hero, replace everything under it with
   what Anik built: links, the YouTube video, short clips. Mounts inside Framer's
   "Feature Works" section the same way anik-folio/home-cv.js does, so Framer's layout holds.
   ponytail: content is the B/S/L arrays below; facts mirror aniksahai.com/llms.txt + LinkedIn. */
(function () {
  if (window.__makerHome) return; window.__makerHome = true;
  var I = "/framerusercontent.com/images/", P = I + "projects/", GH = "https://github.com/AnikS22/";

  // [title, tag, color, media, one line, links, fit?]
  var B = [
    ["Self-driving golf cart", "Robotics", "amber", I + "lRamgmULf2QHd5nO7cNT2LpLR5M.jpg#img", "Turning a 2018 GEM e4 into an autonomous campus vehicle: drive-by-wire steering, throttle and brakes, ROS 2, and a Gazebo twin of FAU.", [["Code", GH + "golf-cart-code"], ["Write-up", "/projects/golf-cart"]]],
    ["FLARE", "Robotics", "amber", P + "flare-arm-blocks.jpg#img", "A probe that warns a robot arm it's about to fail, in under 1 ms. AUC 0.73 on a real SO-101 arm.", [["Code", GH + "flare-vla"], ["Demo", "https://aniks22.github.io/flare-vla"], ["Paper", "/paper/flare"]]],
    ["INKY", "AI tutor", "sky", P + "inky-demo.jpg#img", "An AI tutor for high schoolers that won't hand over the answer. ~130k lines, sole human author.", [["Try it", "https://ethicslabs.ai/inky"], ["How it's built", "/inky"]]],
    ["AuthAI", "Health AI", "green", P + "diamond.jpg#img", "Chrome extension that checks clinical notes against insurers' prior-auth rules as you type. Diamond Challenge NY 1st.", [["authai.health", "https://authai.health"], ["Write-up", "/projects/authai"]]],
    ["FlyBench", "Lab tool", "green", P + "flybench/climbing.mp4#vid", "Turns fruit-fly videos into counts and stats for six behavior assays, right in the browser.", [["Try it", "https://aniks22.github.io/larvatrack/"], ["Code", GH + "larvatrack"]]],
    ["MidasMap", "Computer vision", "green", P + "midasmap/pipeline.png#fit", "Finds gold particles in electron-microscope images of synapses. 0.943 F1.", [["Live demo", "https://huggingface.co/spaces/AnikS22/MidasMap"], ["Code", GH + "MidasMap"]]],
    ["Eye Don't Lie", "Health AI", "green", P + "eye-dont-lie/hero.jpg#img", "On-phone diabetic retinopathy screening with a robot arm holding the iPhone. 1st in Florida, covered by AP.", [["Code", GH + "DR_Project"], ["Write-up", "/projects/eye-dont-lie"]]],
    ["SunGuard", "Health AI", "green", P + "sunguard-logo.jpg#fit", "Skin-cancer photo screening app. Congressional App Challenge winner, FL-23.", [["Challenge", "https://www.congressionalappchallenge.us/25-FL23/"], ["Write-up", "/projects/sunguard"]]],
    ["Feeling the Frequency", "Neuro ML", "sky", P + "eeg/raw_signals_subject01.png#fit", "Reads what you're doing from a one-electrode EEG and a smartwatch: 85.5% across 31 people.", [["Code", GH + "EEG-Signal-CoLabs"], ["Write-up", "/projects/feeling-the-frequency"]]],
    ["The Nose Knows", "Hardware", "amber", P + "nose/nose-on-coffee.jpg#img", "A 3D-printed electronic nose that smells coffee vs air.", [["Code", GH + "nose-knows"], ["Write-up", "/projects/nose-knows"]]]
  ];
  // small stuff, one line each
  var S = [
    ["Aperion", "3rd, IBM Quantum hackathon: quantum wave simulation for brain ultrasound, run on IBM Heron.", [["Video", "https://youtu.be/VAjVTusDkTc"], ["Code", GH + "IBM_Qiskit_Fallfest"]]],
    ["PhysMent", "Co-author, ICML 2026 workshop: LLMs running experiments in a live MuJoCo simulator.", [["Paper", "/paper/physment"]]],
    ["Who Do You Think You're Talking To?", "Second author: the same chatbot feels warmer when people think it's human.", [["Write-up", "/projects/who-do-you-think"]]],
    ["TDP-43 flies", "Fly study: oxidative stress and curcumin in an ALS model.", [["Follow-up", "/projects/bmaa-flies"]]],
    ["Health Lens AI", "2nd place + Unicorn Award, FAU Biotech Hackathon.", []]
  ];
  var L = [["GitHub", GH], ["YouTube: GAIN", "https://youtu.be/X6qEZlikzX4"], ["Hugging Face", "https://huggingface.co/AnikS22"], ["LinkedIn", "https://www.linkedin.com/in/aniksahai"], ["ethicslabs.ai", "https://ethicslabs.ai"], ["FloodNav", "https://flood-nav-nine.vercel.app"], ["aniksahai.com", "https://aniksahai.com"], ["Email", "mailto:aksahai07@gmail.com"]];

  var C = { amber: "rgb(236,178,46)", green: "rgb(46,182,125)", sky: "rgb(54,197,240)", red: "rgb(224,30,90)" };
  var ext = function (u) { return /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""; };
  var links = function (ls) { return ls.map(function (l) { return '<a href="' + l[1] + '"' + ext(l[1]) + ">" + l[0] + (ext(l[1]) ? " ↗" : " →") + "</a>"; }).join(""); };
  function media(m, alt) {
    var src = m.split("#")[0], kind = m.split("#")[1];
    if (kind === "vid") return '<video src="' + src + '" muted loop playsinline autoplay preload="metadata"></video>';
    return '<img src="' + src + '" alt="' + alt + '" loading="lazy"' + (kind === "fit" ? ' class="fit"' : "") + ">";
  }

  var CSS = '#mk{width:100%;max-width:1200px;margin:0 auto;padding:clamp(56px,8vw,120px) clamp(16px,4vw,40px) 120px;color:#111212;font-family:"Inter","Inter Display",sans-serif}' +
    '#mk .lab{display:flex;justify-content:space-between;gap:16px;padding-bottom:9px;border-bottom:1.5px solid #111212;font:500 13px "DM Mono",monospace;text-transform:uppercase;letter-spacing:-.02em}' +
    '#mk h2{font-family:"Flux Variable",sans-serif;font-weight:1000;font-size:clamp(48px,9vw,120px);line-height:.8;letter-spacing:-.025em;text-transform:uppercase;margin:22px 0 0}' +
    '#mk .lede{font-size:clamp(17px,1.8vw,21px);line-height:1.45;max-width:640px;margin:18px 0 0}' +
    '#mk .feat{margin-top:40px;border:1.5px solid #111212;box-shadow:6px 6px 0 #111212;background:#fff}' +
    '#mk .yt{position:relative;aspect-ratio:16/9;background:#000;border-bottom:1.5px solid #111212}#mk .yt iframe{position:absolute;inset:0;width:100%;height:100%;border:0}' +
    '#mk .fb{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 24px;padding:18px 20px}' +
    '#mk .fb h3{font-size:clamp(20px,2.2vw,26px);font-weight:700;letter-spacing:-.03em;margin:6px 0 0}#mk .fb p{margin:6px 0 0;font-size:15px;line-height:1.45;color:#3a3d3f;max-width:640px}' +
    '#mk .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:22px;margin-top:28px}' +
    '#mk .card{display:flex;flex-direction:column;border:1.5px solid #111212;background:#fff;box-shadow:4px 4px 0 #111212;transition:transform .2s,box-shadow .2s}' +
    '#mk .card:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 #111212}' +
    '#mk .card img,#mk .card video{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;border-bottom:1.5px solid #111212;background:#f2f0ec}' +
    '#mk .card img.fit{object-fit:contain;background:#fff;padding:8px}' +
    '#mk .cb{display:flex;flex-direction:column;flex:1;padding:16px 18px 18px}#mk .cb h3{font-size:21px;font-weight:700;letter-spacing:-.03em;margin:10px 0 6px}' +
    '#mk .cb p{margin:0;font-size:15px;line-height:1.45;color:#3a3d3f}' +
    '#mk .tag{display:inline-flex;align-items:center;gap:6px;font:500 12px "DM Mono",monospace;text-transform:uppercase;letter-spacing:-.02em}#mk .tag i{width:9px;height:9px;border-radius:50%;background:var(--c)}' +
    '#mk .ln{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:auto;padding-top:14px;font:500 13px "DM Mono",monospace;text-transform:uppercase;letter-spacing:-.02em}' +
    '#mk .ln a{color:#111212;text-decoration:none;border-bottom:1.5px solid rgb(224,30,90)}#mk .ln a:hover{color:rgb(224,30,90)}' +
    '#mk .small{margin-top:64px}#mk .small ul{list-style:none;margin:0;padding:0}' +
    '#mk .small li{display:grid;grid-template-columns:minmax(0,260px) minmax(0,1fr) auto;gap:8px 24px;align-items:baseline;padding:14px 0;border-bottom:1px solid #dfe1e2}' +
    '#mk .small b{font-size:17px;letter-spacing:-.02em}#mk .small span{font-size:15px;line-height:1.45;color:#3a3d3f}#mk .small .ln{margin:0;padding:0}' +
    '#mk .out{margin-top:64px;display:flex;flex-wrap:wrap;gap:10px}' +
    '#mk .out a{font:500 13px "DM Mono",monospace;text-transform:uppercase;color:#111212;text-decoration:none;border:1.5px solid #111212;padding:9px 14px;background:#fff}#mk .out a:hover{background:#111212;color:#fff}' +
    '@media(max-width:760px){#mk .small li{grid-template-columns:1fr}}' +
    'section[data-framer-name="About"],footer[data-framer-name="CTA"],[data-framer-name="Header + Line"]{display:none!important}';

  function build() {
    var h = '<div id="mk"><div class="lab"><span>Things I\'ve built</span><span>code · video · links</span></div>' +
      "<h2>Stuff I made</h2>" +
      '<p class="lede">Robots, AI tools and lab software. Every one has code, a demo or a write-up.</p>' +
      '<div class="feat"><div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/X6qEZlikzX4" title="GAIN robot video" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>' +
      '<div class="fb"><div><span class="tag" style="--c:' + C.amber + '"><i></i>Robotics · first author · submitted to ICRA 2027</span>' +
      "<h3>GAIN: a robot that opens doors and rides the elevator</h3>" +
      "<p>Ranger Mini 3 + xArm6 that works out it has to open a door or call an elevator, then does it. 90.8% door and 86.7% elevator success in Isaac Sim.</p></div>" +
      '<div class="ln">' + links([["YouTube", "https://youtu.be/X6qEZlikzX4"], ["Code", GH + "utp_robot"], ["Real run", "/projects/gain-replay"], ["Write-up", "/projects/gain"]]) + "</div></div></div>" +
      '<div class="grid">' + B.map(function (b) {
        return '<div class="card">' + media(b[3], b[0]) + '<div class="cb"><span class="tag" style="--c:' + C[b[2]] + '"><i></i>' + b[1] + "</span><h3>" + b[0] + "</h3><p>" + b[4] + '</p><div class="ln">' + links(b[5]) + "</div></div></div>";
      }).join("") + "</div>" +
      '<div class="small"><div class="lab"><span>Also</span><span>research &amp; hackathons</span></div><ul>' + S.map(function (s) {
        return "<li><b>" + s[0] + "</b><span>" + s[1] + '</span><div class="ln">' + links(s[2]) + "</div></li>";
      }).join("") + "</ul></div>" +
      '<div class="out">' + L.map(function (l) { return '<a href="' + l[1] + '"' + ext(l[1]) + ">" + l[0] + "</a>"; }).join("") + "</div></div>";
    var d = document.createElement("div"); d.innerHTML = h; return d.firstChild;
  }

  function mount() {
    if (document.getElementById("mk")) return true;
    var sec = document.querySelector('[data-framer-name="Feature Works"]');
    if (!sec) return false;
    if (!document.getElementById("mk-css")) { var s = document.createElement("style"); s.id = "mk-css"; s.textContent = CSS; document.head.appendChild(s); }
    sec.innerHTML = ""; sec.style.height = "auto"; sec.style.minHeight = "0"; sec.style.overflow = "visible";
    sec.appendChild(build());
    return true;
  }
  function start() {
    if (mount()) return;
    var obs = new MutationObserver(function () { if (mount()) obs.disconnect(); });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { obs.disconnect(); }, 15000);
  }
  if (document.readyState === "complete") setTimeout(start, 500);
  else window.addEventListener("load", function () { setTimeout(start, 500); });
})();
