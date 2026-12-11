#!/usr/bin/env python3
"""Clone aniksahai.com (../anik-portfolio-site, committed HEAD) into this GitHub Pages repo,
then apply the maker/STEM edits. Re-run after the main site changes:  python3 sync.py && git add -A && git commit
Every edit asserts it matched, so a main-site rewrite fails loudly instead of silently skipping."""
import glob, os, re, shutil, subprocess, tarfile, io

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.expanduser('~/Desktop/anik-portfolio-site')
KEEP = {'.git', '.gitignore', 'sync.py', 'README.md', '.nojekyll', 'maker-home.js', 'media'}
SKIP = ('brand/', 'tools/', 'resume/', '.githooks/', '.github/', 'serve.py', 'vercel.json', 'README.md', '.gitignore')

# 1. wipe, then export the committed site (not uncommitted WIP)
for n in os.listdir(HERE):
    if n not in KEEP:
        p = os.path.join(HERE, n); shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
tar = subprocess.run(['git', '-C', SRC, 'archive', 'HEAD'], check=True, capture_output=True).stdout
with tarfile.open(fileobj=io.BytesIO(tar)) as t:
    t.extractall(HERE, filter='data', members=[m for m in t.getmembers() if not m.name.startswith(SKIP)])
open(os.path.join(HERE, '.nojekyll'), 'w').close()

def edit(path, pairs):
    p = os.path.join(HERE, path); s = open(p, encoding='utf-8').read()
    for a, b, *n in pairs:
        c = s.count(a)
        assert c and (not n or c == n[0]), f'{path}: {a[:60]!r} found {c}x'
        s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)

# 2. STEM-first wording on the home page (SSR html + hydration chunk must match)
F = 'anik-folio/index.html'; H = 'framerusercontent.com/sites/5m1IdKzbH9qlRGKoqc19kU/home.mjs'
edit(F, [('AI Policy Advocate &amp; Researcher', 'Robotics &amp; AI Maker') if 'AI Policy Advocate &amp; Researcher' in open(os.path.join(HERE, F)).read()
         else ('AI Policy Advocate & Researcher', 'Robotics & AI Maker'),
         ('> AI policy <', '> robots <'), ('>I work on <', '>I build <')])
edit(H, [('AI Policy Advocate & Researcher', 'Robotics & AI Maker'), ('I work on [] AI policy [].', 'I build [] robots [].')])

# 2b. home below the hero = maker-home.js (builds, links, video) instead of the CV + press strip
edit(F, [('<script src="/anik-folio/press-strip.js?v=2"></script>', '', 1),
         ('<script src="/anik-folio/home-cv.js?v=29"></script>', '<script src="/maker-home.js?v=6"></script>', 1),
         ('</head>', '<style>[data-framer-name="Header + Line"]{display:none!important}</style></head>', 1)])  # no menu

# 2c. link previews read as a maker/researcher, with the lab photo (media/og-lab.jpg)
T = 'Anik Sahai — robotics &amp; AI researcher, maker'
D = 'Robotics and AI researcher in Boca Raton, FL. I build robots, a self-driving golf cart, quantum and AI tools, and lab software. Code, videos and links for all of it.'
edit(F, [('<title>Anik Sahai — AI policy advocate &amp; researcher</title>', f'<title>{T}</title>', 1),
         ('content="Anik Sahai — AI policy advocate &amp; researcher"', f'content="{T}"', 2),
         ('content="Student AI policy advocate in Boca Raton, FL: AI rules for schools, AI safety, and research on AI disclosure and trust, from someone who also builds AI. NSDA Nationals debater."', f'content="{D}"', 3),
         ('content="https://aniksahai.com/framerusercontent.com/images/headshot.png"', 'content="https://aniks22.github.io/media/og-lab.jpg"', 2),
         ('<meta property="og:url" content="https://aniksahai.com/"', '<meta property="og:url" content="https://aniks22.github.io/"', 1)])

# 2d. no policy wording anywhere, even in the hidden About line or the agent-readable llms.txt
for f, n in [(F, 3), (H, 1)]:
    edit(f, [('works on AI policy', 'builds robots', n), ('for how it gets used in schools', 'and the AI that runs them', n)])
edit(F, [('/* "I work on AI policy." wrapped', '/* The tagline wrapped', 1)])
open(os.path.join(HERE, 'llms.txt'), 'w', encoding='utf-8').write("""# Anik Sahai

> Robotics and AI researcher and maker in Boca Raton, FL. Junior at FAU High School, dual-enrolled at Florida Atlantic University. AI Research Assistant at FAU's Center for Connected Autonomy and AI (CA-AI) and AI Research Lead & MPCR Fellow at MPCR Labs. Builds robots, AI systems, quantum simulations and lab software.

## Builds
- GAIN: Ranger Mini 3 + xArm6 robot that opens doors and calls elevators to keep navigating. First author, submitted to IEEE ICRA 2027. Isaac Sim: 90.8% door, 86.7% elevator success vs 41.7% for a plain VLM. Video: https://youtu.be/H4M-m93uZ-c Code: https://github.com/AnikS22/utp_robot
- Self-driving golf cart: 2018 GEM e4 converted to drive-by-wire with ROS 2 and a Gazebo twin of FAU's campus. Code: https://github.com/AnikS22/golf-cart-code
- FLARE: sub-millisecond failure prediction for robot policies; AUC 0.73 on a real SO-101 arm. Code: https://github.com/AnikS22/flare-vla
- Aperion: quantum circuits for the wave-simulation step of full-wave inversion, for portable brain-bleed ultrasound. 3rd place, IBM Quantum hackathon. Video: https://youtu.be/VAjVTusDkTc Code: https://github.com/AnikS22/IBM_Qiskit_Fallfest
- INKY: AI tutor for high schoolers that won't hand over the answer; ~130k lines, sole human author. https://ethicslabs.ai/inky
- AuthAI: Chrome extension that checks clinical notes against insurers' prior-auth criteria. Diamond Challenge NY 1st. https://authai.health
- FlyBench: browser tools for six fruit-fly behavior assays. https://aniks22.github.io/larvatrack/
- MidasMap: immunogold particle detection in electron-microscope images, 0.943 F1. https://huggingface.co/spaces/AnikS22/MidasMap
- PhysMent: LLMs running experiments in live MuJoCo physics, ICML 2026 workshop, co-author.
- SunGuard: skin-cancer photo screening, Congressional App Challenge winner FL-23.
- Feeling the Frequency: EEG + smartwatch activity classification, 85.5% across 31 people. https://github.com/AnikS22/EEG-Signal-CoLabs

## Links
- GitHub: https://github.com/AnikS22
- Hugging Face: https://huggingface.co/AnikS22
- LinkedIn: https://www.linkedin.com/in/aniksahai
""")

# 4. maker page: the LinkedIn projects the main site leaves out
CARD = '''      <div class="card">
        <img src="/framerusercontent.com/images/projects/{img}" alt="{alt}" loading="lazy"{fit}>
        <div class="meta"><span>{when}</span></div>
        <h3>{t}</h3>
        <p>{p}</p>
        <div class="links">{links}</div>
      </div>
'''
cards = [
 dict(img='aperion-team.jpg', alt='The Aperion team at Qiskit Fall Fest', fit='', when='Oct 2026 · 3rd place, IBM Quantum hackathon',
      t='Aperion: quantum wave simulation for brain ultrasound',
      p='Hybrid quantum-classical wave simulation in 2D and 3D, run on real IBM Heron hardware. Gate twirling cut mean pressure error 78%; single circuits ran 110× faster than a one-core classical solver on a small benchmark.',
      links='<a href="https://youtu.be/VAjVTusDkTc" target="_blank" rel="noopener">YouTube ↗</a><a href="https://github.com/AnikS22/IBM_Qiskit_Fallfest" target="_blank" rel="noopener">Code ↗</a>'),
 dict(img='fly-tdp43.jpg', alt='Diagram of TDP-43 leaving the nucleus in disease', fit=' style="object-fit:contain;background:#fff"', when='Nov – Dec 2026',
      t='TDP-43 flies, oxidative stress &amp; curcumin',
      p='Tested whether ALS-linked TDP-43 M337V flies are more vulnerable to oxidative stress and whether curcumin protects them. 3% peroxide killed nearly all flies in both groups, and curcumin showed no clear benefit. Mutant flies climbed worse even without peroxide.',
      links='<a href="/projects/bmaa-flies">Follow-up proposal →</a>'),
 dict(img='healthlens.jpg', alt='The Health Lens team holding the 2nd place check', fit='', when='Feb 2026 · 2nd place + Unicorn Award',
      t='Health Lens AI', p="Team build at FAU's CMBB Biotech Bridge Hackathon, College of Science.", links=''),
 dict(img='physment-page.jpg', alt='First page of the PhysMent paper', fit=' style="object-fit:contain;background:#fff"', when='ICML 2026 workshop · co-author',
      t='PhysMent', p='A benchmark of 105 MuJoCo environments where language models must run experiments in a live physics simulator.',
      links='<a href="/paper/physment">Paper →</a><a href="/projects/physment">Write-up →</a>'),
]
section = ('  <section class="group" id="research">\n    <h2>Research &amp; hackathons</h2>\n    <p>Quantum, physics benchmarks and fly genetics.</p>\n    <div class="cards">\n'
           + ''.join(CARD.format(**c) for c in cards) + '    </div>\n  </section>\n  <section class="group" id="products">')
edit('anik-folio/maker.html', [('  <section class="group" id="products">', section, 1),
     ('<a href="#products">Products</a>', '<a href="#research">Research</a><a href="#products">Products</a>', 1)])

# 5. GitHub Pages has no rewrites: put a copy of each page where vercel.json routed it
def cp(a, b):
    os.makedirs(os.path.dirname(os.path.join(HERE, b)) or HERE, exist_ok=True); shutil.copy(os.path.join(HERE, a), os.path.join(HERE, b))
for n in ['about', 'speaking', 'awards', 'inky', 'contact', 'projects', 'maker', 'case-study', 'paper']:
    cp(f'anik-folio/{n}.html', f'{n}.html')
cp('anik-folio/index.html', 'index.html'); cp('anik-folio/robots.txt', 'robots.txt')
cp('anik-folio/projects.html', 'projects/index.html'); cp('anik-folio/case-study.html', 'case-study/index.html')
for d in ['projects', 'case-study']:
    for f in glob.glob(os.path.join(HERE, f'anik-folio/{d}/*.html')):
        cp(os.path.relpath(f, HERE), f'{d}/{os.path.basename(f)}')
for d in glob.glob(os.path.join(HERE, 'papers/*/')):
    cp('anik-folio/paper.html', f'paper/{os.path.basename(d.rstrip("/"))}.html')
open(os.path.join(HERE, 'meet.html'), 'w').write('<!doctype html><meta http-equiv="refresh" content="0;url=https://cal.com/anik-sahai"><a href="https://cal.com/anik-sahai">cal.com/anik-sahai</a>')
print('synced')
