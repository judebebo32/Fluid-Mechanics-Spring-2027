"""Render the GitBook markdown source into one self-contained GitBook-style HTML page with hash routing."""
import os, re, sys, html, markdown

SRC, OUT = sys.argv[1], sys.argv[2]

def pid(path):
    path = os.path.normpath(path)
    if path == "README.md": return "home"
    d, f = os.path.split(path)
    if f == "README.md": return d
    return os.path.splitext(f)[0]

# parse SUMMARY
groups, order = [], []
cur = {"name": None, "items": []}; groups.append(cur)
for line in open(os.path.join(SRC, "SUMMARY.md")):
    line = line.rstrip()
    if line.startswith("## "):
        cur = {"name": line[3:], "items": []}; groups.append(cur)
    m = re.match(r"\* \[(.+?)\]\((.+?)\)", line)
    if m:
        cur["items"].append((m.group(1), m.group(2))); order.append((m.group(1), m.group(2)))

def fix_links(htm, base):
    def rep(m):
        href = m.group(1)
        if href.startswith(("http://", "https://", "mailto:")):
            return f'href="{href}" target="_blank" rel="noopener"'
        target = os.path.normpath(os.path.join(os.path.dirname(base), href))
        if target.lower().endswith(".pdf"):
            return f'href="{target}" target="_blank" rel="noopener"'
        return f'href="#{pid(target)}"'
    return re.sub(r'href="([^"]+)"', rep, htm)

sections = []
for i, (title, path) in enumerate(order):
    md = open(os.path.join(SRC, path)).read()
    hero = ""
    fm = re.match(r"^---\n(.*?)\n---\n", md, flags=re.S)
    if fm:
        md = md[fm.end():]
        cov = re.search(r"cover:\s*(\S+)", fm.group(1))
        if cov: hero = '<img class="hero" src="assets/' + os.path.basename(cov.group(1)) + '" alt="Course cover">'

    md = re.sub(r"\n---\n\n.*?\n*$", "\n", md, flags=re.S) if "&nbsp;|&nbsp;" in md or "← [" in md else md
    body = markdown.markdown(md, extensions=["tables", "sane_lists"])
    body = fix_links(body, path)
    prev_ = order[i-1] if i > 0 else None
    next_ = order[i+1] if i < len(order)-1 else None
    nav = '<div class="pn">'
    nav += f'<a class="prev" href="#{pid(prev_[1])}"><small>Previous</small>{html.escape(prev_[0])}</a>' if prev_ else "<span></span>"
    nav += f'<a class="next" href="#{pid(next_[1])}"><small>Next</small>{html.escape(next_[0])}</a>' if next_ else "<span></span>"
    nav += "</div>"
    sections.append(f'<section id="p-{pid(path)}" data-id="{pid(path)}" data-title="{html.escape(title)}">{hero}{body}{nav}</section>')

side = []
for g in groups:
    if g["name"]: side.append(f'<div class="grp">{html.escape(g["name"])}</div>')
    for t, p in g["items"]:
        side.append(f'<a class="nav" data-id="{pid(p)}" href="#{pid(p)}">{html.escape(t)}</a>')

TITLE = os.environ.get("BOOK_TITLE", "ENGR 233: Chemical Engineering Fluid Mechanics")
page = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{TITLE}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
.hero{{width:100%;height:auto;border-radius:14px;margin:0 0 28px;display:block;box-shadow:0 8px 30px rgba(11,37,69,.18)}}
:root{{--bg:#fff;--side:#f7f8fa;--line:#e6e8eb;--text:#1f2329;--muted:#5f6670;--accent:#1f5fae;--accent-bg:#eaf1fb;--code:#f3f4f6}}
@media (prefers-color-scheme:dark){{:root{{--bg:#16181c;--side:#1c1f24;--line:#2c3036;--text:#e6e8eb;--muted:#9aa1ab;--accent:#7fb0f0;--accent-bg:#1f2a3a;--code:#23272e}}}}
*{{box-sizing:border-box}}html,body{{margin:0;height:100%}}
body{{font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif;color:var(--text);background:var(--bg);font-size:16px;line-height:1.65}}
.top{{display:none;position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line);padding:10px 16px;align-items:center;gap:12px}}
.top button{{background:none;border:1px solid var(--line);color:var(--text);border-radius:6px;padding:6px 10px;font:inherit;cursor:pointer}}
.top b{{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}
.wrap{{display:flex;min-height:100%}}
aside{{width:290px;flex:0 0 290px;background:var(--side);border-right:1px solid var(--line);position:sticky;top:0;height:100vh;overflow-y:auto;padding:20px 12px 40px}}
.brand{{font-weight:700;font-size:15px;padding:4px 10px 4px;line-height:1.35}}
.brand small{{display:block;font-weight:500;color:var(--muted);font-size:12.5px;margin-top:2px}}
#q{{width:100%;margin:14px 0 6px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--text);font:inherit;font-size:14px}}
.grp{{font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);font-weight:600;padding:18px 10px 6px}}
a.nav{{display:block;padding:6px 10px;border-radius:6px;color:var(--text);text-decoration:none;font-size:14px;line-height:1.4}}
a.nav:hover{{background:var(--line)}}a.nav.on{{background:var(--accent-bg);color:var(--accent);font-weight:600}}
a.nav.hide{{display:none}}
main{{flex:1;min-width:0;padding:48px 56px 80px}}
section{{display:none;max-width:820px;margin:0 auto}}section.on{{display:block}}
h1{{font-size:30px;line-height:1.25;margin:0 0 20px;letter-spacing:-.01em}}
h2{{font-size:21px;margin:36px 0 12px;padding-top:8px;border-top:1px solid var(--line)}}
h1+h2,h1+p+h2{{border-top:none}}
a{{color:var(--accent)}}
blockquote{{margin:16px 0;padding:12px 16px;border-left:4px solid var(--accent);background:var(--accent-bg);border-radius:0 8px 8px 0;color:var(--text)}}
blockquote p{{margin:4px 0}}
table{{border-collapse:collapse;width:100%;margin:14px 0;font-size:14.5px;display:block;overflow-x:auto}}
th,td{{border:1px solid var(--line);padding:8px 12px;text-align:left;vertical-align:top}}th{{background:var(--side);font-weight:600}}
code{{background:var(--code);padding:1px 5px;border-radius:4px;font-size:.92em}}
li{{margin:3px 0}}
.pn{{display:flex;justify-content:space-between;gap:16px;margin-top:48px;padding-top:20px;border-top:1px solid var(--line)}}
.pn a{{flex:1;max-width:48%;border:1px solid var(--line);border-radius:10px;padding:12px 16px;text-decoration:none;color:var(--text);font-weight:600;font-size:14.5px}}
.pn a:hover{{border-color:var(--accent)}}.pn small{{display:block;color:var(--muted);font-weight:500;font-size:12px}}.pn .next{{text-align:right;margin-left:auto}}
@media (max-width:900px){{.top{{display:flex}}aside{{position:fixed;left:0;top:0;z-index:10;transform:translateX(-100%);transition:transform .2s;box-shadow:0 0 30px rgba(0,0,0,.2)}}aside.open{{transform:none}}main{{padding:24px 18px 60px}}h1{{font-size:25px}}}}
</style></head><body>
<div class="top"><button id="tg" aria-label="Open menu">☰</button><b>ENGR 233 Fluid Mechanics</b></div>
<div class="wrap">
<aside id="sb"><div class="brand">ENGR 233<small>Chemical Engineering Fluid Mechanics · Spring 2027</small></div>
<input id="q" type="search" placeholder="Search the book…" aria-label="Search">
{''.join(side)}
</aside>
<main id="main">{''.join(sections)}</main></div>
<script>
const secs=[...document.querySelectorAll('section')],navs=[...document.querySelectorAll('a.nav')],sb=document.getElementById('sb');
function show(){{let id=(location.hash||'#home').slice(1);if(!document.getElementById('p-'+id))id=document.getElementById('p-home')?'home':document.querySelector('section').dataset.id;
secs.forEach(s=>s.classList.toggle('on',s.dataset.id===id));navs.forEach(a=>a.classList.toggle('on',a.dataset.id===id));
document.title=(id==='home'?'':document.getElementById('p-'+id).dataset.title+' · ')+'{TITLE}';sb.classList.remove('open');window.scrollTo(0,0);}}
addEventListener('hashchange',show);show();
document.getElementById('tg').onclick=()=>sb.classList.toggle('open');
const text={{}};secs.forEach(s=>text[s.dataset.id]=s.textContent.toLowerCase());
document.getElementById('q').addEventListener('input',e=>{{const v=e.target.value.trim().toLowerCase();
navs.forEach(a=>a.classList.toggle('hide',!!v&&!text[a.dataset.id].includes(v)));}});
document.addEventListener('keydown',e=>{{if(e.target.tagName==='INPUT')return;const on=document.querySelector('section.on');
const a=on&&on.querySelector(e.key==='ArrowRight'?'.pn .next':e.key==='ArrowLeft'?'.pn .prev':null);if(a)location.hash=a.getAttribute('href');}});
</script></body></html>"""
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, "w").write(page)
print(len(page))
