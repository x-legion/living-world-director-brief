import re, sys
import os as _o
inline = open('loader_template.txt' if _o.path.exists('loader_template.txt') else 'loader_prompt.txt').read()
brief  = open('director_brief.md').read()
both   = inline + "\n" + brief

# (id, source of requirement, regex, where) ; where = 'inline' (must survive a failed fetch) or 'any'
R = [
 # --- from the original prompt / early instructions ---
 ("R01","orig: 90s exact + durationSeconds=90", r"90s exact\(durationSeconds=90\)", "inline"),
 ("R02","user: soft limit raised, <=120KB",     r"HTML<=1[0-9]{2}KB", "inline"),
 ("R03","orig: deterministic seeded PRNG",       r"seeded PRNG", "inline"),
 ("R04","user (twice): NEVER HUD",               r"NEVER HUD:.*corner labels.*timecode.*progress bar", "inline"),
 ("R05","orig: HUD checked in QA",               r"no HUD", "inline"),
 ("R06","orig: no Inter/Space Grotesk/Geist",    r"never Inter/Space Grotesk/Geist", "inline"),
 ("R07","orig: use site fonts",                  r"site fonts", "inline"),
 ("R08","orig: font robustness",                 r"font-display:block.*glyphs exist.*font-synthesis:none", "inline"),
 ("R09","orig: data honesty",                    r"bars=val/max.*zero baseline.*label=counter.*tabular-nums", "inline"),
 ("R10","orig: no freeze/void/fade-black",       r"no freeze,void,fade-to-black", "inline"),
 ("R11","orig: no (plain) crossfade",            r"plain crossfade", "inline"),
 ("R12","orig: easing, overlap, faster exits",   r"30-50% overlap.*exits faster|exits faster.*30-50% overlap", "any"),
 ("R13","orig: web_fetch 60000 + inner pages",   r"maxCharacters=60000.*5 inner pages", "any"),
 ("R14","orig: never invent stats",              r"never invent stats", "inline"),
 ("R15","orig: shared helpers / compact HTML",   r"shared helpers", "inline"),
 ("R16","orig: <=2 fix passes, render once",     r"<=2 fix passes", "inline"),
 ("R16b","orig: render once",                    r"render once", "inline"),
 # --- user direction during the conversation ---
 ("R17","theme+accent from URL or concept",      r"themeColor.*(concept)", "inline"),
 ("R18","exaggerate the vibe not the volume",    r"exaggerate the vibe not the volume", "inline"),
 ("R19","beat-marking motion themed (if any)",   r"beat.*motion.*specific to this world's vibe and accent", "any"),
 ("R20","every style open / anything",           r"every style open", "inline"),
 ("R21","fresh each idea, reject first idea",    r"fresh each idea.*reject your first idea", "inline"),
 ("R22","always alive incl. background",         r"background too,always moving/breathing", "inline"),
 ("R23","alive is verified (static check)",      r"state unchanged>0\.4s", "inline"),
 ("R24","override 8-word/2-colour caps + ext scripts/images", r"8-word/2-colour caps,ext scripts/images", "inline"),
 ("R25","images allowed",                        r"<img>` is allowed", "any"),
 ("R26","GSAP pinned via CDN",                   r"gsap@3\.13\.0", "any"),
 ("R27","15-20 scenes mandated",                 r"15-20 scenes", "inline"),
 ("R28","override agent's 6-10 beats",           r"not 6-10 beats", "inline"),
 ("R29","Three.js + CSS3D",                      r"Three\.js\+CSS3D", "inline"),
 ("R30","three pinned via import map",           r"importmap.*three@0\.170\.0", "any"),
 ("R31","WebGL2 probe + fallback to CSS3D",      r"If WebGL2 fails, use CSS3D", "any"),
 ("R32",">=8 diagram/infographic scenes",        r">=8 diagram/infographic", "inline"),
 ("R33","content inventory from source",         r"inventory", "any"),
 ("R34","diagrams stay live after building",     r"live after building", "inline"),
 ("R35","three perf guard: no shadows/postFX",   r"no shadows.*no post-processing", "any"),
 ("R36","preserveDrawingBuffer",                 r"preserveDrawingBuffer", "any"),
 ("R37","flat exception kept",                   r"unless flat is chosen on purpose", "inline"),
 ("R38","scenes revealed in 2-3 steps",          r"revealed in 2-3 steps", "inline"),
 ("R39","scene lengths 2-8s",                    r"2-8s", "inline"),
 # --- this turn: the living-world vision ---
 ("R40","world with its own laws, idea at heart",r"living world with its own laws.*idea at its heart", "inline"),
 ("R41","World Bible with physics/matter/pulse/life/taboos", r"World Bible.*Physics.*Matter.*Pulse.*Life.*Taboos", "any"),
 ("R42","five life layers incl. reaction (cause/effect)", r"Ambient.*Idle.*Action.*Camera.*Reaction", "any"),
 ("R43","transitions are world events",           r"Transitions are events in the world", "any"),
 ("R44","persuasion mission, honest",            r"understand the idea, feel it, and want it", "any"),
 ("R45","no strobing (safety)",                  r"no strobing", "inline"),
 ("R46","brief loader: fetch FIRST + fallback",  r"BRIEF:web_fetch \{\{BRIEF_URL\}\}.*FIRST.*if the fetch fails use CORE", "inline"),
 ("R47","advanced toolbox menu present",         r"Toolbox \(a menu: none required.*Three\.js.*GSAP.*SVG.*Canvas 2D.*CSS.*d3", "any"),
 ("R48","tested kit embedded",                   r"function makeNoise.*function bez.*function spring", "any"),
 ("R49","probe page skeleton",                   r"Appendix B: probe page", "any"),
 ("R50","measured WebGL cost + 35s budget in brief",   r"0\.21-0\.23 s.*at most about 35 s", "any"),
 ("R51","warnings eat the 20-error slots (brief)",     r"costs one of the 20 slots.*about 6", "any"),
 ("R52","benign warnings stated inline",               r"parser-blocking/GPU-stall warnings benign", "inline"),
 ("R53","WebGL time budget stated inline",             r"WebGL on screen <=35s", "inline"),
 ("R54","GSAP plugins marked verified",                r"all verified.*HTTP 200", "any"),
 ("R55","scaffold unchanged from tested version",      r"window\.__three = \{ frame\(t\) \{ /\* set every transform", "any"),
 ("R56","shaders section: what shaders can/cannot touch",   r"6a\. Shaders \(GLSL\).*cannot read the HTML page", "any"),
 ("R57","shader cost scales with pixels; low-res ambient",  r"15-17x.*scale: 0\.25", "any"),
 ("R58","shader effects present (16)",                      r"flow:.*contours:.*blobs:.*cells:.*tunnel:.*caustics:.*kaleido:.*halftone:.*raymarch:.*rays:.*ripple:.*grain:.*vignette:.*texsplit:.*dissolve:.*pixelate:", "any"),
 ("R59","3D material shaders present",                      r"organic:.*iridescent:.*dissolve:", "any"),
 ("R60","shader failure falls back (no broken film)",       r"console\.error\('SHADER", "any"),
 ("R61","design taste section",                             r"6b\. Design and type taste.*Type system.*Colour.*Layout and composition.*Motion taste.*Taste tests", "any"),
 ("R62","verified variable-font axes listed",               r"Bricolage Grotesque \(opsz, wdth, wght\).*Fraunces \(opsz, wght, SOFT, WONK\)", "any"),
 ("R63","least-obvious font rule + favourite warning",      r"least obvious.*over-pick", "any"),
 ("R64","anti-taste habits list",                           r"Habits to avoid unless chosen for this subject", "any"),
 ("R65","taste + shaders stated inline (fallback)",         r"GLSL shaders ok.*taste:2 type families max", "inline"),
]
NEG_INLINE = [
 ("N1","no mandated 3D explosion / z-flight / signature", r"explosion|z-axis|through z|signature"),
 ("N2","no fixed act structure / BPM grid",               r"\bBPM\b|acts 0/|hook,turn|accelerate to"),
 ("N3","no per-vibe motion dialect list",                 r"ink bloom|squash|confetti|glitch"),
 ("N4","HUD must not be 'optional'",                      r"\([^)]*HUD[^)]*\)=optional"),
]
NEG_BRIEF = [
 ("B1","brief must not force a style (no 'always use'/'you must use' techniques)", r"(always|must) use (three|css3d|gsap|glass|blur)"),
 ("B2","brief must not ask for HUD elements",             r"(add|include|show) (a )?(timecode|progress bar|corner label)"),
]
ok=True
for rid,why,rx,where in R:
    text = inline if where=="inline" else both
    if not re.search(rx,text,re.S): print(f"MISSING [{where}] {rid}: {why}"); ok=False
for nid,why,rx in NEG_INLINE:
    if re.search(rx,inline,re.S|re.I): print(f"FORBIDDEN(inline) {nid}: {why}"); ok=False
for nid,why,rx in NEG_BRIEF:
    if re.search(rx,brief,re.S|re.I): print(f"FORBIDDEN(brief) {nid}: {why}"); ok=False
print(f"checked {len(R)} requirements + {len(NEG_INLINE)+len(NEG_BRIEF)} must-not checks:", "LEDGER2 PASS" if ok else "LEDGER2 FAIL")

# ---- structural checks (not regexes) ----
import re as _re
def _block(title):
    m=_re.search(r"## "+title+r".*?```js\n(.*?)```", brief, _re.S); return m.group(1).strip() if m else None
import os
base=os.path.dirname(os.path.abspath(__file__))
def _read(p):
    for cand in (os.path.join(base,p), os.path.join(base,'shaders',p), os.path.join(base,os.path.basename(p))):
        if os.path.exists(cand): return open(cand).read().strip()
    return None
struct_ok=True
for title,fname in (("Appendix A","kit.js"),("Appendix D","shaderkit.js"),("Appendix E","materials.js")):
    code=_block(title); ref=_read(fname)
    if ref is None: print("SKIP identity check (tested file not next to ledger):",fname); continue
    if code!=ref: print("MISMATCH: embedded",title,"differs from tested",fname); struct_ok=False
# banned fonts must not be RECOMMENDED in the font library
fl=_re.search(r"\*\*Fonts \(every name below.*?\*\*Colour\*\*", brief, _re.S)
if not fl: print("MISSING font library"); struct_ok=False
else:
    for bad in ("Inter","Space Grotesk","Geist","Manrope","Sora","Syne"):
        if _re.search(r"(?<![A-Za-z])"+bad+r"(?![A-Za-z])", fl.group(0)): print("BANNED font recommended in library:",bad); struct_ok=False
print("structural checks:", "PASS" if struct_ok else "FAIL")
