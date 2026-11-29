"""Give every course PDF the same look: US Letter, cover page, header and footer."""
import sys, json, pymupdf as fitz

W, H = 612, 792
NAVY = (0.11, 0.20, 0.36)
ACCENT = (0.85, 0.45, 0.13)
GREY = (0.40, 0.40, 0.40)
COURSE = "ENGR 233 · Chemical Engineering Fluid Mechanics"
FOOT = "Prof. Jude Okolie · Bucknell University · Spring 2027"
TOP, BOT, SIDE = 46, 40, 30


def cover(doc, title, kind, module):
    p = doc.new_page(width=W, height=H)
    p.draw_rect(fitz.Rect(0, 0, W, 300), color=None, fill=NAVY)
    p.draw_rect(fitz.Rect(0, 300, W, 306), color=None, fill=ACCENT)
    p.insert_textbox(fitz.Rect(54, 70, W - 54, 100), "ENGR 233 · SPRING 2027",
                     fontsize=12, fontname="hebo", color=ACCENT)
    p.insert_textbox(fitz.Rect(54, 100, W - 54, 200),
                     "Chemical Engineering\nFluid Mechanics",
                     fontsize=28, fontname="hebo", color=(1, 1, 1))
    p.insert_textbox(fitz.Rect(54, 225, W - 54, 260),
                     "Fluid statics · Bernoulli & energy balances · Pipe flow & pumps · Momentum balances",
                     fontsize=11, fontname="helv", color=(0.85, 0.88, 0.95))
    p.insert_textbox(fitz.Rect(54, 352, W - 54, 382), kind.upper(),
                     fontsize=12, fontname="hebo", color=ACCENT)
    p.insert_textbox(fitz.Rect(54, 385, W - 54, 470), title,
                     fontsize=24, fontname="hebo", color=NAVY)
    if module:
        p.insert_textbox(fitz.Rect(54, 470, W - 54, 500), module,
                         fontsize=13, fontname="helv", color=GREY)
    p.draw_line((54, 690), (W - 54, 690), color=(0.8, 0.8, 0.8), width=0.6)
    p.insert_textbox(fitz.Rect(54, 700, W - 54, 760),
                     "Prof. Jude Okolie\nDepartment of Chemical Engineering, Bucknell University\n"
                     "judeokolie.gitbook.io",
                     fontsize=10, fontname="helv", color=GREY)


def build(src, out, title, kind, module):
    s = fitz.open(src)
    d = fitz.open()
    cover(d, title, kind, module)
    n = len(s)
    for i in range(n):
        p = d.new_page(width=W, height=H)
        r = s[i].rect
        box = fitz.Rect(SIDE, TOP + 6, W - SIDE, H - BOT - 6)
        sc = min(box.width / r.width, box.height / r.height)
        w, h = r.width * sc, r.height * sc
        x0 = box.x0 + (box.width - w) / 2
        p.show_pdf_page(fitz.Rect(x0, box.y0, x0 + w, box.y0 + h), s, i)
        # header
        p.draw_rect(fitz.Rect(0, 0, W, 6), color=None, fill=NAVY)
        p.insert_text((SIDE, 26), COURSE, fontsize=8.5, fontname="hebo", color=NAVY)
        t = title if len(title) < 60 else title[:57] + "…"
        tw = fitz.get_text_length(t, "helv", 8.5)
        p.insert_text((W - SIDE - tw, 26), t, fontsize=8.5, fontname="helv", color=GREY)
        p.draw_line((SIDE, 34), (W - SIDE, 34), color=ACCENT, width=0.8)
        # footer
        p.draw_line((SIDE, H - BOT + 6), (W - SIDE, H - BOT + 6), color=(0.8, 0.8, 0.8), width=0.5)
        p.insert_text((SIDE, H - BOT + 20), FOOT, fontsize=8, fontname="helv", color=GREY)
        pg = f"Page {i + 1} of {n}"
        pw = fitz.get_text_length(pg, "helv", 8)
        p.insert_text((W - SIDE - pw, H - BOT + 20), pg, fontsize=8, fontname="helv", color=GREY)
    d.set_metadata({"title": f"ENGR 233 – {title}", "author": "Jude Okolie",
                    "subject": "Chemical Engineering Fluid Mechanics", "creator": "", "producer": "", "keywords": ""})
    d.save(out, garbage=4, deflate=True)


if __name__ == "__main__":
    plan = json.load(open(sys.argv[1]))
    srcdir, outdir = sys.argv[2], sys.argv[3]
    for item in plan:
        build(f"{srcdir}/{item['src']}", f"{outdir}/{item['out']}", item["title"], item["kind"], item.get("module", ""))
        print("ok", item["out"])
