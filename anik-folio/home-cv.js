/* Replaces the Framer "Featured Works" block on the home page with Research,
   Experience, Volunteering and Schooling.

   Renders INSIDE the original <section> instead of next to it: that section is
   `display:flex;flex-flow:column;width:100%` in Framer's own CSS, so reusing it
   keeps the layout Framer already computed. A sibling div got swallowed.

   Visual language comes from the hero and about sections: square corners, ink
   outlines, hard shadows, Flux Variable headlines, DM Mono labels, and the four
   about-section pill colors, kept small so the photos and results lead. Those
   colors mean the same thing here: amber is robotics, green is healthcare and
   neuroscience, red is the policy strip word, sky is the rest.
   ponytail: to bring Featured Works back, drop the <script> tag in index.html. */
(function () {
  if (window.__anikCV) return;
  window.__anikCV = true;

  var IMG = "/framerusercontent.com/images/";

  var THREADS = {
    policy: { color: "rgb(190,150,235)", label: "AI Policy", hidden: true },
    robots: { color: "rgb(236,178,46)", label: "Robotics" },
    health: { color: "rgb(46,182,125)", label: "Healthcare" },
    applied: { color: "rgb(54,197,240)", label: "Applied AI" },
    quantum: { color: "rgb(224,30,90)", label: "Other", hidden: true }
  };

  // Everything below is sourced from /projects, /awards and the papers themselves.
  var IMGP = IMG + "projects/";

  var PROOF = [
    { value: "School Board", label: "public comment on AI in Palm Beach County schools" },
    { value: "2,000+ students", label: "taught free AI literacy through The Ethics Lab" },
    { value: "Model AI policy", label: "drafted for Florida school districts" },
    { value: "NSDA Nationals", label: "Congressional Debate competitor" }
  ];

  var PHOTOS = [
    { src: "lab-hood.jpg", alt: "Anik in a lab coat and gloves, pipetting at a fume hood", caption: "In the lab", pos: "55% 40%" },
    { src: "lab-neurosurgery.jpg", alt: "Anik and a colleague working with a robotic instrument under surgical light", caption: "Robotic surgery", pos: "40% 40%" },
    { src: "lab-robodog.jpg", alt: "Anik at a standing desk in a lab with a quadruped robot", caption: "The workspace", whole: true }
  ];

  var PROJECTS = [
    {
      wide: true,
      thread: "policy",
      tag: "AI Policy",
      status: "Advocacy",
      title: "AI in Schools",
      long: "Policy, public comment and talks",
      image: "/framerusercontent.com/images/speaking/board-room.jpg",
      alt: "Anik speaking into the microphone during public comment at a school board meeting",
      pos: "50% 40%",
      desc: "Schools are writing AI rules for students without asking them. I drafted a model AI policy for Florida districts and spoke during public comment at the Palm Beach County School Board.",
      stats: [
        ["Nov 2026", "public comment, Palm Beach County School Board"],
        ["Model policy", "drafted for Florida school districts"],
        ["2,000+", "students taught free AI literacy"]
      ],
      moreLabel: "the talks",
      notes: [
        "<b>Nobody asked the students:</b> AI policy in schools.",
        "<b>Same chatbot, different label:</b> AI disclosure and trust.",
        "<b>It worked in sim:</b> testing AI that acts in the real world."
      ],
      links: [["speaking", "/speaking"]]
    },
    {
      wide: true,
      thread: "applied",
      tag: "Nonprofit",
      status: "Co-founder",
      title: "The Ethics Lab",
      long: "With Michael Gomez, since Nov 2025",
      image: "/framerusercontent.com/images/77vnsoqQ0X6oMVSzYgh7nMkdh0.jpg",
      alt: "The Ethics Lab banner with INKY, its mascot",
      desc: "Making AI legible to the people who'll inherit it, with free curriculum, workshops, and an AI assistant built for schools.",
      stats: [
        ["501(c)(3)", "nonprofit, run by students"],
        ["INKY", "our AI study tutor, in private beta"]
      ],
      links: [["full project", "/projects/the-ethics-lab"], ["INKY's engineering", "/inky"], ["ethicslabs.ai", "https://ethicslabs.ai"]]
    },
    {
      wide: true,
      thread: "robots",
      tag: "Robotics",
      status: "First author, under review",
      title: "GAIN",
      long: "Grounded Active Interactive Navigation",
      video: "gain.mp4",
      poster: "gain-poster.jpg",
      alt: "A robot arm opening a door and pressing an elevator button",
      desc: "A robot that works out it has to open the door or call the elevator, and then does it.",
      stats: [
        ["90.8%", "door trials completed, in Isaac Sim"],
        ["86.7%", "elevator trials in sim, vs 41.7% for a plain VLM"],
        ["85%", "long missions chaining both, in sim"]
      ],
      notes: [
        "A foundation model decides what has to change in the environment; separate grounding and control modules decide where and how to act.",
        "Tested in Isaac Sim (ROS 2 / Nav2), then on a Ranger Mini 3 with an xArm6 that rides elevators between floors in a campus building.",
        "With Dr. Minghan Wei at FAU's SIMA Lab. Submitted to IEEE ICRA 2027."
      ],
      links: [["full project", "/projects/gain"], ["code", "https://github.com/AnikS22/utp_robot"]]
    },
    {
      wide: true,
      thread: "robots",
      tag: "Robotics",
      status: "Active",
      title: "Self-driving golf cart",
      long: "2018 GEM e4, with Dr. Hahn at FAU",
      image: "/framerusercontent.com/images/lRamgmULf2QHd5nO7cNT2LpLR5M.jpg",
      alt: "Anik sitting beside the FAU autonomous golf cart, labeled as an experimental autonomous vehicle",
      pos: "60% 50%",
      desc: "Turning an electric cart into a vehicle that drives itself, built from the control stack up.",
      stats: [
        ["Full stack", "wiring, firmware, ROS nodes, perception"],
        ["Drive-by-wire", "steering and braking under computer control first"]
      ],
      links: [["full project", "/projects/golf-cart"]]
    },
    {
      wide: true,
      thread: "health",
      tag: "Entrepreneurship",
      status: "Founder & CEO",
      sticker: "runner-up at FAU!",
      title: "AuthAI",
      long: "Prior authorization for orthopedic practices",
      image: IMGP + "authai-check.jpg",
      alt: "Anik on stage with judges, holding the AuthAI check at the FAU Business Pitch Competition",
      pos: "50% 45%",
      desc: "My dad is a physician, and I watched him stay up late fighting prior-authorization forms. AuthAI drafts clinical notes and checks them against insurers' prior-auth rules.",
      stats: [
        ["1st place", "Diamond Challenge NY regional; international finalist"],
        ["State 1st", "DECA Independent Business Plan"],
        ["Runner-up", "FAU Business Pitch, Student Track"]
      ],
      moreLabel: "why I started it",
      notes: [
        "AuthAI pulled me into pitch competitions and a lot of conversations with doctors.",
        "It also showed me where I care most about AI: places where a wrong answer actually hurts someone."
      ],
      links: [
        ["full project", "/projects/authai"],
        ["pitch coverage", "https://www.vtchronicle.com/blog/the-next-generation-of-founders-takes-flight-at-faus-2026-business-pitch-competition"],
        ["podcast", "https://podcasts.apple.com/us/podcast/can-ai-be-trusted-healthcare-ethics-and/id1895502241?i=1000788073320"]
      ]
    }
  ];

  var MORE_WORK = [
    {
      image: IMGP + "fly-two-hit.jpg",
      thread: "health",
      status: "Protocol written",
      title: "BMAA × TDP-43 flies",
      desc: "Does a Florida cyanobacteria toxin tip ALS-model flies into motor decline, and does L-serine block it?",
      href: "/projects/bmaa-flies"
    },
    {
      image: IMGP + "midasmap.png",
      thread: "health",
      status: "Built",
      title: "MidasMap",
      desc: "Finds gold particles in electron-microscope images of synapses, so nobody has to count them by hand.",
      href: "/projects/midasmap"
    },
    {
      image: IMGP + "larva.jpg",
      thread: "health",
      status: "Built",
      title: "FlyBench",
      desc: "All my biology data-annotation tools in one place, from LarvaTrack to five more fly-assay tools.",
      href: "/projects/flybench"
    }
  ];

  var PUBLICATIONS = [
    {
      status: "Published",
      title: "PhysMent: An Interactive Approach for LLM Reasoning in Physics Problems",
      authors: "J. Chan, U. Jha, X. Yang, A. Jarajapu, <b>A. Sahai</b>, E. Hu, R. J. Deepak, S. Saravalle, A. Shah",
      venue: "Third AI for MATH Workshop, ICML 2026",
      href: "/paper/physment"
    },
    {
      status: "Under review",
      title: "GAIN: Grounded Active Interactive Navigation",
      authors: "<b>A. Sahai</b> (first author), with Dr. Minghan Wei",
      venue: "Submitted to IEEE ICRA 2027",
      href: "/projects/gain"
    },
    {
      status: "Under review",
      title: "Who Do You Think You're Talking To? How Disclosed Partner Identity Shapes Relational Communication With AI Among College Students",
      authors: "V. Borio, <b>A. Sahai</b>",
      venue: "IRB-approved study, 60 college students across three sessions",
      href: "/projects/who-do-you-think"
    }
  ];

  var AWARDS = [
    ["Florida Blue Key", "Finalist, Congressional Debate", "Oct 2026"],
    ["IBM Quantum Hackathon", "3rd place, Florida Qiskit Fall Fest", "Oct 2026"],
    ["Diamond Challenge", "1st place, New York regional; International Finalist", "2026"],
    ["Congressional App Challenge", "Winner, FL-23, for SunGuard", "Dec 2025"],
    ["FAU Business Pitch Competition", "Student Track runner-up, AuthAI", "2026"],
    ["NSDA National Tournament", "Qualifier", "Jun 2026"]
  ];

  // start/end are "YYYY-MM"; end omitted means present. Duration is computed, so
  // "11 mos" never goes stale the way a hardcoded string would.
  var EXPERIENCE = [
    {
      group: "Right now",
      thread: "robots",
      short: "CA-AI",
      logo: "logo-caai.jpeg",
      role: "Artificial Intelligence Research Assistant",
      org: "Center for Connected Autonomy and AI (CA-AI), Florida Atlantic University · Part-time",
      start: "2026-05",
      where: "Boca Raton, FL · Hybrid",
      summary: "Paid research assistant with Dr. Wei on robotics, VLA systems and embodied AI.",
      notes: [
        "Explore how modern AI models interact with real-world robotic systems — autonomous platforms and robotic manipulation.",
        "Work on questions of <b>safety, trust, and human–AI interaction</b>.",
        "Contribute to projects at the intersection of AI research and real-world deployment."
      ]
    },
    {
      group: "Right now",
      thread: "robots",
      short: "MPCR",
      logo: "orgs/mpcr.svg",
      role: "AI Research Lead & MPCR Fellow",
      org: "MPCR Labs · Part-time",
      start: "2025-11",
      where: "On-site",
      summary: "Work alongside Dr. Hahn on AI, robotics and embodied intelligence research.",
      notes: [
        "Focus on <b>AI alignment and safety</b> — how autonomous systems decide, interact with humans, and operate reliably in the real world.",
        "Research embodied AI systems, support experiments, and translate technical ideas into practical and educational applications.",
        "<b>Mentor students</b> on AI and robotics projects: machine learning, autonomous systems, engineering problem-solving.",
        "Communicate MPCR's mission and research directions to external supporters and donors."
      ]
    },
    {
      group: "Right now",
      thread: "health",
      logo: "logo-authai.jpeg",
      role: "Founder & CEO",
      org: "AuthAI",
      summary: "Automating prior authorization inside existing EHR systems.",
      notes: [
        "<b>Student Track runner-up</b>, FAU Business Pitch Competition 2026."
      ]
    },
    {
      group: "Recently",
      thread: "health",
      short: "Non-Trivial",
      logo: "logo-nontrivial.jpeg",
      role: "Research Fellow",
      org: "Non-Trivial",
      start: "2026-06",
      end: "2026-08",
      where: "Remote",
      summary: "Ambitious projects through the Non-Trivial Fellowship's ITN framework.",
      notes: [
        "Used <b>Important, Tractable, Neglected</b> to pick and work on high-impact problems.",
        "Independent research and prototypes at the intersection of <b>AI safety and healthcare</b>, with mentorship from researchers, founders and technologists.",
        "Collaborated with a community of builders focused on outsized positive impact."
      ]
    },
    {
      group: "Recently",
      thread: "applied",
      short: "LVNG.AI",
      logo: "orgs/lvng.png",
      role: "AI Engineer",
      org: "LVNG.AI · Part-time",
      start: "2025-08",
      end: "2026-01",
      where: "Boca Raton, FL · Hybrid",
      summary: "Built and deployed custom AI models, end to end and into production.",
      notes: [
        "Designed the <b>ML pipelines</b> — data, training, and keeping it all running in production.",
        "Recommendation engines, predictive forecasting, NLP chatbots, automated quality control.",
        "Python, PyTorch, TensorFlow, scikit-learn; AWS, GCP and custom APIs.",
        "Data engineering, model optimization and <b>MLOps</b>, so every system stays understandable and improves on retraining."
      ]
    },
    {
      group: "Internships",
      thread: "health",
      short: "Canvas Prime",
      logo: "orgs/canvas.png",
      role: "Digital Health Investment Research Analyst Intern",
      org: "Canvas Prime (formerly Canvas Ventures) · Apprenticeship",
      start: "2025-04",
      end: "2025-09",
      where: "Boca Raton, FL · Remote",
      summary: "Market research on AI-driven revenue cycle management for an early-stage venture firm.",
      notes: [
        "Mapped competitive landscapes across <b>automated coding, claims processing and denial prediction</b>.",
        "Evaluated how incumbents and disruptors differentiate — technical capability against market position.",
        "Developed <b>investment theses</b> on positioning, regulatory compliance and growth potential in RCM."
      ]
    },
    {
      group: "Internships",
      thread: "health",
      short: "Spine & Ortho",
      logo: "orgs/spineorthocenter.png",
      role: "Clinical Operations Intern",
      org: "Spine & Orthopedic Center · Apprenticeship",
      start: "2024-06",
      end: "2024-08",
      where: "Boca Raton, FL · On-site",
      summary: "Patient care coordination inside a working orthopedic practice.",
      notes: [
        "Managed multi-step documentation, streamlined intake, and optimized appointment scheduling.",
        "Supported physician research through systematic data collection and clinical documentation.",
        "First point of contact for patient inquiries — the origin story for everything I later built around prior authorization."
      ]
    }
  ];

  var VOLUNTEERING = [
    {
      logo: "inky.png",
      role: "Co-Founder",
      org: "The Ethics Lab · Self-employed",
      start: "2025-11",
      where: "Boca Raton, FL · On-site",
      summary: "Bridging the gap between Gen Z and the rapidly evolving world of AI.",
      notes: [
        "Oversee <b>program design, partnerships, and strategic direction</b> — the ethical questions, real-world applications, and emerging opportunities in AI.",
        "Build spaces where students think critically, ask hard questions, and shape the technology they will inherit.",
        "Make AI understandable, accessible and human-centered, and amplify the next generation in every conversation."
      ]
    },
    {
      logo: "orgs/scouting.png",
      role: "Eagle Scout",
      org: "Boy Scouts of America",
      where: "Boca Raton, FL",
      summary: "Scouting's highest rank, earned by rebuilding Tortuga Trail at my school.",
      notes: [
        "Restored <b>Tortuga Trail</b>, the nature trail on campus — planned the work, raised the funding, and led the volunteers through it.",
        "Years of troop leadership before it — the first place I had to organize people rather than code."
      ]
    }
  ];

  var SCHOOLING = [
    {
      logo: "press/fau.png",
      role: "Florida Atlantic University High School",
      org: "Dual enrollment — university coursework on the FAU campus",
      where: "Boca Raton, FL",
      summary: "Full-time high school while taking college classes at FAU.",
      tags: [
        "VP of Entrepreneurship, DECA",
        "Debate Team Captain",
        "Director of Partnerships"
      ]
    },
    {
      logo: "press/fau.png",
      role: "A.D. Henderson University School",
      org: "FAU Lab Schools · K—8",
      where: "Boca Raton, FL",
      summary: "Where the science-fair habit started.",
      notes: [
        "<b>Best in Show</b>, Junior Division — Palm Beach Regional Science & Engineering Fair.",
        "<b>1st in State</b> — Florida State Science & Engineering Fair (SSEF)."
      ]
    }
  ];

  // ponytail: empty until the real list lands — the block hides itself rather
  // than rendering an empty heading.
  var CERTIFICATIONS = [];

  var MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  function ym(s) {
    var p = s.split("-").map(Number);
    return p[0] * 12 + p[1] - 1;
  }

  function nowMonth() {
    var d = new Date();
    return d.getFullYear() * 12 + d.getMonth();
  }

  function label(s) {
    var m = ym(s);
    return MONTHS[m % 12] + " " + Math.floor(m / 12);
  }

  function dates(e) {
    return e.start ? label(e.start) + " — " + (e.end ? label(e.end) : "now") : "";
  }

  function duration(e) {
    if (!e.start) return "";
    var months = (e.end ? ym(e.end) : nowMonth()) - ym(e.start) + 1;
    var yrs = Math.floor(months / 12), rem = months % 12, out = [];
    if (yrs) out.push(yrs + (yrs === 1 ? " yr" : " yrs"));
    if (rem) out.push(rem + (rem === 1 ? " mo" : " mos"));
    return out.join(" ");
  }

  var CSS = `
#anik-cv{--ink:rgb(17,18,18);--amber:rgb(236,178,46);--green:rgb(46,182,125);--red:rgb(224,30,90);--sky:rgb(54,197,240);
  --soft:rgba(17,18,18,.62);--line:rgba(17,18,18,.14);
  width:100%;max-width:1040px;margin:0 auto;padding:clamp(36px,5vw,64px) 0;text-align:left;color:var(--ink);
  font-family:'Inter Display','Inter Display Placeholder',sans-serif;font-weight:500}
#anik-cv *{box-sizing:border-box}
#anik-cv .cv-block + .cv-block{margin-top:clamp(64px,8vw,112px)}

#anik-cv .cv-eyebrow{font-family:'Just Me Again Down Here',sans-serif;font-weight:400;font-size:clamp(22px,2.4vw,28px);line-height:1;color:rgb(0,153,255)}
#anik-cv h2{margin:10px 0 0;font-family:'Flux Variable',sans-serif;font-weight:1000;font-size:clamp(44px,7vw,76px);line-height:.95;
  letter-spacing:-.01em;text-transform:uppercase;color:var(--ink);display:flex;flex-wrap:wrap;overflow:hidden}
#anik-cv h2 span{display:inline-block}
#anik-cv .cv-small h2{font-size:clamp(36px,4.2vw,50px)}
#anik-cv .cv-sub{margin:14px 0 0;max-width:420px;font-size:16px;line-height:1.55;color:var(--soft)}
#anik-cv .cv-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px 40px;flex-wrap:wrap}
#anik-cv .cv-note{margin-top:20px;display:inline-block;font-family:'Just Me Again Down Here',sans-serif;font-size:24px;
  color:rgba(17,18,18,.55);transform:rotate(-1.5deg);text-decoration:none}
#anik-cv a.cv-note:hover{color:rgb(0,153,255)}
#anik-cv button:focus-visible,#anik-cv a:focus-visible{outline:2px solid rgb(0,153,255);outline-offset:2px}
#anik-cv b{font-weight:700}

/* research: credentials, photos, photo-led project cards, citations */
#anik-cv .cv-proof{margin-top:clamp(24px,3vw,36px);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:var(--ink);color:#fff}
#anik-cv .cv-proof > div{padding:clamp(14px,1.8vw,20px) clamp(14px,1.8vw,22px);border-left:1px solid rgba(255,255,255,.2)}
#anik-cv .cv-proof > div:first-child{border-left:0}
#anik-cv .cv-proof b{display:block;font-size:clamp(20px,2.3vw,28px);font-weight:700;line-height:1.1;letter-spacing:-.025em}
#anik-cv .cv-proof span{display:block;margin-top:5px;font-family:'DM Mono',monospace;font-size:12px;line-height:1.35;color:rgba(255,255,255,.72)}

#anik-cv .cv-photos{margin-top:12px;display:grid;grid-template-columns:5fr 3.5fr auto;gap:12px}
#anik-cv .cv-photo{position:relative;margin:0;height:clamp(300px,33vw,440px);overflow:hidden;background:#e9e7e2}
/* !important: index.html forces object-fit:contain !important on every Framer image */
#anik-cv .cv-photo img{position:absolute;left:0;top:-8%;width:100%;height:116%;object-fit:cover!important;display:block}
#anik-cv .cv-photo.cv-whole{aspect-ratio:787/1400}
#anik-cv .cv-photo.cv-whole img{top:0;height:100%}
#anik-cv .cv-photo.cv-whole figcaption{top:10px;bottom:auto}
#anik-cv .cv-photo figcaption{position:absolute;left:10px;bottom:10px;padding:4px 8px;background:#fff;border:1.5px solid var(--ink);font-family:'DM Mono',monospace;font-size:12px;line-height:1.2}

#anik-cv .cv-sublabel{margin-top:clamp(40px,5vw,60px);padding-bottom:9px;border-bottom:1.5px solid var(--ink);display:flex;justify-content:space-between;align-items:baseline;gap:16px;
  font-family:'DM Mono',monospace;font-size:12px;text-transform:uppercase;letter-spacing:.04em}
#anik-cv .cv-sublabel a{color:inherit;text-transform:none;letter-spacing:0;font-size:13px}
#anik-cv .cv-sublabel a:hover{color:rgb(0,153,255)}

#anik-cv .cv-works{margin-top:16px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
#anik-cv .cv-work{position:relative;display:flex;flex-direction:column;background:#fff;border:1.5px solid var(--ink);transition:translate .2s ease,box-shadow .2s ease}
#anik-cv .cv-work{box-shadow:0 -10px 24px rgba(17,18,18,.08)}
#anik-cv .cv-work.is-wide{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,11fr) minmax(0,9fr)}
#anik-cv .cv-media{position:relative;aspect-ratio:16/10;overflow:hidden;background:#0b0c0c;border-bottom:1.5px solid var(--ink)}
#anik-cv .is-wide .cv-media{aspect-ratio:auto;min-height:400px;border-bottom:0;border-right:1.5px solid var(--ink)}
#anik-cv .cv-media img,#anik-cv .cv-media video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover!important;display:block}
#anik-cv .cv-work-body{padding:clamp(18px,2.2vw,26px);display:flex;flex-direction:column;flex:1}
#anik-cv .cv-work-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-family:'DM Mono',monospace;font-size:12px;color:var(--soft)}
#anik-cv .cv-work-meta i{width:9px;height:9px;display:block;background:var(--dot)}
#anik-cv .cv-chip{padding:2px 7px;background:var(--dot,var(--ink));color:var(--ink);font-family:'DM Mono',monospace;font-size:11px;line-height:1.5;text-transform:uppercase;letter-spacing:.02em;white-space:nowrap}
#anik-cv .cv-work-title{margin:12px 0 0;font-size:clamp(24px,2.7vw,34px);font-weight:700;line-height:1.05;letter-spacing:-.025em}
#anik-cv .cv-work-long{margin-top:6px;font-family:'DM Mono',monospace;font-size:12.5px;line-height:1.4;color:var(--soft)}
#anik-cv .cv-work-desc{margin:12px 0 0;font-size:16px;line-height:1.45}
#anik-cv .cv-stats{margin-top:auto;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
#anik-cv .cv-work-desc + .cv-stats{margin-top:16px}
#anik-cv .cv-stats > div{padding:12px 12px 12px 0}
#anik-cv .cv-stats > div + div{padding-left:12px;border-left:1px solid var(--line)}
/* Inter, not Flux: at this size Flux's 0 reads like an 8, and 90.8% must not look like 98.8% */
#anik-cv .cv-stat{font-size:clamp(21px,2.4vw,30px);font-weight:700;line-height:1.1;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
#anik-cv .cv-stat-label{margin-top:5px;font-size:12.5px;line-height:1.35;color:var(--soft)}
#anik-cv .cv-work ul{margin:12px 0 0;padding-left:18px;font-size:14.5px;line-height:1.5;color:rgba(17,18,18,.8)}
#anik-cv .cv-work li{margin-top:6px}
#anik-cv .cv-work-foot{margin-top:14px;display:flex;gap:18px;align-items:center;flex-wrap:wrap}
#anik-cv .cv-link{padding:0;border:0;background:none;color:inherit;cursor:pointer;font-family:'DM Mono',monospace;font-weight:500;font-size:13px;text-decoration:underline;text-underline-offset:3px}
#anik-cv .cv-link:hover{color:rgb(0,153,255)}
#anik-cv .cv-sticker{position:absolute;z-index:1;top:-14px;right:16px;padding:5px 12px;background:#fff;color:var(--ink);border:1.5px solid var(--ink);box-shadow:3px 3px 0 var(--ink);
  transform:rotate(4deg);font-family:'Just Me Again Down Here',sans-serif;font-size:21px;line-height:1.1;white-space:nowrap}

#anik-cv .cv-minis{margin-top:16px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
#anik-cv a.cv-mini{display:flex;flex-direction:column;color:inherit;text-decoration:none;border:1px solid var(--line);background:#fff;transition:border-color .2s ease}
#anik-cv a.cv-mini:hover{border-color:var(--ink)}
#anik-cv .cv-mini-img{aspect-ratio:16/8;overflow:hidden;background:#f2f0ec}
#anik-cv .cv-mini-img img{width:100%;height:100%;object-fit:cover!important;display:block;transition:transform .5s ease}
#anik-cv a.cv-mini:hover img{transform:scale(1.04)}
#anik-cv .cv-mini-body{padding:12px 14px 14px}
#anik-cv .cv-mini-title{font-size:16px;font-weight:700;letter-spacing:-.01em;display:flex;flex-direction:column;align-items:flex-start;gap:6px}
#anik-cv .cv-mini p{margin:5px 0 0;font-size:14px;line-height:1.4;color:var(--soft)}

#anik-cv .cv-pub{display:grid;grid-template-columns:128px minmax(0,1fr) auto;gap:6px 20px;align-items:start;padding:16px 0;border-bottom:1px solid var(--line)}
#anik-cv .cv-pub .cv-chip{justify-self:start;background:transparent;border:1px solid var(--ink)}
#anik-cv .cv-pub.is-published .cv-chip{background:var(--ink);color:#fff}
#anik-cv .cv-pub-title{font-size:17px;font-weight:700;line-height:1.28;letter-spacing:-.01em}
#anik-cv .cv-pub-authors{margin-top:5px;font-size:14px;line-height:1.4;color:var(--soft)}
#anik-cv .cv-pub-authors b{color:var(--ink)}
#anik-cv .cv-pub-venue{margin-top:4px;font-family:'DM Mono',monospace;font-size:12.5px;line-height:1.4}

#anik-cv .cv-recog{margin-top:16px;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(20px,3vw,36px);align-items:stretch}
#anik-cv .cv-recog .cv-photo{height:auto;min-height:260px}
#anik-cv .cv-award{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 16px;padding:11px 0;border-bottom:1px solid var(--line)}
#anik-cv .cv-award:first-child{padding-top:0}
#anik-cv .cv-award b{font-size:16px;letter-spacing:-.01em}
#anik-cv .cv-award time{font-family:'DM Mono',monospace;font-size:12px;color:var(--soft);white-space:nowrap}
#anik-cv .cv-award span{grid-column:1/-1;font-size:14px;color:var(--soft)}

#anik-cv .cv-strip{width:100vw;margin:clamp(56px,7vw,96px) 0 0 calc(50% - 50vw);overflow:hidden}
#anik-cv .cv-strip-track{display:flex;gap:10px;width:max-content;will-change:transform}
#anik-cv .cv-strip span{padding:.08em .28em;font-family:'Flux Variable',sans-serif;font-weight:1000;font-size:clamp(52px,9vw,128px);line-height:1.1;text-transform:uppercase;white-space:nowrap;color:var(--ink)}
#anik-cv .cv-strip .is-red{color:#fff}

/* experience: pinned timeline left, every role visible right */
#anik-cv .cv-split{display:grid;grid-template-columns:minmax(0,410px) minmax(0,1fr);gap:clamp(32px,5vw,64px);align-items:start}
#anik-cv .cv-pin{position:sticky;top:76px}
#anik-cv .cv-year{margin-top:26px;display:flex;align-items:baseline;gap:12px;font-family:'DM Mono',monospace;font-size:13px;color:var(--soft)}
#anik-cv .cv-year b{font-family:'Flux Variable',sans-serif;font-weight:1000;font-size:44px;line-height:1;color:var(--ink);font-variant-numeric:tabular-nums}
#anik-cv .cv-chart{margin-top:12px;position:relative;border:1.5px solid var(--ink);background:#fff;padding:12px 12px 8px}
#anik-cv .cv-track{display:grid;grid-template-columns:96px 1fr;align-items:center;gap:8px;height:24px;font-family:'DM Mono',monospace;font-size:11.5px;color:var(--soft);transition:color .2s ease}
#anik-cv .cv-lane{position:relative;height:12px}
#anik-cv .cv-bar{position:absolute;top:0;bottom:0;transform-origin:left;transition:transform .9s cubic-bezier(.2,.8,.2,1),opacity .2s ease;transition-delay:calc(var(--i)*70ms),0s}
#anik-cv .cv-track.is-now .cv-bar::after{content:"";position:absolute;right:-3px;top:-2px;bottom:-2px;width:3px;background:var(--ink)}
#anik-cv .cv-chart.has-active .cv-track:not(.is-active) .cv-bar{opacity:.3}
#anik-cv .cv-track.is-active{color:var(--ink);font-weight:500}
#anik-cv .cv-axis{position:relative;margin:4px 0 0 104px;height:16px;font-family:'DM Mono',monospace;font-size:10.5px;color:var(--soft)}
#anik-cv .cv-axis span{position:absolute;top:2px;transform:translateX(-50%)}
#anik-cv .cv-legend{margin-top:10px;display:flex;gap:14px;flex-wrap:wrap;font-family:'DM Mono',monospace;font-size:12px;color:var(--soft)}
#anik-cv .cv-legend span{display:inline-flex;align-items:center;gap:6px}
#anik-cv .cv-legend i{width:10px;height:10px;display:block}

#anik-cv .cv-rail{position:relative;padding-left:24px;--p:0}
#anik-cv .cv-rail::before,#anik-cv .cv-rail::after{content:"";position:absolute;left:0;top:6px;bottom:0;width:2px;background:var(--line)}
#anik-cv .cv-rail::after{background:var(--ink);transform:scaleY(var(--p));transform-origin:top}
#anik-cv .cv-group{font-family:'DM Mono',monospace;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--soft);padding-bottom:8px}
#anik-cv .cv-group:not(:first-child){margin-top:26px}
#anik-cv .cv-row{position:relative;border-top:1.5px solid var(--ink);background:#fff}
#anik-cv .cv-row + .cv-row{border-top:1px solid var(--line)}
#anik-cv .cv-rail .cv-row::before{content:"";position:absolute;z-index:1;left:-29px;top:24px;width:12px;height:12px;background:var(--dot,var(--ink));border:1.5px solid var(--ink);
  transform:scale(.7);transition:transform .25s ease}
#anik-cv .cv-rail .cv-row.is-active::before{transform:scale(1.15) rotate(45deg)}
#anik-cv .cv-row-head{width:100%;display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:14px;align-items:start;padding:14px 8px 14px 10px;border:0;background:none;
  font:inherit;color:inherit;text-align:left;cursor:pointer;transition:background .2s ease}
#anik-cv .cv-row-head:hover,#anik-cv .cv-row.is-open .cv-row-head{background:#f2f0ec}
#anik-cv .cv-row img{width:40px;height:40px;object-fit:contain;padding:4px;background:#fff;border:1px solid var(--line);display:block}
#anik-cv .cv-role{display:block;font-size:17px;font-weight:700;line-height:1.25;letter-spacing:-.01em}
#anik-cv .cv-org{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:10px;margin-top:3px;font-size:14px;line-height:1.35;color:var(--soft)}
#anik-cv .cv-more-sum{display:none;margin:0;padding:0 12px 4px 64px;font-size:15px;line-height:1.45}
#anik-cv .cv-summary{display:block;margin-top:5px;font-size:15px;line-height:1.4;color:rgba(17,18,18,.82)}
#anik-cv .cv-when{font-family:'DM Mono',monospace;font-size:12px;white-space:nowrap}
#anik-cv .cv-plus{width:24px;height:24px;display:grid;place-items:center;font-family:'DM Mono',monospace;font-size:18px;line-height:1;transition:transform .25s ease}
#anik-cv .is-open > .cv-row-head .cv-plus{transform:rotate(45deg)}
#anik-cv .cv-more{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .32s ease,visibility .32s}
#anik-cv .is-open > .cv-more{grid-template-rows:1fr;visibility:visible}
#anik-cv .cv-more > div{min-height:0;overflow:hidden}
#anik-cv .cv-row .cv-more ul{margin:0;padding:2px 12px 16px 72px;font-size:15px;line-height:1.5;color:rgba(17,18,18,.76)}
#anik-cv .cv-row .cv-more li{margin-top:6px}
#anik-cv .cv-row .cv-more li b{color:var(--ink)}
#anik-cv .cv-where{padding:0 12px 4px 64px;font-family:'DM Mono',monospace;font-size:12px;color:var(--soft)}
#anik-cv .cv-tags{display:flex;flex-wrap:wrap;gap:6px;padding:6px 12px 16px 64px}
#anik-cv .cv-tag{padding:4px 9px;border:1px solid var(--line);font-family:'DM Mono',monospace;font-size:12px}

#anik-cv .cv-pair{display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,4vw,48px);align-items:start}
#anik-cv .cv-pair .cv-block + .cv-block{margin-top:0}
#anik-cv .cv-pair .cv-list{margin-top:20px}
#anik-cv .cv-pair .cv-sub{min-height:3.1em}

/* projects stack: each card pins and the next slides over it. Only where a card fits on screen. */
@media (prefers-reduced-motion:no-preference) and (min-width:861px) and (min-height:720px){
  #anik-cv .cv-work.is-wide{position:sticky;top:calc(62px + var(--n)*12px);transform-origin:top center}
  #anik-cv .cv-works{gap:96px}
}

/* scroll reveals. Only hidden when motion is welcome, so content can never get stuck invisible. */
@media (prefers-reduced-motion:no-preference){
  #anik-cv.cv-anim .cv-rv{opacity:0;transform:translateY(26px);transition:opacity .6s ease,transform .7s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i,0)*80ms)}
  #anik-cv.cv-anim .cv-rv.is-in{opacity:1;transform:none}
  #anik-cv.cv-anim .cv-photo.cv-rv,#anik-cv.cv-anim .cv-media.cv-rv{opacity:1;transform:none;clip-path:inset(0 0 100% 0);transition:clip-path .95s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i,0)*110ms)}
  #anik-cv.cv-anim .cv-photo.cv-rv.is-in,#anik-cv.cv-anim .cv-media.cv-rv.is-in{clip-path:inset(0)}
  #anik-cv.cv-anim h2 span{transform:translateY(105%);transition:transform .65s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i)*28ms)}
  #anik-cv.cv-anim h2.is-in span{transform:none}
  #anik-cv.cv-anim .cv-sticker{transform:rotate(-14deg) scale(.4);opacity:0;transition:transform .5s cubic-bezier(.3,1.7,.5,1) .55s,opacity .2s ease .55s}
  #anik-cv.cv-anim .cv-work.is-in .cv-sticker{transform:rotate(4deg);opacity:1}
  #anik-cv.cv-anim .cv-chart:not(.is-in) .cv-bar{transform:scaleX(0)}
}

@media (max-width:860px){
  #anik-cv .cv-split,#anik-cv .cv-pair,#anik-cv .cv-works,#anik-cv .cv-minis,#anik-cv .cv-recog{grid-template-columns:minmax(0,1fr)}
  #anik-cv .cv-proof{grid-template-columns:repeat(2,minmax(0,1fr))}
  #anik-cv .cv-proof > div:nth-child(3){border-left:0}
  #anik-cv .cv-proof > div:nth-child(n+3){border-top:1px solid rgba(255,255,255,.2)}
  #anik-cv .cv-photos{grid-template-columns:minmax(0,1fr) auto}
  #anik-cv .cv-photos .cv-photo{height:300px}
  #anik-cv .cv-photos .cv-photo:first-child{grid-column:1/-1;height:330px}
  #anik-cv .cv-work.is-wide{display:flex}
  #anik-cv .is-wide .cv-media{aspect-ratio:16/10;min-height:0;border-right:0;border-bottom:1.5px solid var(--ink)}
  #anik-cv .cv-mini-img{display:none}
  #anik-cv .cv-minis{gap:8px}
  #anik-cv .cv-media,#anik-cv .is-wide .cv-media{aspect-ratio:16/9}
  #anik-cv .cv-pub{grid-template-columns:minmax(0,1fr)}
  #anik-cv .cv-recog .cv-photo{height:230px;min-height:0}
  #anik-cv .cv-pin{position:static}
  #anik-cv .cv-pair .cv-sub{min-height:0}
  #anik-cv .cv-row .cv-more ul{padding-left:30px}
  #anik-cv .cv-where,#anik-cv .cv-tags,#anik-cv .cv-more-sum{padding-left:12px}
  /* phones: the summary moves behind the tap, so all the roles fit in a short scroll */
  #anik-cv .cv-row-head .cv-summary{display:none}
  #anik-cv .cv-more-sum{display:block}
}
`;

  function style() {
    if (document.getElementById("anik-cv-css")) return;
    var s = document.createElement("style");
    s.id = "anik-cv-css";
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function bullets(notes) {
    var ul = document.createElement("ul");
    (notes || []).forEach(function (html) {
      var li = document.createElement("li");
      li.innerHTML = html; // authored above, only <b> tags
      ul.appendChild(li);
    });
    return ul;
  }

  function heading(text) {
    var h = el("h2", "cv-letters");
    h.setAttribute("aria-label", text);
    text.split("").forEach(function (c, i) {
      var s = el("span", null, c);
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--i", i);
      h.appendChild(s);
    });
    return h;
  }

  // shared by research cards and ledger rows: a grid-rows transition, so the
  // height animates without measuring anything in JS.
  function collapsible(content) {
    var more = el("div", "cv-more");
    more.appendChild(content);
    return more;
  }

  function photo(p, i) {
    var f = el("figure", p.whole ? "cv-photo cv-whole" : "cv-photo");
    f.style.setProperty("--i", i);
    var img = document.createElement("img");
    img.src = IMGP + p.src;
    img.alt = p.alt;
    img.loading = "lazy";
    if (!p.whole) img.className = "cv-par"; // parallax overscans, which would crop it
    if (p.pos) img.style.objectPosition = p.pos;
    f.appendChild(img);
    f.appendChild(el("figcaption", null, p.caption));
    return f;
  }

  function link(cls, label, href) {
    var a = el("a", cls, label);
    a.href = href;
    if (/^http/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  function work(e, i) {
    var c = el("article", "cv-work cv-rv" + (e.wide ? " is-wide" : ""));
    c.style.setProperty("--n", i);
    c.style.setProperty("--dot", THREADS[e.thread].color);
    if (e.sticker) c.appendChild(el("span", "cv-sticker", e.sticker));

    var media = el("div", "cv-media cv-rv");
    if (e.video) {
      // ponytail: preload none plus the play/pause observer in animate(); under 300 KB each.
      var v = document.createElement("video");
      v.muted = v.loop = v.playsInline = true;
      v.setAttribute("muted", "");
      v.setAttribute("playsinline", "");
      v.preload = "none";
      v.poster = IMGP + e.poster;
      v.src = IMGP + e.video;
      v.setAttribute("aria-label", e.alt);
      media.appendChild(v);
    } else {
      var img = document.createElement("img");
      img.src = e.image;
      img.alt = e.alt;
      img.loading = "lazy";
      if (e.pos) img.style.objectPosition = e.pos;
      media.appendChild(img);
    }
    c.appendChild(media);

    var body = el("div", "cv-work-body");
    var meta = el("div", "cv-work-meta");
    meta.appendChild(el("span", "cv-chip", e.status));
    meta.appendChild(el("i"));
    meta.appendChild(el("span", null, e.tag));
    body.appendChild(meta);
    body.appendChild(el("h3", "cv-work-title", e.title));
    body.appendChild(el("div", "cv-work-long", e.long));
    body.appendChild(el("p", "cv-work-desc", e.desc));

    var stats = el("div", "cv-stats");
    e.stats.forEach(function (s) {
      var d = el("div");
      d.appendChild(el("div", "cv-stat", s[0]));
      d.appendChild(el("div", "cv-stat-label", s[1]));
      stats.appendChild(d);
    });
    body.appendChild(stats);

    var foot = el("div", "cv-work-foot");
    if (e.notes) {
      var inner = el("div");
      inner.appendChild(bullets(e.notes));
      var wrap = el("div");
      wrap.appendChild(collapsible(inner));
      body.appendChild(wrap);
      var more = (e.moreLabel || "how it works") + " +";
      var btn = el("button", "cv-link", more);
      btn.type = "button";
      btn.setAttribute("aria-expanded", "false");
      btn.onclick = function () {
        var open = wrap.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open);
        btn.textContent = open ? "less −" : more;
      };
      foot.appendChild(btn);
    }
    e.links.forEach(function (l) { foot.appendChild(link("cv-link", l[0] + " ↗", l[1])); });
    body.appendChild(foot);
    c.appendChild(body);
    return c;
  }

  function mini(e, i) {
    var a = link("cv-mini cv-rv", null, e.href);
    a.style.setProperty("--i", i);
    a.style.setProperty("--dot", THREADS[e.thread].color);
    var pic = el("div", "cv-mini-img");
    var img = document.createElement("img");
    img.src = e.image;
    img.alt = "";
    img.loading = "lazy";
    pic.appendChild(img);
    a.appendChild(pic);
    var body = el("div", "cv-mini-body");
    var t = el("div", "cv-mini-title");
    t.appendChild(el("span", null, e.title));
    t.appendChild(el("span", "cv-chip", e.status));
    body.appendChild(t);
    body.appendChild(el("p", null, e.desc));
    a.appendChild(body);
    return a;
  }

  function publication(p) {
    var r = el("div", "cv-pub cv-rv" + (p.status === "Published" ? " is-published" : ""));
    r.appendChild(el("span", "cv-chip", p.status));
    var main = el("div");
    main.appendChild(el("div", "cv-pub-title", p.title));
    var authors = el("div", "cv-pub-authors");
    authors.innerHTML = p.authors; // authored above, only <b> tags
    main.appendChild(authors);
    main.appendChild(el("div", "cv-pub-venue", p.venue));
    r.appendChild(main);
    if (p.href) r.appendChild(link("cv-link", /^\/projects/.test(p.href) ? "project →" : "read ↗", p.href));
    return r;
  }

  // Words from the about-section pills. Repeated enough to overfill any screen.
  function strip() {
    var wrap = el("div", "cv-strip");
    wrap.setAttribute("aria-hidden", "true");
    var track = el("div", "cv-strip-track");
    var words = [["Robots", "rgb(236,178,46)"], ["Brains", "rgb(46,182,125)"], ["Policy", "rgb(224,30,90)", "is-red"], ["Humans", "rgb(54,197,240)"]];
    for (var i = 0; i < 16; i++) {
      var w = words[i % words.length];
      var t = el("span", w[2] || null, w[0]);
      t.style.background = w[1];
      track.appendChild(t);
    }
    wrap.appendChild(track);
    return wrap;
  }

  function sublabel(text, href, linkText) {
    var d = el("div", "cv-sublabel");
    d.appendChild(el("span", null, text));
    if (href) d.appendChild(link(null, linkText, href));
    return d;
  }

  function row(e) {
    var r = el("div", "cv-row cv-rv");
    if (e.thread) r.style.setProperty("--dot", THREADS[e.thread].color);

    var head = el("button", "cv-row-head");
    head.type = "button";
    head.setAttribute("aria-expanded", "false");

    var img = document.createElement("img");
    img.src = IMG + e.logo;
    img.alt = "";
    img.loading = "lazy";
    head.appendChild(img);

    var main = el("span");
    main.appendChild(el("span", "cv-role", e.role));
    var org = el("span", "cv-org", e.org);
    var when = [dates(e), duration(e)].filter(Boolean).join(" · ");
    if (when) org.appendChild(el("span", "cv-when", when));
    main.appendChild(org);
    if (e.summary) main.appendChild(el("span", "cv-summary", e.summary));
    head.appendChild(main);

    var plus = el("span", "cv-plus", "+");
    plus.setAttribute("aria-hidden", "true");
    head.appendChild(plus);
    r.appendChild(head);

    var inner = el("div");
    if (e.summary) inner.appendChild(el("p", "cv-more-sum", e.summary));
    if (e.where) inner.appendChild(el("div", "cv-where", e.where));
    if (e.notes) inner.appendChild(bullets(e.notes));
    if (e.tags) {
      var tags = el("div", "cv-tags");
      e.tags.forEach(function (t) { tags.appendChild(el("span", "cv-tag", t)); });
      inner.appendChild(tags);
    }
    r.appendChild(collapsible(inner));

    head.onclick = function () {
      head.setAttribute("aria-expanded", r.classList.toggle("is-open"));
    };
    return r;
  }

  function research() {
    var b = el("section", "cv-block");
    var head = el("div", "cv-head");
    var left = el("div");
    left.appendChild(el("div", "cv-eyebrow", "what I'm working on!"));
    left.appendChild(heading("Work"));
    head.appendChild(left);
    head.appendChild(el("p", "cv-sub", "AI policy first: how schools adopt AI, whether people can trust it, and how to test it before it acts in the world. The research and builds are how I know what the rules need to cover."));
    b.appendChild(head);

    var proof = el("div", "cv-proof cv-rv");
    PROOF.forEach(function (p) {
      var d = el("div");
      d.appendChild(el("b", null, p.value));
      d.appendChild(el("span", null, p.label));
      proof.appendChild(d);
    });
    b.appendChild(proof);

    var photos = el("div", "cv-photos");
    PHOTOS.forEach(function (p, i) { photos.appendChild(photo(p, i)); });
    b.appendChild(photos);

    b.appendChild(sublabel("Selected work", "/projects", "all projects ↗"));
    var works = el("div", "cv-works");
    PROJECTS.forEach(function (e, i) { works.appendChild(work(e, i)); });
    b.appendChild(works);
    var minis = el("div", "cv-minis");
    MORE_WORK.forEach(function (e, i) { minis.appendChild(mini(e, i)); });
    b.appendChild(minis);

    b.appendChild(sublabel("Publications & manuscripts"));
    PUBLICATIONS.forEach(function (p) { b.appendChild(publication(p)); });

    b.appendChild(sublabel("Awards & press", "/awards", "all awards & press ↗"));
    var recog = el("div", "cv-recog");
    recog.appendChild(photo({
      src: "speech-fau.jpg",
      alt: "Anik speaking at a podium at Florida Atlantic University, with slides behind",
      caption: "Speaking at FAU",
      pos: "50% 40%"
    }, 0));
    var list = el("div");
    AWARDS.forEach(function (a) {
      var r = el("div", "cv-award cv-rv");
      r.appendChild(el("b", null, a[0]));
      r.appendChild(el("time", null, a[2]));
      r.appendChild(el("span", null, a[1]));
      list.appendChild(r);
    });
    recog.appendChild(list);
    b.appendChild(recog);
    return b;
  }

  // ponytail: roles with no start date (AuthAI) get a row but no bar; add `start`
  // and `short` to the entry and it shows up in the chart on its own.
  function chart(entries) {
    var dated = entries.filter(function (e) { return e.start; });
    var from = Math.min.apply(null, dated.map(function (e) { return ym(e.start); }));
    var to = nowMonth() + 1;
    var pct = function (m) { return ((m - from) / (to - from)) * 100; };

    var c = el("div", "cv-chart");
    c.setAttribute("role", "img");
    c.setAttribute("aria-label", "Timeline of roles since " + label(dated[dated.length - 1].start));
    dated.forEach(function (e, i) {
      var track = el("div", "cv-track" + (e.end ? "" : " is-now"));
      track.style.setProperty("--i", i);
      track.appendChild(el("span", null, e.short));
      var lane = el("div", "cv-lane");
      var bar = el("div", "cv-bar");
      var end = e.end ? ym(e.end) + 1 : to;
      bar.style.cssText = "left:" + pct(ym(e.start)) + "%;width:" + (pct(end) - pct(ym(e.start))) +
        "%;background:" + THREADS[e.thread].color;
      lane.appendChild(bar);
      track.appendChild(lane);
      c.appendChild(track);
      e.track = track;
    });

    var axis = el("div", "cv-axis");
    for (var y = Math.ceil(from / 12); y * 12 < to; y++) {
      var tick = el("span", null, String(y));
      tick.style.left = pct(y * 12) + "%";
      axis.appendChild(tick);
    }
    c.appendChild(axis);
    return c;
  }

  function experience() {
    var b = el("section", "cv-block cv-split");

    var pin = el("div", "cv-pin");
    pin.appendChild(el("div", "cv-eyebrow", "where the hours go!"));
    pin.appendChild(heading("Experience"));
    pin.appendChild(el("p", "cv-sub",
      "It started with patient intake at an orthopedic clinic in 2024. Now I spend my hours on whether robots can be trusted around people."));

    var yearRow = el("div", "cv-year");
    var year = el("b", null, EXPERIENCE[0].start.slice(0, 4));
    yearRow.appendChild(year);
    var yearLabel = el("span", null, EXPERIENCE[0].short);
    yearRow.appendChild(yearLabel);
    pin.appendChild(yearRow);

    var c = chart(EXPERIENCE);
    pin.appendChild(c);

    var legend = el("div", "cv-legend");
    Object.keys(THREADS).forEach(function (k) {
      if (THREADS[k].hidden) return; // no roles use it
      var s = el("span");
      var sw = el("i");
      sw.style.background = THREADS[k].color;
      s.appendChild(sw);
      s.appendChild(document.createTextNode(THREADS[k].label));
      legend.appendChild(s);
    });
    pin.appendChild(legend);
    b.appendChild(pin);

    var right = el("div");
    var rail = el("div", "cv-rail");
    var group = null;
    EXPERIENCE.forEach(function (e) {
      if (e.group !== group) { group = e.group; rail.appendChild(el("div", "cv-group cv-rv", group)); }
      e.row = row(e);
      rail.appendChild(e.row);
    });
    right.appendChild(rail);
    right.appendChild(el("div", "cv-note", "every one of these started as a cold email ↗"));
    b.appendChild(right);

    // Scroll-linked: the rail fills, and the row crossing mid-screen lights up
    // its bar and the year. ponytail: a rect read per row per frame is fine for 7 rows.
    var active = null, queued = false;
    function sync() {
      queued = false;
      var line = window.innerHeight * 0.5;
      var box = rail.getBoundingClientRect();
      rail.style.setProperty("--p", Math.max(0, Math.min(1, (line - box.top) / box.height)));
      var next = null;
      if (box.top < line && box.bottom > line) {
        EXPERIENCE.forEach(function (e) {
          if (e.row.getBoundingClientRect().top < line) next = e;
        });
      }
      if (next === active) return;
      if (active) {
        active.row.classList.remove("is-active");
        if (active.track) active.track.classList.remove("is-active");
      }
      active = next;
      var lit = active && active.track;
      c.classList.toggle("has-active", !!lit);
      if (active) active.row.classList.add("is-active");
      if (lit) {
        active.track.classList.add("is-active");
        year.textContent = active.start.slice(0, 4);
        yearLabel.textContent = active.short;
      }
    }
    function queue() {
      if (!queued) { queued = true; requestAnimationFrame(sync); }
    }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    requestAnimationFrame(sync);
    return b;
  }

  function column(eyebrow, title, sub, entries, note) {
    if (!entries.length) return null;
    var b = el("section", "cv-block cv-small");
    b.appendChild(el("div", "cv-eyebrow", eyebrow));
    b.appendChild(heading(title));
    b.appendChild(el("p", "cv-sub", sub));
    var list = el("div", "cv-list");
    entries.forEach(function (e) { list.appendChild(row(e)); });
    b.appendChild(list);
    if (note) b.appendChild(el("div", "cv-note", note));
    return b;
  }

  function build() {
    var wrap = el("div");
    wrap.id = "anik-cv";
    wrap.appendChild(research());
    wrap.appendChild(strip());
    var exp = experience();
    exp.style.marginTop = "clamp(56px,7vw,96px)";
    wrap.appendChild(exp);

    var pair = el("div", "cv-block cv-pair");
    [
      column("giving back!", "Volunteering",
        "The things I do for free: a nonprofit, an after-school program, and the trail that made me an Eagle Scout.",
        VOLUNTEERING),
      column("how I got here!", "Schooling",
        "Same campus since preschool, which is either commitment or inertia.",
        SCHOOLING, "thirteen years, one parking lot ↗"),
      column("the paper trail!", "Certifications",
        "Coursework and credentials, for the people who ask.",
        CERTIFICATIONS)
    ].forEach(function (col) { if (col) pair.appendChild(col); });
    wrap.appendChild(pair);
    return wrap;
  }

  function countUp(n) {
    var m = /^([\d.]+)%$/.exec(n.textContent);
    if (!m) return;
    var goal = parseFloat(m[1]);
    var places = (m[1].split(".")[1] || "").length;
    var t0 = performance.now();
    (function tick(t) {
      var k = Math.min(1, (t - t0) / 1100);
      k = 1 - Math.pow(1 - k, 3);
      n.textContent = (goal * k).toFixed(places) + "%";
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }

  function animate(wrap) {
    if (!("IntersectionObserver" in window)) return;
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    wrap.classList.add("cv-anim");
    var io = new IntersectionObserver(function (hits) {
      hits.forEach(function (h) {
        if (!h.isIntersecting) return;
        h.target.classList.add("is-in");
        io.unobserve(h.target);
        h.target.querySelectorAll(".cv-stat").forEach(countUp);
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    wrap.querySelectorAll(".cv-rv,.cv-letters,.cv-chart").forEach(function (n) { io.observe(n); });

    var plays = new IntersectionObserver(function (hits) {
      hits.forEach(function (h) {
        if (h.isIntersecting) { var p = h.target.play(); if (p) p.catch(function () {}); }
        else h.target.pause();
      });
    }, { threshold: 0.25 });
    wrap.querySelectorAll("video").forEach(function (v) { plays.observe(v); });

    // Everything scroll-scrubbed lives here: photo deal, card stack, pill strip, photo drift.
    // ponytail: a few rect reads per frame, offscreen work skipped.
    var pics = wrap.querySelectorAll(".cv-par"), queued = false;
    var deck = wrap.querySelectorAll(".cv-photos .cv-photo");
    var cards = wrap.querySelectorAll(".cv-work");
    var track = wrap.querySelector(".cv-strip-track");
    var deal = function (t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); };
    function drift() {
      queued = false;
      var vh = window.innerHeight;

      // deal the photos out of one tilted pile as the row rises up the screen
      if (deck.length) {
        var row = deck[0].parentNode, rb = row.getBoundingClientRect();
        if (rb.bottom > 0 && rb.top < vh) {
          var e = deal(vh * 0.92 - rb.top, 0, vh * 0.62);
          e = 1 - Math.pow(1 - e, 3);
          var mid = row.offsetWidth / 2;
          deck.forEach(function (f, i) {
            var dx = (mid - (f.offsetLeft + f.offsetWidth / 2)) * (1 - e);
            var turn = [-7, 5, -3][i] * (1 - e);
            f.style.transform = "translateX(" + dx.toFixed(1) + "px) rotate(" + turn.toFixed(2) + "deg) scale(" + (0.86 + 0.14 * e).toFixed(3) + ")";
            f.style.zIndex = 3 - i;
          });
        }
      }

      // a covered card shrinks back as the next one slides over it
      cards.forEach(function (c, i) {
        var next = cards[i + 1];
        if (!next || getComputedStyle(c).position !== "sticky") { c.style.scale = ""; return; }
        var over = deal(c.getBoundingClientRect().bottom - next.getBoundingClientRect().top, 0, c.offsetHeight);
        c.style.scale = (1 - over * 0.05).toFixed(4);
      });

      if (track) {
        var tb = track.getBoundingClientRect();
        if (tb.bottom > 0 && tb.top < vh) track.style.transform = "translateX(" + (-(vh - tb.top) * 0.75).toFixed(1) + "px)";
      }

      pics.forEach(function (img) {
        var box = img.parentNode.getBoundingClientRect();
        if (box.bottom < 0 || box.top > vh) return;
        var k = (box.top + box.height / 2 - vh / 2) / vh;
        img.style.transform = "translateY(" + (k * box.height * 0.14).toFixed(1) + "px)";
      });
    }
    function queueDrift() {
      if (!queued) { queued = true; requestAnimationFrame(drift); }
    }
    window.addEventListener("scroll", queueDrift, { passive: true });
    window.addEventListener("resize", queueDrift);
    drift();
  }

  function mount() {
    if (document.getElementById("anik-cv")) return true;
    var sec = document.querySelector('[data-framer-name="Feature Works"]');
    if (!sec) return false;
    style();
    // reuse the section shell so Framer's own width/flow still applies
    sec.innerHTML = "";
    sec.style.height = "auto";
    sec.style.minHeight = "0";
    sec.style.overflow = "visible";
    var wrap = build();
    sec.appendChild(wrap);
    animate(wrap);
    return true;
  }

  function start() {
    if (mount()) return;
    var obs = new MutationObserver(function () {
      if (mount()) obs.disconnect();
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { obs.disconnect(); }, 15000);
  }

  if (document.readyState === "complete") setTimeout(start, 500);
  else window.addEventListener("load", function () { setTimeout(start, 500); });
})();
