"""Excel data templates for the ENGR 233 labs (inputs in blue, formulas in black, charts pre-built)."""
import sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.chart import ScatterChart, Reference, Series
from openpyxl.workbook.defined_name import DefinedName

NAVY = "1C335C"; ORANGE = "D97321"
HDR = PatternFill("solid", fgColor=NAVY); INP = PatternFill("solid", fgColor="EEF2F8")
thin = Side(style="thin", color="B8C2D3"); BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
BLUE = Font(color="1F4FBF"); WH = Font(bold=True, color="FFFFFF")


def title(ws, lab, t, note):
    ws["A1"] = f"ENGR 233 · LAB {lab}"; ws["A1"].font = Font(bold=True, color=ORANGE, size=10)
    ws["A2"] = t; ws["A2"].font = Font(bold=True, color=NAVY, size=15)
    ws["A3"] = note; ws["A3"].font = Font(italic=True, color="555555", size=9)


def consts(wb, ws, row, items):
    ws.cell(row, 1, "Constants and apparatus data").font = Font(bold=True, color=NAVY)
    for i, (label, name, val, unit) in enumerate(items):
        r = row + 1 + i
        ws.cell(r, 1, label); c = ws.cell(r, 2, val); c.fill = INP; c.font = BLUE; c.border = BOX
        ws.cell(r, 3, unit).font = Font(color="555555")
        wb.defined_names[name] = DefinedName(name, attr_text=f"'{ws.title}'!$B${r}")
    return row + len(items) + 2


def table(ws, row, headers, n, inputs, formulas, widths=None):
    for j, h in enumerate(headers):
        c = ws.cell(row, j + 1, h); c.fill = HDR; c.font = WH; c.alignment = Alignment(wrap_text=True, horizontal="center", vertical="center"); c.border = BOX
    ws.row_dimensions[row].height = 32
    for i in range(n):
        r = row + 1 + i
        for j in range(len(headers)):
            c = ws.cell(r, j + 1); c.border = BOX
            if j < inputs:
                c.fill = INP; c.font = BLUE
            else:
                f = formulas[j - inputs]
                c.value = f.format(r=r) if f else None
                c.number_format = "0.000E+00" if "m³/s" in headers[j] else "0.0000"
    for j, w in enumerate(widths or []):
        ws.column_dimensions[chr(65 + j)].width = w
    return row + 1, row + n


def scatter(ws, anchor, t, xt, yt, series, line=False):
    ch = ScatterChart(); ch.title = t; ch.style = 13; ch.x_axis.title = xt; ch.y_axis.title = yt
    ch.height, ch.width = 8, 15; ch.legend.position = "b"
    for (xref, yref, name, marker) in series:
        s = Series(yref, xref, title=name)
        if marker:
            s.marker.symbol = "circle"; s.marker.size = 6; s.graphicalProperties.line.noFill = True
        else:
            s.marker.symbol = "none"
        ch.series.append(s)
    ch.x_axis.delete = False; ch.y_axis.delete = False
    ws.add_chart(ch, anchor)


B = '=IF(OR({a}="",{b}=""),"",{f})'

# ---------------- LAB 1
def lab1(path):
    wb = Workbook(); ws = wb.active; ws.title = "Practice"
    title(ws, 1, "Density from a mass–volume line (practice data)", "Blue cells are inputs. Replace the practice data with your own; everything else updates.")
    r = consts(wb, ws, 5, [("Literature density of glycerol (20 °C)", "rho_lit", 1261, "kg/m³")])
    a, b = table(ws, r, ["V (mL)", "m (g)", "V (m³)", "m (kg)", "Fitted m (g)"], 5, 2,
                 ['=IF(A{r}="","",A{r}*1E-6)', '=IF(B{r}="","",B{r}/1000)', '=IF(A{r}="","",$H$9*A{r}+$H$10)'], [22, 12, 14, 12, 14])
    for i, (v, m) in enumerate([(10, 12.4), (20, 25.3), (30, 37.6), (40, 50.6), (50, 63.0)]):
        ws.cell(a + i, 1, v); ws.cell(a + i, 2, m)
    ws["G8"] = "Linear fit"; ws["G8"].font = Font(bold=True, color=NAVY)
    for k, (lab, f) in enumerate([("Slope (g/mL)", f"=SLOPE(B{a}:B{b},A{a}:A{b})"), ("Intercept (g)", f"=INTERCEPT(B{a}:B{b},A{a}:A{b})"),
                                  ("R²", f"=RSQ(B{a}:B{b},A{a}:A{b})"), ("Density (kg/m³)", "=H9*1000"),
                                  ("Std. error of slope (g/mL)", f"=INDEX(LINEST(B{a}:B{b},A{a}:A{b},TRUE,TRUE),2,1)"),
                                  ("Difference from literature (%)", "=ABS(H12-rho_lit)/rho_lit*100")]):
        ws.cell(9 + k, 7, lab); c = ws.cell(9 + k, 8, f); c.number_format = "0.0000"
    ws.column_dimensions["G"].width = 30; ws.column_dimensions["H"].width = 12
    scatter(ws, "G17", "Mass vs volume", "Volume, V (mL)", "Mass, m (g)",
            [(Reference(ws, min_col=1, min_row=a, max_row=b), Reference(ws, min_col=2, min_row=a, max_row=b), "Measured", True),
             (Reference(ws, min_col=1, min_row=a, max_row=b), Reference(ws, min_col=5, min_row=a, max_row=b), "Linear fit", False)])
    # lab data sheet
    w2 = wb.create_sheet("Lab data")
    title(w2, 1, "Fluid properties: your data", "Enter stepwise volume/mass readings for each fluid (columns A–B, D–E, G–H, J–K).")
    for k, fl in enumerate(["Water", "Glycerol", "Mineral oil", "Unknown mix"]):
        col = 1 + 3 * k
        w2.cell(5, col, fl).font = Font(bold=True, color=NAVY)
        for j, h in enumerate(["V (mL)", "m (g)"]):
            c = w2.cell(6, col + j, h); c.fill = HDR; c.font = WH
            for i in range(8):
                cc = w2.cell(7 + i, col + j); cc.fill = INP; cc.border = BOX; cc.font = BLUE
        L = lambda c: chr(64 + c)
        w2.cell(16, col, "ρ (kg/m³)"); w2.cell(16, col + 1, f'=IFERROR(SLOPE({L(col+1)}7:{L(col+1)}14,{L(col)}7:{L(col)}14)*1000,"")')
        w2.cell(17, col, "Intercept (g)"); w2.cell(17, col + 1, f'=IFERROR(INTERCEPT({L(col+1)}7:{L(col+1)}14,{L(col)}7:{L(col)}14),"")')
        w2.cell(18, col, "R²"); w2.cell(18, col + 1, f'=IFERROR(RSQ({L(col+1)}7:{L(col+1)}14,{L(col)}7:{L(col)}14),"")')
    w2["A20"] = "Mass fraction of glycerol in unknown (ideal mixing):"; w2["A20"].font = Font(bold=True)
    w2["H20"] = '=IFERROR((1/K16-1/B16)/(1/E16-1/B16),"")'
    w3 = wb.create_sheet("Uncertainty")
    title(w3, 1, "Repeated readings", "Enter up to 10 repeated readings of one quantity.")
    c = w3.cell(5, 1, "Reading"); c.fill = HDR; c.font = WH
    for i in range(10):
        cc = w3.cell(6 + i, 1); cc.fill = INP; cc.border = BOX; cc.font = BLUE
    for k, (lab, f) in enumerate([("n", "=COUNT(A6:A15)"), ("Mean", '=IFERROR(AVERAGE(A6:A15),"")'), ("Std. dev. s", '=IFERROR(_xlfn.STDEV.S(A6:A15),"")'),
                                  ("Std. uncertainty of mean s/√n", '=IFERROR(C7/SQRT(C5),"")'), ("Relative uncertainty (%)", '=IFERROR(C8/C6*100,"")')]):
        w3.cell(5 + k, 2, lab); w3.cell(5 + k, 3, f)
    w3.column_dimensions["B"].width = 30
    wb.save(path)


def lab2(path):
    wb = Workbook(); ws = wb.active; ws.title = "Drainage"
    title(ws, 2, "Tank drainage and siphon: one configuration per sheet", "Copy this sheet for each configuration. Enter h (mm) and t (s).")
    r = consts(wb, ws, 5, [("Tank inside diameter D_T", "DT", None, "m"), ("Outlet / siphon inside diameter d", "d_out", None, "m"),
                           ("Tube length L", "L_tube", None, "m"), ("Exit distance below tank bottom z_e", "ze", None, "m"),
                           ("Entrance loss K_ent", "Kent", 0.5, "–"), ("Sum of bend losses ΣK (siphon)", "Kb", 0, "–"),
                           ("Friction factor f (average)", "f_avg", 0.03, "–"), ("Water density", "rho", 998, "kg/m³"),
                           ("Water viscosity", "mu", 0.001, "Pa·s"), ("g", "g", 9.81, "m/s²")])
    ws.cell(r, 1, "Area ratio a/A_T"); ws.cell(r, 2, '=IFERROR((d_out/DT)^2,"")')
    ws.cell(r + 1, 1, "C theoretical"); ws.cell(r + 1, 2, '=IFERROR(1/SQRT(1+Kent+Kb+f_avg*L_tube/d_out),"")')
    ws.cell(r + 2, 1, "Slope of √(h+z_e) vs t"); ws.cell(r + 2, 2, None)
    ws.cell(r + 3, 1, "C experimental"); ws.cell(r + 3, 2, None)
    top = r + 5
    a, b = table(ws, top, ["t (s)", "h (mm)", "h (m)", "√(h+z_e) (m^0.5)", "h ideal C=1 (m)", "h model C_theory (m)", "v (m/s)", "Re"], 20, 2,
                 ['=IF(B{r}="","",B{r}/1000)', '=IF(C{r}="","",SQRT(C{r}+ze))',
                  f'=IF(A{{r}}="","",MAX(0,(SQRT($C${top+1}+ze)-SQRT(g/2)*$B${r}*A{{r}})^2-ze))',
                  f'=IF(A{{r}}="","",MAX(0,(SQRT($C${top+1}+ze)-SQRT(g/2)*$B${r}*$B${r+1}*A{{r}})^2-ze))',
                  '=IF(C{r}="","",$B$' + str(r + 1) + '*SQRT(2*g*(C{r}+ze)))', '=IF(G{r}="","",rho*G{r}*d_out/mu)'],
                 [36, 12, 12, 16, 16, 18, 12, 12])
    ws.cell(r + 2, 2, f"=IFERROR(SLOPE(D{a}:D{b},A{a}:A{b}),\"\")")
    ws.cell(r + 3, 2, f'=IFERROR(-B{r+2}/(B{r}*SQRT(g/2)),"")')
    scatter(ws, "J5", "Level vs time", "Time, t (s)", "Level, h (m)",
            [(Reference(ws, min_col=1, min_row=a, max_row=b), Reference(ws, min_col=3, min_row=a, max_row=b), "Measured", True),
             (Reference(ws, min_col=1, min_row=a, max_row=b), Reference(ws, min_col=5, min_row=a, max_row=b), "Ideal (C = 1)", False),
             (Reference(ws, min_col=1, min_row=a, max_row=b), Reference(ws, min_col=6, min_row=a, max_row=b), "Model with losses", False)])
    scatter(ws, "J22", "Linearised drainage", "Time, t (s)", "√(h + z_e) (m^0.5)",
            [(Reference(ws, min_col=1, min_row=a, max_row=b), Reference(ws, min_col=4, min_row=a, max_row=b), "Measured", True)])
    wb.save(path)


def lab3(path):
    wb = Workbook(); ws = wb.active; ws.title = "Reynolds"
    title(ws, 3, "Flow regimes and Reynolds number", "Enter volume (mL), time (s) and regime code (1 laminar, 2 transitional, 3 turbulent).")
    r = consts(wb, ws, 5, [("Tube inside diameter D", "D", None, "m"), ("Water density", "rho", 998, "kg/m³"), ("Water viscosity", "mu", 0.001, "Pa·s")])
    a, b = table(ws, r, ["Run", "Volume (mL)", "Time (s)", "Regime code", "Q (m³/s)", "V (m/s)", "Re", "f laminar = 64/Re"], 15, 4,
                 ['=IF(OR(B{r}="",C{r}=""),"",B{r}*1E-6/C{r})', '=IF(E{r}="","",E{r}/(PI()*D^2/4))', '=IF(F{r}="","",rho*F{r}*D/mu)', '=IF(G{r}="","",64/G{r})'],
                 [28, 13, 10, 12, 14, 10, 10, 16])
    scatter(ws, "J5", "Observed regime vs Reynolds number", "Re", "Regime (1 lam, 2 trans, 3 turb)",
            [(Reference(ws, min_col=7, min_row=a, max_row=b), Reference(ws, min_col=4, min_row=a, max_row=b), "Runs", True)])
    wb.save(path)


def lab4(path):
    wb = Workbook(); ws = wb.active; ws.title = "Pipe 1"
    title(ws, 4, "Pipe friction: one pipe per sheet", "Copy the sheet for each pipe. Enter collected volume (L), time (s) and head loss (mm H₂O).")
    r = consts(wb, ws, 5, [("Pipe inside diameter D", "D", None, "m"), ("Tapping length L", "Lp", None, "m"), ("Roughness ε", "eps", 0, "m"),
                           ("Water density", "rho", 998, "kg/m³"), ("Water viscosity", "mu", 0.001, "Pa·s"), ("g", "g", 9.81, "m/s²")])
    a, b = table(ws, r, ["Volume (L)", "Time (s)", "h_L (mm H₂O)", "Q (m³/s)", "V (m/s)", "Re", "h_L (m)", "f exp", "f laminar", "f Blasius", "f Haaland"], 12, 3,
                 ['=IF(OR(A{r}="",B{r}=""),"",A{r}/1000/B{r})', '=IF(D{r}="","",D{r}/(PI()*D^2/4))', '=IF(E{r}="","",rho*E{r}*D/mu)',
                  '=IF(C{r}="","",C{r}/1000)', '=IF(OR(G{r}="",E{r}=""),"",2*g*D*G{r}/(Lp*E{r}^2))', '=IF(F{r}="","",64/F{r})',
                  '=IF(F{r}="","",0.316*F{r}^-0.25)', '=IF(F{r}="","",(-1.8*LOG10(((eps/D)/3.7)^1.11+6.9/F{r}))^-2)'],
                 [32, 10, 13, 13, 10, 10, 10, 10, 10, 10, 10])
    ch = ScatterChart(); ch.title = "Friction factor vs Reynolds number"; ch.x_axis.title = "Re"; ch.y_axis.title = "f"
    ch.x_axis.scaling.logBase = 10; ch.y_axis.scaling.logBase = 10; ch.height, ch.width = 9, 16; ch.legend.position = "b"
    for col, name, mk in [(8, "Experimental", True), (10, "Blasius", False), (11, "Haaland", False), (9, "Laminar 64/Re", False)]:
        s = Series(Reference(ws, min_col=col, min_row=a, max_row=b), Reference(ws, min_col=6, min_row=a, max_row=b), title=name)
        if mk: s.marker.symbol = "circle"; s.graphicalProperties.line.noFill = True
        else: s.marker.symbol = "none"
        ch.series.append(s)
    ch.x_axis.delete = False; ch.y_axis.delete = False
    ws.add_chart(ch, "M5")
    w2 = wb.create_sheet("Fittings")
    title(w2, 4, "Minor losses", "One block per fitting. K = slope of h_m vs V²/2g.")
    consts(wb, w2, 5, [("Fitting pipe diameter", "Df", None, "m"), ("Friction factor for straight length", "ff", 0.03, "–"), ("Straight length between taps", "Ls", 0, "m")])
    a2, b2 = table(w2, 11, ["Fitting", "Volume (L)", "Time (s)", "Δh (mm H₂O)", "V (m/s)", "V²/2g (m)", "Friction in straight length (m)", "h_m (m)", "K = h_m/(V²/2g)"], 24, 4,
                   ['=IF(OR(B{r}="",C{r}=""),"",B{r}/1000/C{r}/(PI()*Df^2/4))', '=IF(E{r}="","",E{r}^2/(2*9.81))', '=IF(F{r}="","",ff*Ls/Df*F{r})',
                    '=IF(D{r}="","",D{r}/1000-G{r})', '=IF(OR(H{r}="",F{r}=""),"",H{r}/F{r})'], [18, 11, 10, 12, 10, 12, 18, 10, 14])
    wb.save(path)


def lab5(path):
    wb = Workbook(); ws = wb.active; ws.title = "Impact of jet"
    title(ws, 5, "Impact of a jet", "Enter target angle θ (90, 120 or 180), mass on pan (g), volume (L) and time (s).")
    r = consts(wb, ws, 5, [("Nozzle diameter", "dn", 0.008, "m"), ("Nozzle-to-target height s", "s", None, "m"), ("Water density", "rho", 998, "kg/m³"), ("g", "g", 9.81, "m/s²")])
    a, b = table(ws, r, ["θ (deg)", "Mass (g)", "Volume (L)", "Time (s)", "Q (m³/s)", "ṁ (kg/s)", "v₀ (m/s)", "v₁ (m/s)", "ṁv₁ (N)", "F meas. (N)", "F theory (N)", "Diff. (%)"], 18, 4,
                 ['=IF(OR(C{r}="",D{r}=""),"",C{r}/1000/D{r})', '=IF(E{r}="","",rho*E{r})', '=IF(E{r}="","",E{r}/(PI()*dn^2/4))',
                  '=IF(G{r}="","",SQRT(MAX(0,G{r}^2-2*g*s)))', '=IF(H{r}="","",F{r}*H{r})', '=IF(B{r}="","",B{r}/1000*g)',
                  '=IF(I{r}="","",I{r}*(1-COS(RADIANS(A{r}))))', '=IF(OR(J{r}="",K{r}=""),"",(J{r}-K{r})/K{r}*100)'],
                 [26, 10, 11, 10, 13, 11, 10, 10, 10, 11, 11, 10])
    ws.cell(b + 2, 1, "Slopes through origin (=LINEST(y,x,FALSE)) — select the rows for one target:").font = Font(bold=True, color=NAVY)
    for k, (t, th) in enumerate([("Flat plate", 90), ("120° cone", 120), ("Cup 180°", 180)]):
        rr = b + 3 + k
        ws.cell(rr, 1, t); ws.cell(rr, 2, "theory"); ws.cell(rr, 3, f"=1-COS(RADIANS({th}))")
        ws.cell(rr, 4, "exp."); c = ws.cell(rr, 5, None); c.fill = INP; c.font = BLUE
        ws.cell(rr, 6, "eff. %"); ws.cell(rr, 7, f'=IF(E{rr}="","",E{rr}/C{rr}*100)')
    scatter(ws, "N5", "Jet force vs momentum flux", "ṁ v₁ (N)", "Measured force F (N)",
            [(Reference(ws, min_col=9, min_row=a, max_row=b), Reference(ws, min_col=10, min_row=a, max_row=b), "Measured (all targets)", True)])
    wb.save(path)


if __name__ == "__main__":
    o = sys.argv[1]
    lab1(f"{o}/lab-01-data-template.xlsx"); lab2(f"{o}/lab-02-data-template.xlsx"); lab3(f"{o}/lab-03-data-template.xlsx")
    lab4(f"{o}/lab-04-data-template.xlsx"); lab5(f"{o}/lab-05-data-template.xlsx"); print("ok")
