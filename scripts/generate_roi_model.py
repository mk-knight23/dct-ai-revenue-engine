import os
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

os.makedirs("financial", exist_ok=True)
wb = openpyxl.Workbook()

# Setup sheets
ws_summary = wb.active
ws_summary.title = "Executive Summary"
ws_client_roi = wb.create_sheet(title="Prospect ROI Calculator")
ws_pipeline = wb.create_sheet(title="DCT Revenue Pipeline")
ws_ramp = wb.create_sheet(title="12-Month ARR Ramp")

# Styling definitions
font_title = Font(name="Arial", size=16, bold=True, color="FFFFFF")
font_section = Font(name="Arial", size=13, bold=True, color="FFFFFF")
font_header = Font(name="Arial", size=11, bold=True, color="FFFFFF")
font_bold = Font(name="Arial", size=10, bold=True)
font_regular = Font(name="Arial", size=10)
font_kpi_num = Font(name="Arial", size=20, bold=True, color="0D9488")

fill_navy = PatternFill(start_color="0A1128", end_color="0A1128", fill_type="solid")
fill_teal = PatternFill(start_color="0D9488", end_color="0D9488", fill_type="solid")
fill_dark_card = PatternFill(start_color="162035", end_color="162035", fill_type="solid")
fill_accent = PatternFill(start_color="1E293B", end_color="1E293B", fill_type="solid")
fill_light = PatternFill(start_color="F1F5F9", end_color="F1F5F9", fill_type="solid")

thin_border = Border(
    left=Side(style='thin', color='CBD5E1'),
    right=Side(style='thin', color='CBD5E1'),
    top=Side(style='thin', color='CBD5E1'),
    bottom=Side(style='thin', color='CBD5E1')
)

# ==========================================
# SHEET 1: Executive Summary
# ==========================================
ws_summary.views.sheetView[0].showGridLines = True
ws_summary.merge_cells("A1:G1")
ws_summary["A1"] = "DREAM COME TRUE (DCT) — AI REVENUE ENGINE FINANCIAL MODEL"
ws_summary["A1"].font = font_title
ws_summary["A1"].fill = fill_navy
ws_summary["A1"].alignment = Alignment(horizontal="center", vertical="center")
ws_summary.row_dimensions[1].height = 40

ws_summary["A3"] = "Executive Highlights & Commercial Projections"
ws_summary["A3"].font = Font(name="Arial", size=12, bold=True, color="0D9488")

kpis = [
    ("Target Year 1 Booked Revenue", "AED 2,850,000", "A5:B5", "A6:B6"),
    ("Target Monthly Recurring ARR", "AED 245,000", "C5:D5", "C6:D6"),
    ("Average Enterprise Deal Size", "AED 95,000", "E5:E5", "E6:E6"),
    ("Average Client ROI Payback", "48 Days", "F5:G5", "F6:G6"),
]

for title, val, cell_t, cell_v in kpis:
    if ":" in cell_t:
        ws_summary.merge_cells(cell_t)
        ws_summary.merge_cells(cell_v)
    top_cell_t = cell_t.split(":")[0]
    top_cell_v = cell_v.split(":")[0]
    ws_summary[top_cell_t] = title
    ws_summary[top_cell_t].font = Font(name="Arial", size=9, bold=True, color="64748B")
    ws_summary[top_cell_t].alignment = Alignment(horizontal="center")
    ws_summary[top_cell_v] = val
    ws_summary[top_cell_v].font = font_kpi_num
    ws_summary[top_cell_v].alignment = Alignment(horizontal="center")

ws_summary.row_dimensions[5].height = 20
ws_summary.row_dimensions[6].height = 32

# Comparison Table
ws_summary["A9"] = "Commercial Transformation Matrix: Traditional Agency vs DCT AI Revenue Engine"
ws_summary["A9"].font = Font(name="Arial", size=11, bold=True, color="0A1128")

headers_comp = ["Metric", "Traditional IT Agency Motion", "DCT AI Revenue Engine", "Performance Multiplier"]
for col_idx, h in enumerate(headers_comp, 1):
    cell = ws_summary.cell(row=11, column=col_idx, value=h)
    cell.font = font_header
    cell.fill = fill_teal
    cell.alignment = Alignment(horizontal="left", vertical="center")
ws_summary.row_dimensions[11].height = 25

comp_data = [
    ("Average One-Time Deal Value", "AED 35,000", "AED 75,000 - 120,000", "2.7x Increase"),
    ("Monthly Recurring Retainer / ARR", "AED 0 (one-off projects)", "AED 6,500 - 12,000 / mo", "Predictable Cashflow"),
    ("Outbound Prospecting Conversion", "1.2% (generic email)", "4.8% (pre-built prototype)", "4.0x Increase"),
    ("Average Sales Closing Cycle", "65 - 90 Days", "14 - 21 Days", "65% Cycle Reduction"),
    ("Pre-Sales Engineering Drag", "80 hrs / month unbillable", "< 10 hrs / month (automated)", "87% Engineering Savings"),
    ("Gross Delivery Profit Margin", "22%", "68%", "3.1x Margin Expansion")
]

for row_idx, r in enumerate(comp_data, 12):
    for col_idx, val in enumerate(r, 1):
        cell = ws_summary.cell(row=row_idx, column=col_idx, value=val)
        cell.font = font_bold if col_idx in [1, 4] else font_regular
        cell.border = thin_border
        if row_idx % 2 == 1:
            cell.fill = fill_light
    ws_summary.row_dimensions[row_idx].height = 22

# ==========================================
# SHEET 2: Prospect ROI Calculator
# ==========================================
ws_client_roi.views.sheetView[0].showGridLines = True
ws_client_roi.merge_cells("A1:G1")
ws_client_roi["A1"] = "UAE PROSPECT ROI & FINANCIAL REVENUE RECOVERY MODEL"
ws_client_roi["A1"].font = font_title
ws_client_roi["A1"].fill = fill_navy
ws_client_roi["A1"].alignment = Alignment(horizontal="center", vertical="center")
ws_client_roi.row_dimensions[1].height = 40

ws_client_roi["A3"] = "Client Operational Inputs (Customizable for Dubai Enterprise Accounts)"
ws_client_roi["A3"].font = Font(name="Arial", size=11, bold=True, color="0D9488")

inputs = [
    ("Monthly Inbound Digital Inquiries (WhatsApp/Web)", 650, "B5", "leads"),
    ("Current Average Response Time (minutes)", 45, "B6", "mins"),
    ("Current Lead-to-Qualified Rate (%)", 0.18, "B7", "pct"),
    ("Current Qualified-to-Closed Rate (%)", 0.04, "B8", "pct"),
    ("Average Deal / Commission Value (AED)", 45000, "B9", "aed"),
    ("Sales Reps Handling Inquiries", 6, "B10", "reps"),
    ("Average Sales Rep Monthly Salary (AED)", 14000, "B11", "aed"),
    ("Hours Spent per Rep Weekly on Manual Data Entry", 16, "B12", "hrs")
]

for idx, (label, val, pos, unit) in enumerate(inputs, 5):
    c_lbl = ws_client_roi.cell(row=idx, column=1, value=label)
    c_lbl.font = font_bold
    c_lbl.fill = fill_light
    c_lbl.border = thin_border
    
    c_val = ws_client_roi.cell(row=idx, column=2, value=val)
    c_val.font = font_bold
    c_val.border = thin_border
    if unit == "pct":
        c_val.number_format = "0.0%"
    elif unit == "aed":
        c_val.number_format = "AED #,##0"
    else:
        c_val.number_format = "#,##0"
    ws_client_roi.row_dimensions[idx].height = 20

# ROI Outputs
ws_client_roi["D3"] = "Projected Outputs with DCT AI Revenue Engine"
ws_client_roi["D3"].font = Font(name="Arial", size=11, bold=True, color="0D9488")

outputs = [
    ("New AI Response Time (seconds)", 12, "E5", "secs"),
    ("Projected Lead-to-Qualified Rate (%)", 0.38, "E6", "pct"),
    ("Incremental Monthly Closed Deals", "=ROUND((B5*E6*B8)-(B5*B7*B8), 1)", "E7", "num"),
    ("Incremental Monthly Transaction Value (AED)", "=E7*B9", "E8", "aed"),
    ("Hours Saved Monthly per Sales Rep", "=B12*4*0.75", "E9", "hrs"),
    ("Total Monthly Broker Hours Reclaimed", "=E9*B10", "E10", "hrs"),
    ("Monthly Operational Cost Saved (AED)", "=(B10*B11/160)*E10", "E11", "aed"),
    ("Annual Total Economic Value Created (AED)", "=(E8+E11)*12", "E12", "aed")
]

for idx, (label, formula_or_val, pos, unit) in enumerate(outputs, 5):
    c_lbl = ws_client_roi.cell(row=idx, column=4, value=label)
    c_lbl.font = font_bold
    c_lbl.fill = fill_light
    c_lbl.border = thin_border
    
    c_val = ws_client_roi.cell(row=idx, column=5, value=formula_or_val)
    c_val.font = font_bold
    c_val.border = thin_border
    if idx == 12:
        c_val.font = Font(name="Arial", size=11, bold=True, color="0D9488")
        c_lbl.fill = PatternFill(start_color="CCFBF1", end_color="CCFBF1", fill_type="solid")
    if unit == "pct":
        c_val.number_format = "0.0%"
    elif unit == "aed":
        c_val.number_format = "AED #,##0"
    elif unit == "num":
        c_val.number_format = "0.0"
    else:
        c_val.number_format = "#,##0"

# Payback Box
ws_client_roi.merge_cells("A15:E15")
ws_client_roi["A15"] = "INVESTMENT VS RETURN SUMMARY (FOR PROSPECT PROPOSAL)"
ws_client_roi["A15"].font = font_header
ws_client_roi["A15"].fill = fill_navy
ws_client_roi.row_dimensions[15].height = 25

ws_client_roi["A17"] = "DCT Setup Fee (One-Time)"
ws_client_roi["B17"] = 65000
ws_client_roi["B17"].number_format = "AED #,##0"
ws_client_roi["B17"].font = font_bold

ws_client_roi["A18"] = "DCT Monthly Retainer"
ws_client_roi["B18"] = 6500
ws_client_roi["B18"].number_format = "AED #,##0"
ws_client_roi["B18"].font = font_bold

ws_client_roi["D17"] = "First-Year Net ROI Multiple"
ws_client_roi["E17"] = "=(E12-(B17+(B18*12)))/(B17+(B18*12))"
ws_client_roi["E17"].number_format = "0.0x"
ws_client_roi["E17"].font = font_kpi_num

ws_client_roi["D18"] = "Estimated Payback Timeline"
ws_client_roi["E18"] = "=(B17/((E8+E11)))*30"
ws_client_roi["E18"].number_format = '0" Days"'
ws_client_roi["E18"].font = font_kpi_num

# ==========================================
# SHEET 3: DCT Revenue Pipeline
# ==========================================
ws_pipeline.views.sheetView[0].showGridLines = True
ws_pipeline.merge_cells("A1:H1")
ws_pipeline["A1"] = "DCT ENTERPRISE CLIENT ACQUISITION PIPELINE (UAE TARGETS)"
ws_pipeline["A1"].font = font_title
ws_pipeline["A1"].fill = fill_navy
ws_pipeline["A1"].alignment = Alignment(horizontal="center", vertical="center")
ws_pipeline.row_dimensions[1].height = 40

pipe_headers = ["Target Enterprise", "Industry Vertical", "Key Stakeholder", "Stage", "One-Time Setup", "Monthly Retainer", "Close Prob.", "Weighted Pipeline"]
for c_idx, h in enumerate(pipe_headers, 1):
    c = ws_pipeline.cell(row=3, column=c_idx, value=h)
    c.font = font_header
    c.fill = fill_teal
    c.alignment = Alignment(horizontal="center", vertical="center")
ws_pipeline.row_dimensions[3].height = 25

pipeline_data = [
    ("DAMAC Properties", "Real Estate", "CCO / Head of Sales", "Proposal Delivered", 85000, 8500, 0.70),
    ("Aster DM Healthcare", "Healthcare", "Director of IT / CX", "Demo Completed", 120000, 11500, 0.50),
    ("Bayut & dubizzle", "PropTech / Classifieds", "VP Product / Engineering", "Dossier Shared", 95000, 9500, 0.40),
    ("Danube Properties", "Real Estate", "Managing Director", "Negotiation", 75000, 7000, 0.80),
    ("Dulsco Manpower", "Staffing & Logistics", "Chief Operating Officer", "Proposal Delivered", 65000, 6000, 0.65),
    ("Sobha Realty", "Real Estate", "Chief Marketing Officer", "Outreach Sent", 90000, 8500, 0.25),
    ("Alshaya Group UAE", "Retail & Hospitality", "Head of Digital Ops", "Identified / Scanned", 140000, 12000, 0.20),
    ("Arabian Construction Co", "Construction", "Director of Procurement", "Demo Scheduled", 110000, 9500, 0.45)
]

for r_idx, row in enumerate(pipeline_data, 4):
    ws_pipeline.cell(row=r_idx, column=1, value=row[0]).font = font_bold
    ws_pipeline.cell(row=r_idx, column=2, value=row[1]).font = font_regular
    ws_pipeline.cell(row=r_idx, column=3, value=row[2]).font = font_regular
    ws_pipeline.cell(row=r_idx, column=4, value=row[3]).font = font_bold
    
    c_one = ws_pipeline.cell(row=r_idx, column=5, value=row[4])
    c_one.number_format = "AED #,##0"
    c_one.font = font_regular
    
    c_ret = ws_pipeline.cell(row=r_idx, column=6, value=row[5])
    c_ret.number_format = "AED #,##0"
    c_ret.font = font_regular
    
    c_prob = ws_pipeline.cell(row=r_idx, column=7, value=row[6])
    c_prob.number_format = "0%"
    c_prob.font = font_bold
    
    c_w = ws_pipeline.cell(row=r_idx, column=8, value=f"=(E{r_idx}+(F{r_idx}*12))*G{r_idx}")
    c_w.number_format = "AED #,##0"
    c_w.font = font_bold
    
    for c_i in range(1, 9):
        ws_pipeline.cell(row=r_idx, column=c_i).border = thin_border
    ws_pipeline.row_dimensions[r_idx].height = 20

# Totals Row
tot_r = len(pipeline_data) + 4
ws_pipeline.cell(row=tot_r, column=1, value="TOTAL PIPELINE").font = font_bold
ws_pipeline.cell(row=tot_r, column=5, value=f"=SUM(E4:E{tot_r-1})").number_format = "AED #,##0"
ws_pipeline.cell(row=tot_r, column=6, value=f"=SUM(F4:F{tot_r-1})").number_format = "AED #,##0"
ws_pipeline.cell(row=tot_r, column=8, value=f"=SUM(H4:H{tot_r-1})").number_format = "AED #,##0"
for c_i in [1, 5, 6, 8]:
    ws_pipeline.cell(row=tot_r, column=c_i).font = font_bold
    ws_pipeline.cell(row=tot_r, column=c_i).fill = fill_teal
    ws_pipeline.cell(row=tot_r, column=c_i).font = font_header
ws_pipeline.row_dimensions[tot_r].height = 24

# ==========================================
# SHEET 4: 12-Month ARR Ramp
# ==========================================
ws_ramp.views.sheetView[0].showGridLines = True
ws_ramp.merge_cells("A1:N1")
ws_ramp["A1"] = "DCT 12-MONTH REVENUE ACCELERATION & RECURRING ARR RAMP"
ws_ramp["A1"].font = font_title
ws_ramp["A1"].fill = fill_navy
ws_ramp["A1"].alignment = Alignment(horizontal="center", vertical="center")
ws_ramp.row_dimensions[1].height = 40

months = [f"Month {i}" for i in range(1, 13)]
ramp_headers = ["Metric"] + months
for c_idx, h in enumerate(ramp_headers, 1):
    c = ws_ramp.cell(row=3, column=c_idx, value=h)
    c.font = font_header
    c.fill = fill_teal
    c.alignment = Alignment(horizontal="center", vertical="center")
ws_ramp.row_dimensions[3].height = 25

ramp_metrics = [
    ("New Clients Closed", [1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7]),
    ("Cumulative Active Clients", ["=B4", "=B5+C4", "=C5+D4", "=D5+E4", "=E5+F4", "=F5+G4", "=G5+H4", "=H5+I4", "=I5+J4", "=J5+K4", "=K5+L4", "=L5+M4"]),
    ("One-Time Setup Revenue (AED)", ["=B4*75000", "=C4*75000", "=D4*75000", "=E4*80000", "=F4*80000", "=G4*85000", "=H4*85000", "=I4*90000", "=J4*90000", "=K4*95000", "=L4*95000", "=M4*100000"]),
    ("Monthly Recurring Retainers (AED)", ["=B5*6500", "=C5*6500", "=D5*7000", "=E5*7000", "=F5*7500", "=G5*7500", "=H5*8000", "=I5*8000", "=J5*8500", "=K5*8500", "=L5*9000", "=M5*9000"]),
    ("Total Monthly Revenue (AED)", ["=B6+B7", "=C6+C7", "=D6+D7", "=E6+E7", "=F6+F7", "=G6+G7", "=H6+H7", "=I6+I7", "=J6+J7", "=K6+K7", "=L6+L7", "=M6+M7"])
]

for r_i, (m_label, vals) in enumerate(ramp_metrics, 4):
    ws_ramp.cell(row=r_i, column=1, value=m_label).font = font_bold
    ws_ramp.cell(row=r_i, column=1).border = thin_border
    for c_i, v in enumerate(vals, 2):
        cell = ws_ramp.cell(row=r_i, column=c_i, value=v)
        cell.font = font_regular if r_i < 8 else font_bold
        cell.border = thin_border
        if r_i in [6, 7, 8]:
            cell.number_format = "AED #,##0"
        else:
            cell.number_format = "#,##0"
    ws_ramp.row_dimensions[r_i].height = 22

# Auto-adjust column widths
for sheet in [ws_summary, ws_client_roi, ws_pipeline, ws_ramp]:
    for col in sheet.columns:
        max_len = 0
        col_letter = get_column_letter(col[0].column)
        for cell in col:
            if cell.value:
                val_str = str(cell.value)
                if not val_str.startswith("="):
                    max_len = max(max_len, len(val_str))
        sheet.column_dimensions[col_letter].width = max(max_len + 3, 14)

wb.save("financial/ROI_Model.xlsx")
print("Saved financial/ROI_Model.xlsx successfully.")
