# Anik Sahai portfolio remix — content bible

You are remixing a Framer template (originally "Bejaman / Nudge", a product-designer
portfolio) into **Anik Sahai's** real portfolio. Keep the template's visual design,
layout, animations, and image *slots* exactly as they are. Only swap the **text copy**
to Anik's real content. Do NOT touch image URLs (those are handled separately as a photo
manifest) and do NOT touch CSS/JS/layout.

## Critical technique
Framer HTML is server-rendered AND re-hydrated from a big embedded JSON blob in the same
file. A visible string usually appears TWICE (once in SSR markup, once in JSON). So for
each string replacement, replace **every occurrence in the file** (global replace), or the
JSON copy will overwrite your edit on page load. Verify counts before/after.

When a real fact is genuinely unknown (not in this bible), insert a literal, obvious token
like `⟨FILL: your city⟩` so Anik can find and fill it. Never invent employers, cities, or dates.

---

## Identity (applies to ALL pages)
- Name "Bejaman" → **Anik Sahai**
- Title/role "Product designer" → **AI & Robotics Researcher**
- Tagline verb "I design" → **I build**
- "Currently at Meridian Health" → **Currently at MPCR — FAU** (AI Research Lead & MPCR Fellow)
- "Previously at Searchless AI" → **Previously at ⟨FILL: previous org⟩**
- Location "Chicago, IL" → **⟨FILL: your city⟩**
- Page titles: "Nudge - Premium Portfolio Template" / "... - My Framer Site" → **Anik Sahai — Portfolio**
- Contact email anywhere → **anik@aniksahai.com**

## Skills block (home) — 4 template skills → Anik's areas
- "Interaction Design" → **VLA & Robot Policies**
- "Prototyping"        → **Reinforcement Learning**
- "User Research"      → **Embodied AI & Simulation**
- "Motion Design"      → **Applied Computer Vision**

## About-page bio (about.html)
Replace the template's about prose with Anik's voice:
> Hi — I'm Anik. I work at the seam between humans and intelligent systems — robot policies,
> embodied AI, and the tools that let people actually trust them. I care more about owning the
> full stack (wiring, firmware, ROS, perception, models) than about polished demos.
Work-history entries (keep the template's date-block layout, swap the text; use ⟨FILL:…⟩ for
dates/companies not listed here):
- **Founder / CEO — ⟨FILL: company⟩**
- **AI Research Lead & MPCR Fellow — MPCR, FAU**
- **AI Engineer — ⟨FILL: company⟩**
- **Digital Health Investment Research Analyst Intern — ⟨FILL: firm⟩**
- **Clinical Operations Intern — ⟨FILL: org⟩**

---

## Project / case-study mapping (4 slots → 4 real projects)
Each case-study HTML file = one real project. The home grid cards link to these, so use the
SAME title/tags on the matching home card. Fill the case-study body (what it is / why it exists)
with the text below. Keep hero + inline images as slots.

### case-study/meridian-health.html  → **FLARE**
- Title: **FLARE: Failure-Latent Activation Risk Estimation in Robot Policies**
- Tags: Robotics · VLA · Paper
- Status: Shipping
- What it is: My first first-author paper — latent failure prediction inside frozen VLA
  policies (OpenVLA, ACT), submitted to IEEE ICTAI.
- Why it exists: If we're going to deploy robot policies, we need to know when they're about
  to fail *before* they act. FLARE reads the policy's own latent activations to estimate risk.

### case-study/stylebook.html  → **PhysMent**
- Title: **PhysMent — Interactive LLM Reasoning for Physics**
- Tags: LLM · Benchmark · MuJoCo
- Status: Published
- What it is: A benchmark for evaluating physical reasoning in LLMs through sustained
  interaction with a live MuJoCo simulator.
- Why it exists: Most physics benchmarks check whether a model can recite declarative physics.
  PhysMent asks the harder question — can reasoning models move toward experiment-driven,
  embodied scientific reasoning?

### case-study/homestead.html  → **Self-driving golf cart**
- Title: **Self-driving golf cart**
- Tags: Robotics · Autonomy · ROS
- Status: Active
- What it is: Rebuilding a 2018 GEM e4 into a self-driving vehicle from the control stack up.
  With FAU.
- Why it exists: You learn things from owning the full stack — wiring, firmware, ROS nodes,
  perception — that you can't learn from sim. Goal: a cart that autonomously perceives and
  navigates real environments.

### case-study/north-light.html  → **MidasMap**
- Title: **MidasMap**
- Tags: Computer Vision · Neuroscience
- Status: Active
- What it is: Immunogold particle detection in TEM synapse images, built on a CEM500K-pretrained
  CV backbone. With A.D. Henderson / FAU High.
- Why it exists: Particle counting in TEM is tedious, manual, and inconsistent across humans.
  Automating it makes ultrastructural analysis of synaptic organization faster and more consistent.

## Home grid cards (index.html) — match the case-study they link to
- Card → meridian-health: title **FLARE**, tag **Robotics / VLA**
- Card → stylebook:       title **PhysMent**, tag **LLM / Benchmark**
- Card → homestead:       title **Self-driving golf cart**, tag **Robotics / Autonomy**
- Card → north-light:     title **MidasMap**, tag **Computer Vision**
(Leave the template dates or replace with ⟨FILL: date⟩ — don't invent.)

## case-study.html (index/listing page)
List the same four projects above with their titles + tags.

## contact.html
Real email **anik@aniksahai.com**. Swap any "open to..." blurb to:
"Open to research collaborations, robotics builds, and hard problems in embodied AI."
Leave social links as ⟨FILL: link⟩ unless obviously present.

## play-ground.html
Rename heading to "Playground" and set intro to:
"Build logs, half-finished experiments, and things I'm quietly chewing on." Keep image slots.
