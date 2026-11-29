"""Build ENGR 233 lab documents (manuals, workbooks, guide) from a light markup, in the course workbook style.

Markup (one item per line):
  # Heading 1            ## Heading 2
  - bullet               1. numbered step (number kept as typed)
  EQ: equation text      (centred, italic serif)
  NOTE: text             (shaded call-out box)
  TABLE: a | b | c       header row; following lines starting with '|' are body rows
  ROWS: n                n blank body rows for the last table
  LINES: n               n ruled answer lines
  BOX: n                 an empty bordered box n lines tall (sketch space)
  PAGEBREAK
  anything else          body paragraph; **bold** and *italic* inline
"""
import re, sys
import docx
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn

NAVY = RGBColor(0x1C, 0x33, 0x5C); ACCENT = RGBColor(0xD9, 0x73, 0x21); GREY = RGBColor(0x55, 0x55, 0x55)
BODY, HEAD = "Times New Roman", "Arial"


def font(r, name, size=11, bold=None, italic=None, color=None):
    r.font.name = name
    rpr = r._r.get_or_add_rPr(); rf = rpr.find(qn("w:rFonts"))
    if rf is None:
        rf = rpr.makeelement(qn("w:rFonts"), {}); rpr.insert(0, rf)
    for a in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"): rf.set(qn(a), name)
    r.font.size = Pt(size)
    if bold is not None: r.font.bold = bold
    if italic is not None: r.font.italic = italic
    if color is not None: r.font.color.rgb = color


SUBSUP = re.compile(r"_\{([^}]*)\}|_([A-Za-z0-9]{1,6})(?![A-Za-z0-9])|\^\(([^)]*)\)")


def runs(p, text, name, size, bold=None, italic=None, color=None):
    pos = 0
    for m in SUBSUP.finditer(text):
        if m.start() > pos:
            font(p.add_run(text[pos:m.start()]), name, size, bold, italic, color)
        sub = m.group(1) or m.group(2)
        r = p.add_run(sub if sub is not None else m.group(3))
        font(r, name, size, bold, italic, color)
        if sub is not None: r.font.subscript = True
        else: r.font.superscript = True
        pos = m.end()
    if pos < len(text):
        font(p.add_run(text[pos:]), name, size, bold, italic, color)


def inline(p, text, size=11, name=BODY, color=None):
    for part in re.split(r"(\*\*[^*]+\*\*|\*[^*]+\*)", text):
        if not part: continue
        if part.startswith("**"):
            runs(p, part[2:-2], name, size, bold=True, color=color)
        elif part.startswith("*") and len(part) > 2:
            runs(p, part[1:-1], name, size, italic=True, color=color)
        else:
            runs(p, part, name, size, color=color)


def border(p, side="bottom", color="D97321", sz="6"):
    ppr = p._p.get_or_add_pPr(); bdr = ppr.find(qn("w:pBdr"))
    if bdr is None:
        bdr = ppr.makeelement(qn("w:pBdr"), {}); ppr.append(bdr)
    bdr.append(bdr.makeelement(qn(f"w:{side}"), {qn("w:val"): "single", qn("w:sz"): sz, qn("w:space"): "2", qn("w:color"): color}))


def shade(el, fill):
    pr = el.get_or_add_tcPr() if hasattr(el, "get_or_add_tcPr") else el._p.get_or_add_pPr()
    s = pr.makeelement(qn("w:shd"), {qn("w:val"): "clear", qn("w:color"): "auto", qn("w:fill"): fill}); pr.append(s)


def spacing(p, before=0, after=4, line=1.1):
    pf = p.paragraph_format; pf.space_before = Pt(before); pf.space_after = Pt(after); pf.line_spacing = line


def build(md, out, lab, kind, title, student=False):
    d = docx.Document()
    s = d.sections[0]
    s.page_width, s.page_height = Inches(8.5), Inches(11)
    s.left_margin = s.right_margin = Inches(0.85); s.top_margin = s.bottom_margin = Inches(0.8)
    st = d.styles["Normal"]; st.font.name = BODY; st.font.size = Pt(11)
    # title block
    p = d.add_paragraph(); spacing(p, 0, 2)
    font(p.add_run(f"ENGR 233 · CHEMICAL ENGINEERING FLUID MECHANICS · LAB {lab}"), HEAD, 8.5, bold=True, color=ACCENT)
    p = d.add_paragraph(); spacing(p, 0, 2)
    font(p.add_run(title), HEAD, 20, bold=True, color=NAVY)
    p = d.add_paragraph(); spacing(p, 0, 6); border(p)
    font(p.add_run(kind), HEAD, 12, color=GREY)
    if student:
        p = d.add_paragraph(); spacing(p, 4, 10)
        font(p.add_run("Name: ________________________________     Date: ______________     Section: ______"), BODY, 11)
    table = None
    for raw in md.strip("\n").splitlines():
        line = raw.rstrip()
        if not line.strip():
            continue
        if table is not None and not (line.startswith("|") or line.startswith("ROWS:")):
            table = None; d.add_paragraph().paragraph_format.space_after = Pt(0)
        if line.startswith("## "):
            p = d.add_paragraph(); spacing(p, 10, 3); p.paragraph_format.keep_with_next = True
            font(p.add_run(line[3:]), HEAD, 11.5, bold=True, color=NAVY); table = None
        elif line.startswith("# "):
            p = d.add_paragraph(); spacing(p, 14, 4); p.paragraph_format.keep_with_next = True; border(p)
            font(p.add_run(line[2:]), HEAD, 13.5, bold=True, color=NAVY); table = None
        elif line.startswith("- "):
            p = d.add_paragraph(); spacing(p, 0, 2)
            p.paragraph_format.left_indent = Inches(0.3); p.paragraph_format.first_line_indent = Inches(-0.18)
            inline(p, "•  " + line[2:]); table = None
        elif re.match(r"^\d+[a-z]?\.\s", line):
            n, rest = line.split(" ", 1)
            p = d.add_paragraph(); spacing(p, 0, 3)
            p.paragraph_format.left_indent = Inches(0.35); p.paragraph_format.first_line_indent = Inches(-0.28)
            font(p.add_run(n + "  "), BODY, 11, bold=True); inline(p, rest); table = None
        elif line.startswith("EQ:"):
            p = d.add_paragraph(); spacing(p, 3, 5); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            runs(p, line[3:].strip(), "DejaVu Serif", 11, italic=True); table = None
        elif line.startswith("NOTE:"):
            t = d.add_table(rows=1, cols=1); t.alignment = WD_TABLE_ALIGNMENT.CENTER
            c = t.cell(0, 0); shade(c._tc, "EEF2F8"); c.paragraphs[0].text = ""
            inline(c.paragraphs[0], line[5:].strip(), 10.5); spacing(c.paragraphs[0], 3, 3)
            setborders(t, "1C335C"); d.add_paragraph().paragraph_format.space_after = Pt(0); table = None
        elif line.startswith("TABLE:"):
            cols = [x.strip() for x in line[6:].split("|")]
            table = d.add_table(rows=1, cols=len(cols)); table.alignment = WD_TABLE_ALIGNMENT.CENTER
            setborders(table, "8C9AB0")
            for i, h in enumerate(cols):
                c = table.rows[0].cells[i]; shade(c._tc, "1C335C"); c.paragraphs[0].text = ""
                runs(c.paragraphs[0], h, HEAD, 8.5, bold=True, color=RGBColor(255, 255, 255))
                c.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
            hdr = table.rows[0]._tr.get_or_add_trPr()
            hdr.append(hdr.makeelement(qn("w:tblHeader"), {}))
        elif line.startswith("|") and table is not None:
            vals = [x.strip() for x in line.strip().strip("|").split("|")]
            row = table.add_row()
            for i, v in enumerate(vals[: len(row.cells)]):
                row.cells[i].paragraphs[0].text = ""; inline(row.cells[i].paragraphs[0], v, 9.5)
                spacing(row.cells[i].paragraphs[0], 1, 1)
        elif line.startswith("ROWS:") and table is not None:
            for _ in range(int(line[5:])):
                row = table.add_row(); row.height = Inches(0.27)
            table = None; d.add_paragraph().paragraph_format.space_after = Pt(0)
        elif line.startswith("LINES:"):
            for _ in range(int(line[6:])):
                p = d.add_paragraph(); spacing(p, 0, 0, 1.0); p.paragraph_format.space_before = Pt(13)
                border(p, "bottom", "9AA5B5", "4")
            table = None
        elif line.startswith("BOX:"):
            t = d.add_table(rows=1, cols=1); setborders(t, "9AA5B5"); c = t.cell(0, 0)
            for _ in range(int(line[4:]) - 1): c.add_paragraph()
            d.add_paragraph().paragraph_format.space_after = Pt(0); table = None
        elif line.strip() == "PAGEBREAK":
            d.add_paragraph().add_run().add_break(WD_BREAK.PAGE); table = None
        else:
            if table is not None:
                table = None; d.add_paragraph().paragraph_format.space_after = Pt(0)
            p = d.add_paragraph(); spacing(p, 0, 5); inline(p, line.strip())
    d.core_properties.author = "Jude Okolie"; d.core_properties.title = f"ENGR 233 Lab {lab} – {title}"
    d.core_properties.last_modified_by = "Jude Okolie"; d.core_properties.comments = ""
    d.save(out)


def setborders(t, color):
    tblPr = t._tbl.tblPr
    b = tblPr.makeelement(qn("w:tblBorders"), {})
    for side in ("top", "left", "bottom", "right", "insideH", "insideV"):
        b.append(b.makeelement(qn(f"w:{side}"), {qn("w:val"): "single", qn("w:sz"): "4", qn("w:color"): color}))
    tblPr.append(b)


if __name__ == "__main__":
    import importlib.util, json
    spec = importlib.util.spec_from_file_location("content", sys.argv[1]); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    for doc in m.DOCS:
        build(doc["md"], f"{sys.argv[2]}/{doc['out']}.docx", doc["lab"], doc["kind"], doc["title"], doc.get("student", False))
        print("built", doc["out"])
