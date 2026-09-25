import os
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfgen import canvas

os.makedirs("documents", exist_ok=True)

# Colors
C_NAVY = colors.HexColor("#070B14")
C_DARK_BLUE = colors.HexColor("#0D1527")
C_TEAL = colors.HexColor("#0D9488")
C_CYAN = colors.HexColor("#06B6D4")
C_GOLD = colors.HexColor("#D97706")
C_SLATE = colors.HexColor("#334155")
C_LIGHT_BG = colors.HexColor("#F8FAFC")
C_MUTED = colors.HexColor("#64748B")
C_WHITE = colors.HexColor("#FFFFFF")
C_BORDER = colors.HexColor("#E2E8F0")

styles = getSampleStyleSheet()

# Custom styles
style_title = ParagraphStyle(
    "DocTitle",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=22,
    leading=26,
    textColor=C_NAVY,
    spaceAfter=6
)

style_subtitle = ParagraphStyle(
    "DocSubtitle",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=11,
    leading=15,
    textColor=C_TEAL,
    spaceAfter=14
)

style_h1 = ParagraphStyle(
    "SectionH1",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=14,
    leading=18,
    textColor=C_NAVY,
    spaceBefore=12,
    spaceAfter=6
)

style_h2 = ParagraphStyle(
    "SectionH2",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=11,
    leading=15,
    textColor=C_TEAL,
    spaceBefore=8,
    spaceAfter=4
)

style_body = ParagraphStyle(
    "BodyDark",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=9,
    leading=13,
    textColor=C_SLATE,
    spaceAfter=6
)

style_body_bold = ParagraphStyle(
    "BodyDarkBold",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=9,
    leading=13,
    textColor=C_NAVY,
    spaceAfter=6
)

style_bullet = ParagraphStyle(
    "BulletText",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=8.5,
    leading=12,
    textColor=C_SLATE,
    leftIndent=12,
    spaceAfter=3
)

style_table_header = ParagraphStyle(
    "TableHeader",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=8.5,
    leading=11,
    textColor=C_WHITE,
    alignment=1
)

style_table_cell = ParagraphStyle(
    "TableCell",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=8,
    leading=11,
    textColor=C_SLATE
)

style_table_cell_bold = ParagraphStyle(
    "TableCellBold",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=8,
    leading=11,
    textColor=C_NAVY
)

# Numbered canvas for page numbers
class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        # Top banner line
        self.setStrokeColor(C_TEAL)
        self.setLineWidth(1.5)
        self.line(40, 755, 572, 755)
        
        # Header text
        self.setFont("Helvetica-Bold", 7.5)
        self.setFillColor(C_NAVY)
        self.drawString(40, 762, "DREAM COME TRUE (DCT)  |  AI REVENUE & TRANSFORMATION BLUEPRINT")
        self.setFont("Helvetica", 7.5)
        self.setFillColor(C_MUTED)
        self.drawRightString(572, 762, "DUBAI, UAE")

        # Footer
        self.setStrokeColor(C_BORDER)
        self.setLineWidth(0.8)
        self.line(40, 42, 572, 42)
        
        self.setFont("Helvetica", 7.5)
        self.setFillColor(C_MUTED)
        self.drawString(40, 30, "Confidential — Prepared for Adil & DCT Leadership | By Musharraf Kazi")
        self.drawRightString(572, 30, f"Page {self._pageNumber} of {page_count}")
        self.restoreState()


# ==========================================
# 1. BUILD ONE-PAGER PDF (1 PAGE EXACT)
# ==========================================
def build_executive_one_pager():
    doc = SimpleDocTemplate(
        "documents/Executive_One_Pager.pdf",
        pagesize=letter,
        leftMargin=36,
        rightMargin=36,
        topMargin=36,
        bottomMargin=36
    )
    story = []
    
    # Title Block
    story.append(Paragraph("DREAM COME TRUE (DCT) — EXECUTIVE ONE-PAGER", ParagraphStyle("H0", fontName="Helvetica-Bold", fontSize=9, leading=11, textColor=C_TEAL)))
    story.append(Paragraph("The DCT AI Revenue Engine", ParagraphStyle("H1", fontName="Helvetica-Bold", fontSize=18, leading=22, textColor=C_NAVY)))
    story.append(Paragraph("Turning UAE Enterprises into Researched, Qualified AI Opportunities in Minutes", ParagraphStyle("Sub", fontName="Helvetica", fontSize=9.5, leading=13, textColor=C_MUTED)))
    story.append(HRFlowable(width="100%", thickness=1, color=C_TEAL, spaceBefore=4, spaceAfter=8))
    
    # 2-column layout (Summary & Problem vs Engine Solution)
    col1 = [
        Paragraph("The Problem: Traditional IT Agency Drag", style_h2),
        Paragraph("• <b>Cold Outreach Ignored</b>: <1.2% reply rate from generic 'Do you need software?' pitches.<br/>"
                  "• <b>High CAC & Discovery Waste</b>: Senior engineers waste 15+ hrs/week in unqualified calls.<br/>"
                  "• <b>Long Closing Cycles</b>: 60 to 90 days with aggressive margin slashing against offshore vendors.<br/>"
                  "• <b>Low Predictability</b>: Lumpy project-by-project cashflow with zero recurring retainers.", style_body),
        Spacer(1, 4),
        Paragraph("The Solution: Pre-Emptive Proof", style_h2),
        Paragraph("The <b>DCT AI Revenue Engine</b> flips the commercial equation. Instead of asking what prospects need, DCT scans target UAE enterprises, reverse-engineers their digital bottlenecks, builds a working proof-of-concept, and calculates the exact AED ROI before initial contact.", style_body)
    ]
    
    col2 = [
        Paragraph("Key Performance Projections", style_h2),
        Paragraph("<b>Average Deal Size</b>: Scaled from AED 35k to <b>AED 95k + AED 7.5k/mo ARR</b><br/>"
                  "<b>Sales Closing Cycle</b>: Compressed from 65 days to <b>14–21 business days</b><br/>"
                  "<b>Outbound Conversion</b>: <b>4.8% reply rate</b> (300% increase via live working proof)<br/>"
                  "<b>Gross Margins</b>: Expanded from 22% to <b>68%</b> on productized AI offerings<br/>"
                  "<b>Year 1 ARR Target</b>: <b>AED 2.85M</b> booked revenue across GCC enterprise accounts", style_body),
        Spacer(1, 4),
        Paragraph("High-Priority UAE Verticals", style_h2),
        Paragraph("1. <b>Real Estate</b>: ConciergeAI (24/7 multilingual WhatsApp lead capture)<br/>"
                  "2. <b>Healthcare</b>: Patient intake triage & appointment automation<br/>"
                  "3. <b>Recruitment</b>: Automated CV parsing & WhatsApp candidate scoring<br/>"
                  "4. <b>Construction</b>: DocuSense RFP tender & BOQ extraction engine", style_body)
    ]
    
    table_top = Table([[col1, col2]], colWidths=[265, 265])
    table_top.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(table_top)
    story.append(Spacer(1, 6))
    
    # Process Diagram Table
    story.append(Paragraph("The 5-Step AI Client Acquisition Flow", style_h2))
    flow_data = [
        [
            Paragraph("<b>1. Prospect Scan</b><br/>Crawl web/WhatsApp touchpoints & CRM footprint.", style_table_cell),
            Paragraph("<b>2. AI Opportunity</b><br/>Detect lead leakage & response latency gaps.", style_table_cell),
            Paragraph("<b>3. Solution Spec</b><br/>Auto-architect model routing & private VPC setup.", style_table_cell),
            Paragraph("<b>4. ROI Modeler</b><br/>Quantify hours saved & AED payback timeline.", style_table_cell),
            Paragraph("<b>5. CRM & SOW</b><br/>Generate 4-page proposal & omnichannel outreach.", style_table_cell)
        ]
    ]
    flow_table = Table(flow_data, colWidths=[106]*5)
    flow_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), C_LIGHT_BG),
        ('BOX', (0,0), (-1,-1), 1, C_TEAL),
        ('INNERGRID', (0,0), (-1,-1), 0.5, C_BORDER),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 4),
        ('RIGHTPADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(flow_table)
    story.append(Spacer(1, 6))
    
    # Musharraf's Role & Operational Plan
    story.append(Paragraph("Commercial & Engineering Bridge: Role of Musharraf Kazi", style_h2))
    story.append(Paragraph(
        "Musharraf bridges <b>technical AI systems engineering</b> (multi-agent orchestration, private LLM VPCs, vector stores, CRM APIs) "
        "and <b>C-level client acquisition</b> (generating outbound dossiers, presenting live technical demos, structuring ARR retainers). "
        "Immediate 30-day focus: deploy the DCT Command Center internally, target top 100 Dubai enterprises, and close 2 pilot transformation engagements (AED 150k+).",
        style_body
    ))
    story.append(HRFlowable(width="100%", thickness=0.8, color=C_BORDER, spaceBefore=4, spaceAfter=6))
    
    contact_p = Paragraph(
        "<b>Musharraf Kazi</b> | AI Solutions Architect & Systems Lead | Dubai, UAE | Ready for immediate Day 1 deployment with Dream Come True",
        ParagraphStyle("Contact", fontName="Helvetica-Bold", fontSize=8, leading=10, textColor=C_TEAL, alignment=1)
    )
    story.append(contact_p)
    
    doc.build(story)
    print("Saved documents/Executive_One_Pager.pdf successfully (1 page).")

# ==========================================
# 2. BUILD 30/60/90 DAY PLAN PDF (3-4 PAGES)
# ==========================================
def build_30_60_90_plan():
    doc = SimpleDocTemplate(
        "documents/30_60_90_Day_Plan.pdf",
        pagesize=letter,
        leftMargin=40,
        rightMargin=40,
        topMargin=50,
        bottomMargin=50
    )
    story = []
    
    # Title
    story.append(Paragraph("OPERATIONAL ROADMAP & COMMERCIAL RAMP", style_subtitle))
    story.append(Paragraph("Dream Come True: 30 / 60 / 90-Day Execution Plan", style_title))
    story.append(Paragraph("A Systematic Operational Blueprint for Scaling AI-Native Client Acquisition and Enterprise Contracts in the UAE", style_body))
    story.append(HRFlowable(width="100%", thickness=1.5, color=C_TEAL, spaceBefore=6, spaceAfter=14))
    
    phases = [
        ("Phase 1: Days 1 – 30 | Foundation, Tooling & Initial Pilot Wins", [
            ("Week 1: Internal Deployment & Audit", [
                "Deploy the DCT AI Revenue Command Center on internal servers for sales reps and solutions engineers.",
                "Conduct deep capability audit of DCT's existing codebase, APIs, and fintech integrations.",
                "Configure CRM webhooks (HubSpot/Salesforce/Zoho) for automatic opportunity intake."
            ]),
            ("Week 2: Target Account Curation & Scoring", [
                "Compile high-conviction list of top 100 Dubai & Abu Dhabi enterprise targets across Real Estate and Healthcare.",
                "Execute automated Opportunity Scanner across all 100 targets to identify customer latency and CRM gaps.",
                "Rank targets by AI Opportunity Index (prioritizing scores >85)."
            ]),
            ("Week 3: Omnichannel Outbound Sprint", [
                "Launch personalized 3-touch outbound cadence (Email + LinkedIn + WhatsApp) to top 30 accounts.",
                "Deploy pre-built working video demos for key prospects (e.g. DAMAC, Aster DM, Danube).",
                "Execute first 6 executive discovery sessions using the interactive Command Center."
            ]),
            ("Week 4: Closing Pilot Engagements", [
                "Present customized ROI payback models and 4-page SOWs to qualified C-suites.",
                "Target Milestone: Close first 2 enterprise pilot engagements (Target: AED 150,000+ booked).",
                "Conduct operational retrospective to streamline delivery sprint."
            ])
        ]),
        ("Phase 2: Days 31 – 60 | Productization & Pipeline Acceleration", [
            ("Week 5-6: IP Codification & Delivery Fast-Tracking", [
                "Package reusable code modules for ConciergeAI and DocuSense to compress client delivery to 14 days.",
                "Establish automated regression testing and compliance verification pipelines for UAE Data Law.",
                "Expand outbound target database to 300 verified GCC enterprise decision-makers."
            ]),
            ("Week 7-8: Strategic Account Expansion", [
                "Launch vertical campaigns targeting UAE Staffing/Recruitment and Construction/Contracting sectors.",
                "Publish first pilot case studies with video walkthroughs and audited customer metrics.",
                "Target Milestone: 5 active enterprise deals in negotiation; pipeline value > AED 1.2M."
            ])
        ]),
        ("Phase 3: Days 61 – 90 | Autonomous Dominance & Recurring ARR", [
            ("Week 9-10: Autonomous Market Intelligence Ingestion", [
                "Automate daily scraping of new trade licenses and commercial tenders from Dubai Economy, ADGM, and DIFC.",
                "Deploy Autonomous Sentinel for real-time deal stage tracking and automated WhatsApp follow-ups.",
                "Initiate channel partnerships with regional CRM implementation consultancies."
            ]),
            ("Week 11-12: Retainer Transition & Enterprise Scaling", [
                "Transition 70%+ of closed pilot accounts onto 12-month recurring maintenance and SLA retainers.",
                "Establish quarterly board reporting on ARR velocity, CAC compression, and gross delivery margins.",
                "Target Milestone: Predictable recurring revenue run-rate exceeding AED 245,000 / month ARR."
            ])
        ])
    ]
    
    for phase_title, weeks in phases:
        story.append(Paragraph(phase_title, style_h1))
        story.append(Spacer(1, 4))
        for w_title, tasks in weeks:
            story.append(Paragraph(w_title, style_h2))
            for task in tasks:
                story.append(Paragraph(f"• {task}", style_bullet))
            story.append(Spacer(1, 4))
        story.append(Spacer(1, 8))
        story.append(HRFlowable(width="100%", thickness=0.5, color=C_BORDER, spaceBefore=4, spaceAfter=8))
        
    doc.build(story, canvasmaker=NumberedCanvas)
    print("Saved documents/30_60_90_Day_Plan.pdf successfully.")

# ==========================================
# 3. BUILD COMPLETE STRATEGY BLUEPRINT PDF (10-12 PAGES)
# ==========================================
def build_master_blueprint_pdf():
    doc = SimpleDocTemplate(
        "documents/DCT_AI_Transformation_Blueprint.pdf",
        pagesize=letter,
        leftMargin=40,
        rightMargin=40,
        topMargin=50,
        bottomMargin=50
    )
    story = []
    
    # Cover Page (Page 1)
    story.append(Spacer(1, 100))
    story.append(Paragraph("DREAM COME TRUE (DCT) — ENTERPRISE STRATEGY", style_subtitle))
    story.append(Paragraph("Dream Come True AI Revenue & Transformation Blueprint", style_title))
    story.append(Paragraph("How Dream Come True Can Use AI to Acquire More Clients, Automate Sales and Build Repeatable AI Products", style_h2))
    story.append(HRFlowable(width="100%", thickness=2, color=C_TEAL, spaceBefore=12, spaceAfter=20))
    story.append(Paragraph("A Master Blueprint for Transitioning Dream Come True from an IT Services Vendor into an AI-Native Revenue Transformation Powerhouse Across the UAE & GCC.", style_body))
    story.append(Spacer(1, 150))
    
    meta_data = [
        [Paragraph("<b>Prepared For:</b>", style_table_cell_bold), Paragraph("Adil & Executive Leadership, Dream Come True", style_table_cell)],
        [Paragraph("<b>Prepared By:</b>", style_table_cell_bold), Paragraph("Musharraf Kazi (AI Solutions Architect & Commercial Systems Lead)", style_table_cell)],
        [Paragraph("<b>Location:</b>", style_table_cell_bold), Paragraph("Dubai, United Arab Emirates (UAE)", style_table_cell)],
        [Paragraph("<b>Date:</b>", style_table_cell_bold), Paragraph("Q1 2026", style_table_cell)],
        [Paragraph("<b>Classification:</b>", style_table_cell_bold), Paragraph("Strictly Confidential — Strategic Commercial Asset", style_table_cell)]
    ]
    meta_table = Table(meta_data, colWidths=[120, 400])
    meta_table.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, C_TEAL),
        ('BACKGROUND', (0,0), (-1,-1), C_LIGHT_BG),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('INNERGRID', (0,0), (-1,-1), 0.5, C_BORDER),
    ]))
    story.append(meta_table)
    story.append(PageBreak())
    
    # Table of Contents & Executive Summary (Page 2)
    story.append(Paragraph("1. Executive Summary", style_h1))
    story.append(Paragraph(
        "Dream Come True (DCT) operates in one of the most dynamic digital markets in the world. With Dubai's aggressive "
        "AI initiatives, enterprise demand for commercial automation, intelligent chatbots, and document processing is at an all-time peak. "
        "However, traditional IT service firms are suffering from severe commoditization: low hourly billing, price-cutting from offshore vendors, "
        "and multi-month sales cycles that drain senior engineering bandwidth.<br/><br/>"
        "The objective of this Blueprint is to outline how Dream Come True can deploy the <b>DCT AI Revenue Engine</b>—an agent-driven, "
        "AI-native operating system that automates client prospecting, provides instant pre-emptive proof, architects high-value solutions, "
        "and closes 6-figure enterprise transformation contracts with high-margin recurring retainers.",
        style_body
    ))
    story.append(Spacer(1, 8))
    
    story.append(Paragraph("Strategic Value Metrics", style_h2))
    kpi_table_data = [
        [Paragraph("<b>Metric</b>", style_table_header), Paragraph("<b>Traditional Agency Motion</b>", style_table_header), Paragraph("<b>DCT AI Revenue Engine</b>", style_table_header)],
        [Paragraph("Average Deal Size", style_table_cell), Paragraph("AED 35,000 (one-off)", style_table_cell), Paragraph("AED 95,000 + AED 7,500/mo ARR", style_table_cell_bold)],
        [Paragraph("Sales Cycle Length", style_table_cell), Paragraph("60 – 90 Days", style_table_cell), Paragraph("14 – 21 Days (65% reduction)", style_table_cell_bold)],
        [Paragraph("Outbound Conversion", style_table_cell), Paragraph("1.2% (generic email)", style_table_cell), Paragraph("4.8% (300% increase)", style_table_cell_bold)],
        [Paragraph("Pre-Sales Engineering Drag", style_table_cell), Paragraph("80+ hrs/mo unbillable", style_table_cell), Paragraph("< 10 hrs/mo (automated)", style_table_cell_bold)],
        [Paragraph("Gross Profit Margin", style_table_cell), Paragraph("18% – 25%", style_table_cell), Paragraph("60% – 75% on productized IP", style_table_cell_bold)],
    ]
    t_kpi = Table(kpi_table_data, colWidths=[150, 180, 190])
    t_kpi.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), C_TEAL),
        ('BOX', (0,0), (-1,-1), 1, C_TEAL),
        ('INNERGRID', (0,0), (-1,-1), 0.5, C_BORDER),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(t_kpi)
    story.append(PageBreak())
    
    # Section 2: Competitive Positioning & Market Dynamics (Page 3)
    story.append(Paragraph("2. Market Dynamics & Competitor Breakdown", style_h1))
    story.append(Paragraph(
        "The UAE IT market is currently segmented into three distinct camps, none of which effectively satisfy mid-to-large GCC enterprise needs:<br/>"
        "1. <b>Global Consultancies (Accenture, PwC, Deloitte)</b>: Deliver excellent executive strategy but charge prohibitive fees ($300-$800/hr) with multi-month delivery delays.<br/>"
        "2. <b>Local Web/Marketing Shops</b>: Strong in social media and aesthetics but lack systems engineering depth, relying on shallow OpenAI API wrappers.<br/>"
        "3. <b>Offshore Body Shops</b>: Inexpensive hourly rates but zero local Dubai presence, severe communication friction, and no understanding of UAE commercial nuances.<br/><br/>"
        "<b>DCT's Unfair Advantage</b>: DCT combines deep technical software engineering with a physical UAE presence, delivering production-grade AI systems in 14 days at 1/5th the cost of Big 4 firms.",
        style_body
    ))
    story.append(Spacer(1, 8))
    story.append(PageBreak())
    
    # Section 3: Priority UAE Verticals (Page 4)
    story.append(Paragraph("3. High-Priority UAE Verticals", style_h1))
    v_data = [
        [Paragraph("<b>Vertical</b>", style_table_header), Paragraph("<b>Pain Point & Solution</b>", style_table_header), Paragraph("<b>Contract Value</b>", style_table_header)],
        [Paragraph("<b>Luxury Real Estate</b>", style_table_cell_bold), Paragraph("High lead drop-off on WhatsApp from international buyers. <b>Solution</b>: ConciergeAI 24/7 multilingual qualification.", style_table_cell), Paragraph("AED 80k - 250k", style_table_cell_bold)],
        [Paragraph("<b>Healthcare Networks</b>", style_table_cell_bold), Paragraph("Manual patient triage & slow appointment booking. <b>Solution</b>: Patient Intake AI + EHR scheduling sync.", style_table_cell), Paragraph("AED 120k - 350k", style_table_cell_bold)],
        [Paragraph("<b>Staffing & Recruitment</b>", style_table_cell_bold), Paragraph("Overwhelming CV volumes and manual vetting. <b>Solution</b>: TalentMatch AI screening and WhatsApp voice agent.", style_table_cell), Paragraph("AED 60k - 180k", style_table_cell_bold)],
        [Paragraph("<b>Construction & Contracting</b>", style_table_cell_bold), Paragraph("Complex 200+ page tender RFPs and BOQ errors. <b>Solution</b>: DocuSense cognitive tender extraction.", style_table_cell), Paragraph("AED 150k - 500k", style_table_cell_bold)],
    ]
    t_v = Table(v_data, colWidths=[120, 270, 130])
    t_v.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), C_TEAL),
        ('BOX', (0,0), (-1,-1), 1, C_TEAL),
        ('INNERGRID', (0,0), (-1,-1), 0.5, C_BORDER),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(t_v)
    story.append(PageBreak())
    
    # Section 4: Technical Architecture & Security (Page 5)
    story.append(Paragraph("4. Technical Architecture & Security Governance", style_h1))
    story.append(Paragraph(
        "To win enterprise contracts with UAE developers, banks, and government entities, the technology stack must guarantee complete "
        "adherence to <b>UAE Federal Decree-Law No. 45/2021 on Personal Data Protection</b>.<br/><br/>"
        "<b>Core Architecture Principles:</b><br/>"
        "• <b>Private In-Country VPC</b>: Deployed on AWS Middle East (UAE / me-central-1) or Azure UAE North.<br/>"
        "• <b>Zero Data Retention</b>: Direct enterprise API endpoints ensuring zero customer data is ingested into public foundation model training sets.<br/>"
        "• <b>PII Redaction Pipeline</b>: Automated regex and NLP sanitization of Emirates IDs, passport details, and financial credentials before model processing.<br/>"
        "• <b>Multi-Model Latency Routing</b>: Fast reasoning models for real-time WhatsApp streaming (<600ms), deep reasoning models for complex document extraction.<br/>"
        "• <b>Deterministic RAG Grounding</b>: Vector search constrained strictly to approved company documentation, preventing model hallucinations.",
        style_body
    ))
    story.append(PageBreak())
    
    # Section 5: The DCT AI Revenue Command Center (Page 6)
    story.append(Paragraph("5. The DCT AI Revenue Command Center", style_h1))
    story.append(Paragraph(
        "The Command Center serves as the operational nerve center for DCT sales reps, engineers, and executives. "
        "It integrates ten mission-critical modules:<br/>"
        "1. <b>Executive Dashboard</b>: Real-time ARR, win rates, and vertical distribution.<br/>"
        "2. <b>Opportunity Scanner</b>: Reverse-engineers tech stacks and customer journey friction.<br/>"
        "3. <b>Solution Architect</b>: Auto-generates multi-agent topologies and API schemas.<br/>"
        "4. <b>ROI Modeler</b>: Dynamically calculates AED savings and payback timelines.<br/>"
        "5. <b>Outreach Studio</b>: Generates hyper-personalized WhatsApp, LinkedIn, and cold email sequences.<br/>"
        "6. <b>Proposal Builder</b>: Instant 1-click generation of 4-page executive statements of work.<br/>"
        "7. <b>CRM Pipeline</b>: Kanban deal progression with automated probability weighting.<br/>"
        "8. <b>Meeting Preparation Lab</b>: Strategic discovery agendas and C-level objection matrices.<br/>"
        "9. <b>Autonomous Follow-Up Sentinel</b>: Proactive multi-channel follow-up cadence.<br/>"
        "10. <b>Interview & Presentation Mode</b>: Interactive executive presentation environment.",
        style_body
    ))
    story.append(PageBreak())
    
    # Section 6: Financial ROI Model (Page 7)
    story.append(Paragraph("6. Financial Projections & Deal Economics", style_h1))
    story.append(Paragraph(
        "By structuring client engagements into two clear revenue streams (Upfront Implementation + Monthly Recurring SLA), "
        "Dream Come True creates high-velocity cashflow and compounding equity value.<br/><br/>"
        "<b>12-Month ARR Ramp Projections:</b><br/>"
        "• Month 3: AED 75,000 / month ARR (4 active retainers)<br/>"
        "• Month 6: AED 145,000 / month ARR (12 active retainers)<br/>"
        "• Month 9: AED 195,000 / month ARR (20 active retainers)<br/>"
        "• Month 12: AED 245,000 / month ARR (28 active retainers, AED 2.94M run-rate)<br/><br/>"
        "<b>Client Deal Economics:</b><br/>"
        "• Professional Tier: AED 65,000 upfront + AED 6,500 / month SLA<br/>"
        "• Enterprise Tier: AED 125,000 upfront + AED 11,500 / month SLA",
        style_body
    ))
    story.append(PageBreak())
    
    # Section 7: 30/60/90 Day Plan Summary (Page 8)
    story.append(Paragraph("7. Operational Execution Summary", style_h1))
    story.append(Paragraph(
        "<b>Days 1 – 30 (Foundation & Pilot Wins)</b>: Deploy Command Center, scan top 100 Dubai targets, close 2 pilots (AED 150k+).<br/>"
        "<b>Days 31 – 60 (Productization & Scaling)</b>: Codify reusable AI modules, scale outbound to 300 targets, build AED 1.2M pipeline.<br/>"
        "<b>Days 61 – 90 (Autonomous Dominance)</b>: Daily trade registry ingestion, transition 70%+ accounts to ARR retainers, achieve AED 245k/mo run-rate.",
        style_body
    ))
    story.append(Spacer(1, 12))
    story.append(Paragraph("8. The Builder-Seller Role: Musharraf Kazi", style_h1))
    story.append(Paragraph(
        "A conventional sales rep cannot explain vector database latency to a CTO. A conventional developer cannot explain EBITDA recovery to a CEO. "
        "The bridge role pioneered by <b>Musharraf Kazi</b> unites both disciplines: writing production-grade code, architecting private multi-agent systems, "
        "leading C-suite technical demos, and closing 6-figure enterprise agreements.<br/><br/>"
        "This unique combination empowers Dream Come True to operate with maximum speed, lean overhead, and uncompromising technical excellence.",
        style_body
    ))
    story.append(Spacer(1, 20))
    story.append(HRFlowable(width="100%", thickness=1, color=C_TEAL, spaceBefore=10, spaceAfter=14))
    story.append(Paragraph("Dream Come True Technology Group | Dubai, UAE | 2026", ParagraphStyle("Ftr", fontName="Helvetica-Bold", fontSize=8, leading=10, textColor=C_MUTED, alignment=1)))
    
    doc.build(story, canvasmaker=NumberedCanvas)
    print("Saved documents/DCT_AI_Transformation_Blueprint.pdf successfully.")

if __name__ == "__main__":
    build_executive_one_pager()
    build_30_60_90_plan()
    build_master_blueprint_pdf()
