/* aniks22.github.io home: keep aniksahai.com's hero, replace everything under it with
   what Anik built: links, the YouTube video, short clips. Mounts inside Framer's
   "Feature Works" section the same way anik-folio/home-cv.js does, so Framer's layout holds.
   ponytail: content is the B/S/L arrays below; facts mirror aniksahai.com/llms.txt + LinkedIn. */
(function () {
  if (window.__makerHome) return; window.__makerHome = true;
  var I = "/framerusercontent.com/images/", P = I + "projects/", GH = "https://github.com/AnikS22/";

  // [title, tag, color, media, one line, links, fit?]
  var B = [
    ["Self-driving golf cart", "Robotics", "amber", I + "lRamgmULf2QHd5nO7cNT2LpLR5M.jpg|/media/golf-cart-steering.mp4#pair", "Turning a 2018 GEM e4 into an autonomous campus vehicle: drive-by-wire steering, throttle and brakes, ROS 2, and a Gazebo twin of FAU. Clip: the wheel turning on a command from the laptop.", [["Code", GH + "golf-cart-code"], ["Write-up", "/projects/golf-cart"]]],
    ["FLARE", "Robotics", "amber", P + "flare-arm-blocks.jpg#img", "A probe that warns a robot arm it's about to fail, in under 1 ms. AUC 0.73 on a real SO-101 arm.", [["Code", GH + "flare-vla"], ["Demo", "https://aniks22.github.io/flare-vla"], ["Paper", "/paper/flare"]]],
    ["Aperion", "Quantum · 3rd, IBM hackathon", "red", P + "aperion/wave_head.mp4#vid", "Full-wave inversion can image a brain bleed with portable ultrasound, but every iteration runs a wave simulation that takes hours. Aperion runs that wave step as quantum circuits, extended from 1D to 2D and 3D and run on IBM Heron. A classical 2D FWI baseline recovered the bleed (1576 vs 1578 m/s); gate twirling cut circuit error 78%.", [["Video", "https://youtu.be/VAjVTusDkTc"], ["Code", GH + "IBM_Qiskit_Fallfest"]]],
    ["FlyBench", "Lab tool", "green", P + "flybench/climbing.mp4#vid", "Turns fruit-fly videos into counts and stats for six behavior assays, right in the browser.", [["Try it", "https://aniks22.github.io/larvatrack/"], ["Code", GH + "larvatrack"]]],
    ["MidasMap", "Computer vision", "green", P + "midasmap/pipeline.png#fit", "Finds gold particles in electron-microscope images of synapses. 0.943 F1.", [["Live demo", "https://huggingface.co/spaces/AnikS22/MidasMap"], ["Code", GH + "MidasMap"]]],
    ["PhysMent", "AI · ICML 2026 workshop", "sky", P + "physment-page.jpg#fit", "Co-author. A benchmark where language models run experiments in 105 live MuJoCo physics environments.", [["Paper", "/paper/physment"], ["Write-up", "/projects/physment"]]],
    ["SunGuard", "Health AI", "green", P + "sunguard-logo.jpg#fit", "Skin-cancer photo screening app. Congressional App Challenge winner, FL-23.", [["Challenge", "https://www.congressionalappchallenge.us/25-FL23/"], ["Write-up", "/projects/sunguard"]]],
    ["Feeling the Frequency", "Neuro ML", "sky", P + "eeg/raw_signals_subject01.png#fit", "Reads what you're doing from a one-electrode EEG and a smartwatch: 85.5% across 31 people.", [["Code", GH + "EEG-Signal-CoLabs"], ["Write-up", "/projects/feeling-the-frequency"]]]
  ];
  // small stuff, one line each
  var S = [
    ["Who Do You Think You're Talking To?", "Second author: the same chatbot feels warmer when people think it's human.", [["Write-up", "/projects/who-do-you-think"]]],
    ["TDP-43 flies", "Fly study: oxidative stress and curcumin in an ALS model.", [["Follow-up", "/projects/bmaa-flies"]]],
    ["Health Lens AI", "2nd place + Unicorn Award, FAU Biotech Hackathon.", []]
  ];
  // The Ethics Lab: YouTube @ethics-lab + ethicslabs.ai/sitemap.xml (Dec 2026)
  var EL = "https://ethicslabs.ai/", YT = "https://youtu.be/";
  var ELPAGES = [["INKY", "inky"], ["For schools", "for-schools"], ["AI policy toolkit", "ai-policy"], ["Teacher resources", "teacher-resources"], ["Social Innovation Challenge", "challenge"], ["Chapters", "chapters"], ["Calendar", "calendar"], ["Partners", "partners"], ["Board", "board"], ["Our team", "our-team"], ["Join the team", "join-the-team"], ["Transparency", "transparency"], ["Subscribe", "subscribe"],
    ["Blog: humanoid robots & low-wage work", "blog/humanoid-robots-low-wage-workers"], ["Blog: NY's AI chatbot toy ban", "blog/new-york-ai-chatbot-toy-ban-explained"], ["Blog: who gets to say no to AI data centers", "blog/who-gets-to-say-no-to-ai-data-centers"]];
  var TOPICS = [["What is AI", "what-is-ai"], ["How AI works", "how-ai-works"], ["Deepfakes", "deepfakes"], ["Sycophancy", "ai-sycophancy"], ["Plagiarism & copyright", "plagiarism-and-copyright"], ["Art & creativity", "ai-art-and-creativity"], ["Data privacy", "data-privacy"], ["Cheating", "cheating-and-ai"], ["Practical tools", "practical-tools-and-uses"], ["Looking ahead", "looking-ahead"], ["AI glossary", "ai-glossary"]];
  // AuthAI: authai.health/sitemap.xml (Dec 2026)
  var AU = "https://authai.health/";
  var AUPAGES = [["Product", "product"], ["Suite", "suite"], ["Security", "security"], ["ROI calculator", "roi"], ["Get access", "access"], ["About", "about"], ["Blog", "blog"]];
  var AUBLOG = [["CMS-0057-F, explained", "cms-0057-f-explained"], ["Lumbar MRI prior-auth documentation", "lumbar-mri-prior-auth-documentation"], ["Prior-auth appeal letter template", "prior-auth-appeal-letter-template"], ["A prior-auth Chrome extension", "prior-authorization-chrome-extension"], ["Peer-to-peer reviews", "prior-auth-peer-to-peer-review"], ["Cutting ortho prior-auth denials", "reduce-prior-auth-denials-orthopedics"]];
  var L = [["GitHub", GH], ["YouTube: GAIN", "https://youtu.be/H4M-m93uZ-c"], ["Hugging Face", "https://huggingface.co/AnikS22"], ["LinkedIn", "https://www.linkedin.com/in/aniksahai"], ["Ethics Lab YouTube", "https://www.youtube.com/@ethics-lab"], ["FloodNav", "https://flood-nav-nine.vercel.app"], ["aniksahai.com", "https://aniksahai.com"], ["Email", "mailto:aksahai07@gmail.com"]];

  var C = { amber: "rgb(236,178,46)", green: "rgb(46,182,125)", sky: "rgb(54,197,240)", red: "rgb(224,30,90)" };
  var ext = function (u) { return /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""; };
  var links = function (ls) { return ls.map(function (l) { return '<a href="' + l[1] + '"' + ext(l[1]) + ">" + l[0] + (ext(l[1]) ? " ↗" : " →") + "</a>"; }).join(""); };
  var pills = function (base, ls) { return ls.map(function (l) { return '<a href="' + base + l[1] + '" target="_blank" rel="noopener">' + l[0] + "</a>"; }).join(""); };
  var photos = function (ls) { return '<div class="ph">' + ls.map(function (l) { return '<img src="/media/' + l[0] + '" alt="' + l[1] + '" loading="lazy">'; }).join("") + "</div>"; };
  function media(m, alt) {
    var src = m.split("#")[0], kind = m.split("#")[1];
    if (kind === "pair") { var two = src.split("|"); return '<div class="pair"><img src="' + two[0] + '" alt="' + alt + '" loading="lazy"><video src="' + two[1] + '" poster="' + two[1].replace(".mp4", ".jpg") + '" muted loop playsinline autoplay preload="metadata" aria-label="Steering wheel turning under computer control"></video></div>'; }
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
    '#mk .card img,#mk .card video{display:block;width:100%;aspect-ratio:16/10;object-fit:cover!important;border-bottom:1.5px solid #111212;background:#f2f0ec}' +
    '#mk .card.wide{grid-column:span 2}#mk .pair{--h:clamp(260px,30vw,380px);display:grid;grid-template-columns:minmax(0,1fr) calc(var(--h)*9/16);height:var(--h);border-bottom:1.5px solid #111212;overflow:hidden}' +
    '#mk .card .pair img,#mk .card .pair video{width:100%;height:100%;aspect-ratio:auto;object-fit:cover!important;border:0}#mk .card .pair video{border-left:1.5px solid #111212;background:#000}' +
    '@media(max-width:700px){#mk .card.wide{grid-column:auto}}' +
    '#mk .card img.fit{object-fit:contain!important;background:#fff;padding:8px}' +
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
    '#mk .org{margin-top:88px}#mk .org h2{font-size:clamp(40px,7vw,92px)}' +
    '#mk .two{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:28px;margin-top:28px;align-items:start}' +
    '#mk .two .yt{border:1.5px solid #111212;box-shadow:4px 4px 0 #111212}#mk .two p{margin:0 0 12px;font-size:16px;line-height:1.55;color:#2c2f31}' +
    '#mk .two ul{margin:0 0 4px;padding-left:18px}#mk .two li{font-size:15px;line-height:1.5;color:#2c2f31;margin:4px 0}' +
    '#mk .two .pic{width:100%;aspect-ratio:16/10;object-fit:cover!important;border:1.5px solid #111212;box-shadow:4px 4px 0 #111212;display:block}' +
    '#mk .sub{margin:36px 0 12px;font:500 13px "DM Mono",monospace;text-transform:uppercase;letter-spacing:-.02em;color:#5b5e60}' +
    '#mk .hd{display:flex;align-items:flex-end;gap:18px}#mk .hd .logo{height:clamp(48px,6vw,84px);width:auto}#mk h2 .wm{display:block;height:clamp(52px,7vw,96px);width:auto}' +
    '#mk .stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:28px;border:1.5px solid #111212;background:#fff;box-shadow:4px 4px 0 #111212}' +
    '#mk .stats div{padding:16px 18px;border-left:1.5px solid #111212;font:500 12px "DM Mono",monospace;text-transform:uppercase;color:#5b5e60}#mk .stats div:first-child{border-left:0}' +
    '#mk .stats b{display:block;font-family:"Flux Variable",sans-serif;font-weight:1000;font-size:clamp(34px,4.5vw,56px);line-height:1;color:#111212;margin-bottom:6px}' +
    '#mk .ph{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));grid-auto-flow:column;gap:14px;margin-top:28px}' +
    '#mk .ph img{width:100%;aspect-ratio:4/3;object-fit:cover!important;border:1.5px solid #111212;box-shadow:4px 4px 0 #111212;display:block}' +
    '#mk .pills{display:flex;flex-wrap:wrap;gap:8px}#mk .pills a{font:500 12px "DM Mono",monospace;text-transform:uppercase;color:#111212;text-decoration:none;border:1.5px solid #111212;padding:7px 11px;background:#fff}#mk .pills a:hover{background:#111212;color:#fff}' +
    '@media(max-width:860px){#mk .two{grid-template-columns:1fr}#mk .stats{grid-template-columns:repeat(2,minmax(0,1fr))}#mk .ph{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
    'section[data-framer-name="About"],footer[data-framer-name="CTA"],[data-framer-name="Header + Line"]{display:none!important}';

  function build() {
    var h = '<div id="mk"><div class="lab"><span>Things I\'ve built</span><span>code · video · links</span></div>' +
      "<h2>Stuff I made</h2>" +
      '<p class="lede">Robots, AI tools and lab software. Every one has code, a demo or a write-up.</p>' +
      '<div class="feat"><div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/H4M-m93uZ-c" title="GAIN robot video" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>' +
      '<div class="fb"><div><span class="tag" style="--c:' + C.amber + '"><i></i>Robotics · first author · submitted to ICRA 2027</span>' +
      "<h3>GAIN: a robot that opens doors and rides the elevator</h3>" +
      "<p>Ranger Mini 3 + xArm6 that works out it has to open a door or call an elevator, then does it. 90.8% door and 86.7% elevator success in Isaac Sim.</p></div>" +
      '<div class="ln">' + links([["YouTube", "https://youtu.be/H4M-m93uZ-c"], ["Code", GH + "utp_robot"], ["Real run", "/projects/gain-replay"], ["Write-up", "/projects/gain"]]) + "</div></div></div>" +
      '<div class="grid">' + B.map(function (b) {
        return '<div class="card' + (/#pair$/.test(b[3]) ? ' wide' : '') + '">' + media(b[3], b[0]) + '<div class="cb"><span class="tag" style="--c:' + C[b[2]] + '"><i></i>' + b[1] + "</span><h3>" + b[0] + "</h3><p>" + b[4] + '</p><div class="ln">' + links(b[5]) + "</div></div></div>";
      }).join("") + "</div>" +
      '<div class="org"><div class="lab"><span>The Ethics Lab + INKY</span><span>co-founder · 501(c)(3)</span></div><div class="hd"><img class="logo" src="/media/el-logo.png" alt=""><h2>The Ethics Lab</h2></div>' +
      '<div class="stats"><div><b>2,000+</b>students reached</div><div><b>20</b>schools</div><div><b>12</b>student chapters</div><div><b>10</b>filmed lessons</div></div>' +
      '<div class="two"><div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/9J8mLigPnro" title="The Ethics Lab: Creating Free AI Curriculum" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><div>' +
      "<p>A student-led 501(c)(3) I co-founded with Michael Gomez to make AI education free and classroom-ready. We built a ten-lesson AI literacy curriculum, filmed every lesson, and teach it at local schools.</p>" +
      "<p><b>INKY</b> is the AI tutor I built for it, and I'm the only human author of its code:</p><ul>" +
      "<li>A second model pass checks every draft for answer leaks and catches multi-turn jailbreaks.</li>" +
      "<li>Bayesian knowledge tracing, spaced repetition and teacher safeguarding alerts.</li>" +
      "<li>774 commits, ~130,000 lines of TypeScript and SQL.</li></ul>" +
      '<div class="ln">' + links([["Try INKY", EL + "inky"], ["How INKY is built", "/inky"], ["ethicslabs.ai", EL], ["YouTube", "https://www.youtube.com/@ethics-lab"]]) + "</div></div></div>" +
      photos([["el-class.jpg", "Anik teaching an Ethics Lab lesson to a middle-school class"], ["el-robot-crowd.jpg", "A whole grade of kids around Anik's robot dog demo"], ["el-discussion.jpg", "Students in an Ethics Lab discussion, a hand up"], ["el-robot-dog.jpg", "Anik with the robot dog in a school hallway"]]) +
      '<div class="sub">Teacher resources, one page per lesson</div><div class="pills">' + pills(EL + "teacher-resources/", TOPICS) + "</div>" +
      '<div class="sub">Everything else on ethicslabs.ai</div><div class="pills">' + pills(EL, ELPAGES) + "</div></div>" +
      '<div class="org"><div class="lab"><span>AuthAI</span><span>founder &amp; CEO · since Oct 2025</span></div><h2><img class="wm" src="/media/authai-logo.png" alt="AuthAI"></h2>' +
      '<div class="two"><img class="pic" src="/media/authai-clinic-1.jpg" alt="Anik walking a clinician through AuthAI on a tablet" loading="lazy"><div>' +
      "<p>Spellcheck for prior authorization. A Chrome extension reads the note a clinician is writing, checks it against that insurer's published criteria for the exact procedure, and underlines what's missing.</p><ul>" +
      "<li>A four-rung verification ladder cut false \u201ccriterion met\u201d verdicts from up to 9.7% to 0% on six of seven models (synthetic notes).</li>" +
      "<li>1st, Diamond Challenge New York regional, and international finalist.</li>" +
      "<li>DECA state 1st (Independent Business Plan), ICDC competitor; runner-up, FAU Business Pitch Competition.</li></ul>" +
      '<div class="ln">' + links([["authai.health", AU], ["Write-up", "/projects/authai"]]) + "</div></div></div>" +
      photos([["authai-clinic-2.jpg", "Anik and clinic staff testing AuthAI at a workstation"], ["../framerusercontent.com/images/projects/diamond.jpg", "Anik and judges with the Diamond Challenge check for AuthAI"]]) +
      '<div class="sub">On authai.health</div><div class="pills">' + pills(AU, AUPAGES) + "</div>" +
      '<div class="sub">AuthAI blog</div><div class="pills">' + pills(AU + "blog/", AUBLOG) + "</div></div>" +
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
