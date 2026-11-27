"""Generate an original cover illustration (SVG) for the ENGR 233 course book:
potential-flow streamlines past a cylinder, a pipe with a parabolic velocity profile, and the course title."""
import math, sys

W, H = 1600, 560
NAVY, ORANGE, SKY = "#0b2545", "#e87722", "#8ecae6"
cx, cy, R, U = 1060, 250, 70, 1.0

def stream_y(x, c):
    """Solve psi = y(1 - R^2/r^2) = c for y (upper half when c>0, lower when c<0) by bisection."""
    dx = x - cx
    sgn = 1 if c > 0 else -1
    lo, hi = 1e-6, 600.0
    f = lambda y: y * (1 - R * R / (dx * dx + y * y)) - abs(c)
    if f(lo) > 0:          # inside-cylinder branch issue: start just outside radius
        lo = math.sqrt(max(R * R - dx * dx, 0)) + 1e-3
    for _ in range(60):
        mid = (lo + hi) / 2
        if f(mid) > 0: hi = mid
        else: lo = mid
    return cy - sgn * (lo + hi) / 2

paths = []
for k, c in enumerate([v * 18 for v in range(-11, 12) if v != 0]):
    pts = []
    for x in range(560, W + 20, 8):
        y = stream_y(x, c)
        pts.append(f"{x},{y:.1f}")
    op = 0.25 + 0.6 * math.exp(-abs(c) / 90)
    col = ORANGE if abs(c) == 18 else SKY
    wdt = 2.6 if abs(c) == 18 else 1.6
    paths.append(f'<polyline points="{" ".join(pts)}" fill="none" stroke="{col}" stroke-width="{wdt}" stroke-opacity="{op:.2f}" stroke-linecap="round"/>')

# pipe with parabolic profile, lower-right
px0, px1, py0, py1 = 1180, 1540, 430, 520
mid = (py0 + py1) / 2; half = (py1 - py0) / 2
prof = []
for i in range(0, 13):
    y = py0 + 6 + i * (py1 - py0 - 12) / 12
    v = 1 - ((y - mid) / half) ** 2
    L = 18 + 120 * v
    prof.append(f'<line x1="{px0+40}" y1="{y:.1f}" x2="{px0+40+L:.1f}" y2="{y:.1f}" stroke="{ORANGE}" stroke-width="2" marker-end="url(#ah)"/>')
curve = " ".join(f"{px0+40+18+120*(1-((py0+6+t*(py1-py0-12)/40 - mid)/half)**2):.1f},{py0+6+t*(py1-py0-12)/40:.1f}" for t in range(41))

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#071a33"/><stop offset="0.55" stop-color="{NAVY}"/><stop offset="1" stop-color="#13406b"/>
  </linearGradient>
  <radialGradient id="glow" cx="{cx/W:.3f}" cy="{cy/H:.3f}" r="0.35">
    <stop offset="0" stop-color="{ORANGE}" stop-opacity="0.22"/><stop offset="1" stop-color="{ORANGE}" stop-opacity="0"/>
  </radialGradient>
  <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="{ORANGE}"/></marker>
  <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0.36" stop-color="#fff" stop-opacity="0"/><stop offset="0.56" stop-color="#fff" stop-opacity="1"/>
  </linearGradient>
  <mask id="m"><rect width="{W}" height="{H}" fill="url(#fade)"/></mask>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 L0 0 0 40" fill="none" stroke="#ffffff" stroke-opacity="0.04"/></pattern>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/>
<rect width="{W}" height="{H}" fill="url(#grid)"/>
<rect width="{W}" height="{H}" fill="url(#glow)"/>
<g mask="url(#m)">{"".join(paths)}</g>
<circle cx="{cx}" cy="{cy}" r="{R}" fill="#0e2f55" stroke="{ORANGE}" stroke-width="3"/>
<text x="{cx}" y="{cy+8}" text-anchor="middle" font-family="Inter, Helvetica, Arial, sans-serif" font-size="26" font-weight="700" fill="#ffffff" fill-opacity="0.9">Re</text>
<g>
  <rect x="{px0-20}" y="{py0-60}" width="{px1-px0+40}" height="{py1-py0+80}" rx="14" fill="#071a33" fill-opacity="0.85"/>
  <rect x="{px0}" y="{py0-6}" width="{px1-px0}" height="6" fill="#d9e2ec"/>
  <rect x="{px0}" y="{py1}" width="{px1-px0}" height="6" fill="#d9e2ec"/>
  <line x1="{px0+40}" y1="{py0}" x2="{px0+40}" y2="{py1}" stroke="#ffffff" stroke-opacity="0.5" stroke-dasharray="4 4"/>
  {"".join(prof)}
  <polyline points="{curve}" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.8"/>
  <text x="{px0}" y="{py0-24}" font-family="Inter, Helvetica, Arial, sans-serif" font-size="19" fill="#ffffff" fill-opacity="0.85" font-style="italic">laminar profile: v(r) = v_max [1 − (r/R)²]</text>
</g>
<g font-family="Inter, Helvetica, Arial, sans-serif">
  <rect x="80" y="96" width="64" height="6" rx="3" fill="{ORANGE}"/>
  <text x="80" y="160" font-size="30" font-weight="600" fill="{ORANGE}" letter-spacing="3">ENGR 233 · SPRING 2027</text>
  <text x="80" y="232" font-size="64" font-weight="800" fill="#ffffff">Chemical Engineering</text>
  <text x="80" y="306" font-size="64" font-weight="800" fill="#ffffff">Fluid Mechanics</text>
  <text x="80" y="362" font-size="26" fill="#cfe3f5">From hydrostatics to pumps, pipes and momentum,</text>
  <text x="80" y="398" font-size="26" fill="#cfe3f5">how fluids move through chemical processes.</text>
  <text x="80" y="484" font-size="22" fill="#ffffff" fill-opacity="0.75">Bucknell University · Department of Chemical Engineering · Prof. Jude Okolie</text>
</g>
</svg>'''
open(sys.argv[1], "w").write(svg)
print("wrote", sys.argv[1])
