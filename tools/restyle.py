"""Restyle the ENGR 233 workbooks onto one template (same fonts, title block, headings, margins, no highlights)."""
import re, sys, copy
import docx
from docx.shared import Pt, Inches, RGBColor, Emu
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn

NAVY = RGBColor(0x1C, 0x33, 0x5C)
ACCENT = RGBColor(0xD9, 0x73, 0x21)
BODY, HEAD = "Times New Roman", "Arial"
TOPICS = {1: "Introduction to Fluid Mechanics and Properties of Fluids", 2: "Fluid Statics",
          3: "Bernoulli's Equation", 4: "Bernoulli's Equation Applications: Flow Measurement",
          5: "Flow Regimes, Reynolds Number and Friction Factor", 6: "Pipe Friction and Pressure Drop",
          7: "Minor Losses and Pumps", 8: "Momentum Balances"}
RUNHDR = re.compile(r"^\s*(FLUID MECHANICS\s*/\s*MODULE\s*\d+|Student workbook\s*[•|]?\s*\d*)\s*$", re.I)
PAGENUM = re.compile(r"^\s*[•|]?\s*\d{1,2}\s*$")
M = "http://schemas.openxmlformats.org/officeDocument/2006/math"
def momentum_eq(d):
    """Replace the layout-table rendering of the momentum balance with a real equation."""
    from lxml import etree
    for tb in d.tables:
        if "\u2211" in "".join(c.text for row in tb.rows for c in row.cells) and len(tb.rows) <= 3:
            from docx.shared import Inches as _I
            newp = d.add_paragraph(); newp.alignment = WD_ALIGN_PARAGRAPH.CENTER
            newp.add_run().add_picture("momentum_eq.png", width=_I(3.6))
            p = newp._p
            tb._tbl.addprevious(p); tb._tbl.getparent().remove(tb._tbl)
            return True
    return False

def setfont(r, name, size=None, bold=None, color=None):
    r.font.name = name
    rpr = r._r.get_or_add_rPr()
    rf = rpr.find(qn("w:rFonts"))
    if rf is None:
        rf = rpr.makeelement(qn("w:rFonts"), {}); rpr.insert(0, rf)
    for a in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
        rf.set(qn(a), name)
    for a in ("w:asciiTheme", "w:hAnsiTheme", "w:cstheme", "w:eastAsiaTheme"):
        if rf.get(qn(a)) is not None: del rf.attrib[qn(a)]
    if size: r.font.size = Pt(size)
    if bold is not None: r.font.bold = bold
    if color is not None: r.font.color.rgb = color

def sz(r):
    return r.font.size.pt if r.font.size else 11.0

def strip_runhdr(p):
    """Remove running header/footer text that was baked into the body."""
    runs = p.runs; changed = False
    for k, r in enumerate(runs):
        if RUNHDR.match(r.text) or re.match(r"^\s*(FLUID MECHANICS\s*/\s*MODULE\s*\d+|Student workbook\s*[•|]\s*)", r.text, re.I):
            r.text = ""; changed = True
            # page number run right after "Student workbook |"
            if k + 1 < len(runs) and re.fullmatch(r"\s*\d+\s*", runs[k + 1].text or ""):
                runs[k + 1].text = ""
            # drop the line break that followed the header
            for br in r._r.findall(qn("w:br")): r._r.remove(br)
            if k + 1 < len(runs):
                for br in runs[k + 1]._r.findall(qn("w:br")): runs[k + 1]._r.remove(br)
    return changed

def is_empty(p):
    if p._p.xpath("./w:pPr/w:pBdr"): return False
    if p._p.findall(".//{%s}oMath" % "http://schemas.openxmlformats.org/officeDocument/2006/math"): return False
    return not p.text.strip() and not p._p.xpath(".//pic:pic | .//w:drawing")

def delete(p):
    p._p.getparent().remove(p._p)

def heading_par(p, level):
    started = False
    for r in p.runs:
        if not started:
            if not r.text.strip():
                r.text = ""; continue
            r.text = r.text.lstrip(); started = True
    p.paragraph_format.tab_stops.clear_all() if hasattr(p.paragraph_format.tab_stops, "clear_all") else None
    pf = p.paragraph_format
    pf.space_before = Pt(14 if level == 1 else 10); pf.space_after = Pt(4); pf.keep_with_next = True
    pf.left_indent = Inches(0); pf.first_line_indent = Inches(0); pf.right_indent = Inches(0)
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    # rule under level-1 headings
    if level == 1:
        ppr = p._p.get_or_add_pPr()
        for old in ppr.findall(qn("w:pBdr")): ppr.remove(old)
        bdr = ppr.makeelement(qn("w:pBdr"), {})
        b = bdr.makeelement(qn("w:bottom"), {qn("w:val"): "single", qn("w:sz"): "6", qn("w:space"): "2", qn("w:color"): "D97321"})
        bdr.append(b); ppr.append(bdr)

MATHFONTS = {"Symbol", "Cambria Math"}

def mark_underscore_bounds(d):
    """Insert breaks where an answer line (underscores) meets question text in the same paragraph."""
    def kind(r):
        t = "".join(x.text or "" for x in r.findall(qn("w:t")))
        if not t.strip(): return None
        return "U" if set(t.strip()) <= set("_") else "T"
    # split runs that contain a bullet in the middle of the text
    for p in d.element.body.iter(qn("w:p")):
        for r in list(p.findall(qn("w:r"))):
            ts = r.findall(qn("w:t"))
            if len(ts) != 1 or not ts[0].text: continue
            t = ts[0].text; k = t.find("\u2022", 1)
            if k > 0 and t[:k].strip():
                r2 = copy.deepcopy(r); ts[0].text = t[:k].rstrip() + " "
                t2 = r2.find(qn("w:t")); t2.text = t[k:]
                t2.set("{http://www.w3.org/XML/1998/namespace}space", "preserve")
                br = r2.makeelement(qn("w:br"), {}); t2.addprevious(br)
                r.addnext(r2)
    for p in d.element.body.iter(qn("w:p")):
        runs = p.findall(qn("w:r")); prev = None
        for r in runs:
            k = kind(r)
            if k is None: continue
            if prev is not None and k != prev:
                br = r.makeelement(qn("w:br"), {})
                rpr = r.find(qn("w:rPr"))
                (rpr.addnext(br) if rpr is not None else r.insert(0, br))
            prev = k

def split_breaks(d):
    """Turn every <w:br/> inside a body paragraph into a real paragraph boundary."""
    mark_underscore_bounds(d)
    body = d.element.body
    for p in list(body.iter(qn("w:p"))):
        if p.getparent() is not body: continue
        if not p.findall(".//" + qn("w:br")): continue
        if p.xpath(".//pic:pic | .//w:drawing"): continue
        ppr = p.find(qn("w:pPr"))
        segs = [[]]
        for r in list(p):
            if r.tag != qn("w:r"):
                if r.tag != qn("w:pPr"): segs[-1].append(r)
                continue
            cur = copy.deepcopy(r); cur_children = [c for c in cur if c.tag != qn("w:rPr")]
            rpr = cur.find(qn("w:rPr"))
            piece = None
            def newrun():
                nr = r.makeelement(qn("w:r"), {})
                if rpr is not None: nr.append(copy.deepcopy(rpr))
                return nr
            piece = newrun()
            for c in cur_children:
                if c.tag == qn("w:br") and c.get(qn("w:type")) in (None, "textWrapping"):
                    segs[-1].append(piece); segs.append([]); piece = newrun()
                else:
                    piece.append(c)
            segs[-1].append(piece)
        if len(segs) < 2: continue
        prev = p
        for seg in segs:
            np_ = p.makeelement(qn("w:p"), {})
            if ppr is not None: np_.append(copy.deepcopy(ppr))
            for x in seg: np_.append(x)
            prev.addnext(np_); prev = np_
        body.remove(p)

def answer_line(p):
    for r in list(p._p.findall(qn("w:r"))): p._p.remove(r)
    pf = p.paragraph_format
    pf.space_before = Pt(13); pf.space_after = Pt(0); pf.left_indent = Inches(0); pf.right_indent = Inches(0)
    pf.first_line_indent = Inches(0); pf.line_spacing = 1.0
    ppr = p._p.get_or_add_pPr()
    for old in ppr.findall(qn("w:pBdr")): ppr.remove(old)
    bdr = ppr.makeelement(qn("w:pBdr"), {})
    bdr.append(bdr.makeelement(qn("w:bottom"), {qn("w:val"): "single", qn("w:sz"): "4", qn("w:space"): "1", qn("w:color"): "A6A6A6"}))
    ppr.append(bdr)

def body_spacing(p):
    pf = p.paragraph_format
    pf.space_before = Pt(3); pf.space_after = Pt(3); pf.line_spacing = 1.1
    pf.right_indent = Inches(0)
    if pf.left_indent is not None and pf.left_indent < Inches(0.15): pf.left_indent = Inches(0)

def restyle(path, n, out):
    d = docx.Document(path)
    split_breaks(d)
    momentum_eq(d)
    # page setup
    for s in d.sections:
        s.page_width, s.page_height = Inches(8.5), Inches(11)
        s.left_margin = s.right_margin = Inches(0.85)
        s.top_margin = s.bottom_margin = Inches(0.8)
        s.header_distance = s.footer_distance = Inches(0.4)
        for part in (s.header, s.footer):
            for p in part.paragraphs:
                for r in p.runs: r.text = ""
    textw = Inches(8.5 - 1.7)
    st = d.styles["Normal"]; st.font.name = BODY; st.font.size = Pt(11)
    st.paragraph_format.space_after = Pt(4)

    paras = list(d.paragraphs)
    # 1) remove baked-in running headers
    prev_hdr = False
    global force_h1
    force_h1 = set()
    for p in paras:
        if strip_runhdr(p) and is_empty(p):
            delete(p); prev_hdr = True; continue
        if prev_hdr and p.text.strip() and not PAGENUM.match(p.text) and len(p.text) < 70:
            force_h1.add(p._p)
        if PAGENUM.match(p.text) and (prev_hdr or p.alignment == 2):
            delete(p); prev_hdr = False; continue
        prev_hdr = False
    paras = list(d.paragraphs)
    # 2) drop the old title paragraph (first paragraph with a big run) and anything empty before it
    title_idx = None
    for k, p in enumerate(paras[:6]):
        if any(sz(r) >= 15.5 for r in p.runs if r.text.strip()):
            title_idx = k; break
    first = paras[0]
    if title_idx is not None:
        tp = paras[title_idx]
        # keep any body text that was merged into the title paragraph after a line break
        big = [r for r in tp.runs if r.text.strip() and sz(r) >= 15.5]
        for r in big: r.text = ""
        for k in range(title_idx):
            if is_empty(paras[k]): delete(paras[k])
        rest = [r for r in tp.runs if r.text.strip()]
        if not rest: anchor = tp
        else:
            # strip leading breaks
            for r in tp.runs:
                if r.text.strip(): break
                for br in r._r.findall(qn("w:br")): r._r.remove(br)
            anchor = tp
    else:
        anchor = first
    # drop a second title line (e.g. "Module 6: Pipe Friction...") left right after the title
    if title_idx is not None:
        nxt = anchor._p.getnext()
        if nxt is not None and nxt.tag == qn("w:p"):
            from docx.text.paragraph import Paragraph
            np_ = Paragraph(nxt, anchor._parent)
            if any(sz(r) >= 15.5 for r in np_.runs if r.text.strip()) and re.search(r"module\s*\d", np_.text, re.I):
                delete(np_)
    # 3) new title block before anchor
    kicker = anchor.insert_paragraph_before()
    rk = kicker.add_run(f"ENGR 233 · CHEMICAL ENGINEERING FLUID MECHANICS · MODULE {n}")
    setfont(rk, HEAD, 9, True, ACCENT)
    kicker.paragraph_format.space_after = Pt(2)
    t = anchor.insert_paragraph_before()
    rt = t.add_run(TOPICS[n]); setfont(rt, HEAD, 20, True, NAVY)
    t.paragraph_format.space_after = Pt(0)
    sub = anchor.insert_paragraph_before()
    rs = sub.add_run("Student Workbook"); setfont(rs, HEAD, 12, False, RGBColor(0x55, 0x55, 0x55))
    sub.paragraph_format.space_after = Pt(6)
    heading_par(sub, 1)
    sub.paragraph_format.space_before = Pt(0)
    info = anchor.insert_paragraph_before()
    ri = info.add_run("Name: ________________________________     Date: ______________     Section: ______")
    setfont(ri, BODY, 10.5, False, RGBColor(0x33, 0x33, 0x33))
    info.paragraph_format.space_before = Pt(8); info.paragraph_format.space_after = Pt(10)
    if title_idx is not None and is_empty(anchor): delete(anchor)

    # 4) restyle every remaining body paragraph
    new = {kicker._p, t._p, sub._p, info._p}
    for p in d.paragraphs:
        if p._p in new: continue
        runs = [r for r in p.runs if r.text]
        hl = [r for r in runs if r.font.highlight_color]
        for r in p.runs:
            r.font.highlight_color = None
            rpr = r._r.rPr
            if rpr is not None:
                for sh in rpr.findall(qn("w:shd")): rpr.remove(sh)
        txt = p.text.strip()
        big = [r for r in runs if r.text.strip() and sz(r) >= 17 and r.font.name not in MATHFONTS]
        mid = [r for r in runs if r.text.strip() and 12.5 <= sz(r) < 17 and r.font.name not in MATHFONTS and not set(r.text.strip()) <= set("_ \n")]
        if txt and set(txt) <= set("_ \t") and len(txt) >= 15:
            answer_line(p); continue
        if not big and not hl and not mid and p._p not in force_h1: body_spacing(p)
        if p._p in force_h1 and not big:
            big = [r for r in runs if r.text.strip()]
        if big:  # section titles (e.g. Module 8 page titles)
            for r in big: setfont(r, HEAD, 13.5, True, NAVY); r.font.underline = False
            heading_par(p, 1)
        elif hl and not set(txt) <= set("_ "):
            # highlighted text = section heading; text after a break stays body
            for r in hl: setfont(r, HEAD, 12.5, True, NAVY); r.font.underline = False
            heading_par(p, 1)
        elif mid:
            for r in mid: setfont(r, HEAD, 11.5, True, NAVY); r.font.underline = False
            heading_par(p, 2)
        for r in p.runs:
            if r in big or r in hl or r in mid: continue
            if r.font.name in MATHFONTS: continue
            r.font.underline = False if (r in hl) else r.font.underline
            s = sz(r)
            if s < 7.6:      # hand-made subscripts: keep size, unify font
                setfont(r, BODY)
            else:
                setfont(r, BODY, 11)
                if set(r.text.strip()) <= set("_"):
                    r.font.color.rgb = RGBColor(0x88, 0x88, 0x88)
        # remove empty paragraphs piling up (keep single blanks)
    prev_empty = False
    for p in list(d.paragraphs):
        e = is_empty(p)
        if e and prev_empty: delete(p)
        prev_empty = e
    # tables: unify font
    for tb in d.tables:
        for row in tb.rows:
            for c in row.cells:
                for p in c.paragraphs:
                    for r in p.runs:
                        r.font.highlight_color = None
                        if r.font.name in MATHFONTS: continue
                        setfont(r, BODY, 10.5 if (r.font.size is None or r.font.size.pt >= 9.5) else None)
    # images: fit text width
    for sh in d.inline_shapes:
        if sh.width and sh.width > textw:
            ratio = textw / sh.width; sh.width = int(textw); sh.height = int(sh.height * ratio)
    cp = d.core_properties
    cp.author = "Jude Okolie"; cp.last_modified_by = ""; cp.title = f"ENGR 233 Module {n} Student Workbook: {TOPICS[n]}"
    cp.comments = ""; cp.keywords = ""
    d.save(out)

if __name__ == "__main__":
    for n in range(1, 9):
        restyle(f"src/wb{n}.docx", n, f"out/module-{n:02d}-workbook.docx")
        print("ok", n)
