import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches

os.makedirs("architecture", exist_ok=True)

# Common styling
plt.rcParams['font.sans-serif'] = 'DejaVu Sans'
plt.rcParams['font.family'] = 'sans-serif'

def create_card(ax, x, y, w, h, bg_color, border_color, title, subtitle="", items=None):
    rect = patches.FancyBboxPatch(
        (x, y), w, h,
        boxstyle="round,pad=0.04,rounding_size=0.08",
        facecolor=bg_color,
        edgecolor=border_color,
        linewidth=1.8
    )
    ax.add_patch(rect)
    
    # Title
    ax.text(x + 0.04, y + h - 0.12, title, fontsize=12, fontweight='bold', color='#FFFFFF', va='top')
    if subtitle:
        ax.text(x + 0.04, y + h - 0.24, subtitle, fontsize=9, fontweight='bold', color='#06B6D4', va='top')
        start_y = y + h - 0.38
    else:
        start_y = y + h - 0.24
        
    if items:
        for idx, item in enumerate(items):
            ax.text(x + 0.05, start_y - (idx * 0.14), f"• {item}", fontsize=8.5, color='#94A3B8', va='top')

# 1. System Architecture
def draw_system_architecture():
    fig, ax = plt.subplots(figsize=(14, 8), facecolor='#070B14')
    ax.set_facecolor('#070B14')
    ax.set_xlim(0, 14)
    ax.set_ylim(0, 8)
    ax.axis('off')
    
    # Header
    ax.text(0.6, 7.5, "DREAM COME TRUE (DCT) — ENTERPRISE AI SYSTEM ARCHITECTURE", fontsize=16, fontweight='bold', color='#FFFFFF')
    ax.text(0.6, 7.15, "Multi-Agent Commercial Orchestration, Private LLM Routing & In-Country Data Compliance", fontsize=10, color='#06B6D4')
    
    # Layer 1: Ingestion
    create_card(ax, 0.6, 1.0, 3.8, 5.8, '#0D1527', '#06B6D4', "Layer 1: Ingestion & Intelligence", "Public & Private Data Harvester", [
        "Headless Browser Web Crawler",
        "WhatsApp Business Webhook Listener",
        "Dubai Economy & Chamber Registry API",
        "Digital Ad & Pixel Tracker",
        "Meta & LinkedIn Footprint Ingestion",
        "Legacy CRM Schema Mapping",
        "Automated PDF & RFP Ingestion Engine",
        "Sub-second Webhook Dispatcher"
    ])
    
    # Layer 2: Multi-Agent Core
    create_card(ax, 5.0, 1.0, 4.4, 5.8, '#0D1527', '#14B8A6', "Layer 2: AI Multi-Agent Core", "Autonomous Reasoning & Synthesis", [
        "Prospect Research Agent",
        "AI Opportunity & Latency Scanner",
        "Bilingual Arabic/English NLP Router",
        "Solution Architect Engine (RAG)",
        "Dynamic Financial ROI Modeler",
        "Omnichannel Outreach Generator",
        "4-Page SOW & Proposal Builder",
        "Autonomous Follow-Up Sentinel",
        "Private VPC Embedding Cluster"
    ])
    
    # Layer 3: Integration & Presentation
    create_card(ax, 10.0, 1.0, 3.4, 5.8, '#0D1527', '#F59E0B', "Layer 3: Delivery & CRM", "Enterprise Touchpoints", [
        "DCT AI Revenue Command Center",
        "Salesforce / HubSpot / Zoho Sync",
        "Direct WhatsApp Gateway",
        "Automated PDF Proposal Factory",
        "Live Executive Dashboards",
        "Secure REST API Gateways",
        "UAE Data Sovereignty Sandbox",
        "Real-Time Pipeline Telemetry"
    ])
    
    # Connecting Arrows
    arrow_props = dict(facecolor='#14B8A6', edgecolor='#14B8A6', width=2.5, headwidth=10)
    ax.annotate('', xy=(4.9, 3.9), xytext=(4.5, 3.9), arrowprops=arrow_props)
    ax.annotate('', xy=(9.9, 3.9), xytext=(9.5, 3.9), arrowprops=arrow_props)
    
    plt.tight_layout()
    plt.savefig("architecture/system-architecture.png", dpi=200, bbox_inches='tight')
    plt.close()
    print("Saved architecture/system-architecture.png")

# 2. Client Acquisition Flow
def draw_client_acquisition_flow():
    fig, ax = plt.subplots(figsize=(14, 6), facecolor='#070B14')
    ax.set_facecolor('#070B14')
    ax.set_xlim(0, 14)
    ax.set_ylim(0, 6)
    ax.axis('off')
    
    ax.text(0.6, 5.4, "DCT 5-STEP CLIENT ACQUISITION FLOW: PROOF-FIRST COMMERCIAL PIPELINE", fontsize=15, fontweight='bold', color='#FFFFFF')
    ax.text(0.6, 5.05, "Compressing Sales Cycles from 90 Days to 14 Days via Pre-Emptive Proof", fontsize=9.5, color='#14B8A6')
    
    steps = [
        ("Step 1: Input URL", "Prospect Crawl", ["Input UAE company domain", "Crawl digital touchpoints", "Map CRM & CMS footprint"], '#06B6D4'),
        ("Step 2: AI Scanner", "Opportunity Scan", ["Analyze response latency", "Detect lead drop-off", "Score AI Opportunity Index"], '#14B8A6'),
        ("Step 3: Solution Spec", "Architecture", ["Auto-generate architecture", "Bilingual Arabic/English NLP", "Specify CRM integration"], '#F59E0B'),
        ("Step 4: ROI Engine", "Financial Value", ["Model hours saved (420h)", "Project AED 380k savings", "48-Day payback timeline"], '#14B8A6'),
        ("Step 5: GTM Sprint", "Outreach & SOW", ["Bespoke WhatsApp + Video", "1-Click Proposal assembly", "Move deal to CRM Kanban"], '#06B6D4')
    ]
    
    for i, (title, sub, items, col) in enumerate(steps):
        x = 0.6 + i * 2.65
        create_card(ax, x, 0.8, 2.45, 3.8, '#0D1527', col, title, sub, items)
        if i < 4:
            arrow_props = dict(facecolor=col, edgecolor=col, width=2, headwidth=8)
            ax.annotate('', xy=(x + 2.6, 2.7), xytext=(x + 2.48, 2.7), arrowprops=arrow_props)
            
    plt.tight_layout()
    plt.savefig("architecture/client-acquisition-flow.png", dpi=200, bbox_inches='tight')
    plt.close()
    print("Saved architecture/client-acquisition-flow.png")

# 3. Agent Workflow
def draw_agent_workflow():
    fig, ax = plt.subplots(figsize=(14, 7), facecolor='#070B14')
    ax.set_facecolor('#070B14')
    ax.set_xlim(0, 14)
    ax.set_ylim(0, 7)
    ax.axis('off')
    
    ax.text(0.6, 6.4, "AUTONOMOUS MULTI-AGENT COLLABORATION GRAPH", fontsize=15, fontweight='bold', color='#FFFFFF')
    ax.text(0.6, 6.05, "Inter-Agent Communication & Task Routing Architecture", fontsize=9.5, color='#F59E0B')
    
    agents = [
        ("Prospect Research Agent", 0.6, 3.2, 3.6, 2.4, '#06B6D4', ["Crawls public URLs & trade registers", "Ingests sitemaps and tech tags", "Outputs structured Company Dossier"]),
        ("Opportunity Scanner", 4.8, 3.2, 3.8, 2.4, '#14B8A6', ["Analyzes lead response friction", "Detects late-night drop-off gaps", "Calculates Opportunity Score (0-100)"]),
        ("AI Solution Architect", 9.2, 3.2, 4.2, 2.4, '#F59E0B', ["Designs multi-agent system topology", "Specifies private VPC model routing", "Validates UAE data law compliance"]),
        ("ROI Modeler Agent", 2.6, 0.5, 3.8, 2.2, '#14B8A6', ["Applies UAE industry benchmarks", "Calculates AED cost savings", "Computes payback & IRR metrics"]),
        ("Outreach & Proposal Builder", 7.6, 0.5, 4.4, 2.2, '#06B6D4', ["Generates WhatsApp, LinkedIn, Email copy", "Compiles executive 4-page statement of work", "Dispatches deal into enterprise CRM"])
    ]
    
    for title, x, y, w, h, col, items in agents:
        create_card(ax, x, y, w, h, '#0D1527', col, title, items=items)
        
    # Connectors
    arrow_props = dict(facecolor='#14B8A6', edgecolor='#14B8A6', width=2, headwidth=8)
    ax.annotate('', xy=(4.75, 4.4), xytext=(4.25, 4.4), arrowprops=arrow_props)
    ax.annotate('', xy=(9.15, 4.4), xytext=(8.65, 4.4), arrowprops=arrow_props)
    ax.annotate('', xy=(4.5, 2.75), xytext=(6.5, 3.15), arrowprops=arrow_props)
    ax.annotate('', xy=(9.8, 2.75), xytext=(11.0, 3.15), arrowprops=arrow_props)
    
    plt.tight_layout()
    plt.savefig("architecture/agent-workflow.png", dpi=200, bbox_inches='tight')
    plt.close()
    print("Saved architecture/agent-workflow.png")

# 4. CRM Pipeline Flow
def draw_crm_flow():
    fig, ax = plt.subplots(figsize=(14, 6), facecolor='#070B14')
    ax.set_facecolor('#070B14')
    ax.set_xlim(0, 14)
    ax.set_ylim(0, 6)
    ax.axis('off')
    
    ax.text(0.6, 5.4, "DCT COMMERCIAL PIPELINE KANBAN & REVENUE CONVERSION FUNNEL", fontsize=15, fontweight='bold', color='#FFFFFF')
    ax.text(0.6, 5.05, "Automated Progression from Initial AI Scan to Closed-Won Enterprise Retainer", fontsize=9.5, color='#06B6D4')
    
    stages = [
        ("1. Scanned", "100 Accounts", ["Automated URL scan", "Opportunity index >80", "Enriched C-suite contacts"], '#64748B'),
        ("2. Proof Built", "65 Accounts", ["Customized prototype ready", "ROI payback model ready", "Micro-demo link created"], '#06B6D4'),
        ("3. Outreach Sent", "42 Accounts", ["Multi-touch WhatsApp drop", "LinkedIn peer connection", "3-touch email cadence"], '#14B8A6'),
        ("4. Demo Done", "24 Accounts", ["Live interactive session", "CTO architecture sign-off", "Budget authority verified"], '#F59E0B'),
        ("5. Closed-Won", "14 Retainers", ["AED 95k Setup signed", "AED 7.5k/mo ARR active", "14-Day sprint initiated"], '#10B981')
    ]
    
    for i, (stitle, sbadge, sitems, scol) in enumerate(stages):
        x = 0.6 + i * 2.65
        create_card(ax, x, 0.8, 2.45, 3.8, '#0D1527', scol, stitle, sbadge, sitems)
        if i < 4:
            arrow_props = dict(facecolor=scol, edgecolor=scol, width=2, headwidth=8)
            ax.annotate('', xy=(x + 2.6, 2.7), xytext=(x + 2.48, 2.7), arrowprops=arrow_props)
            
    plt.tight_layout()
    plt.savefig("architecture/crm-flow.png", dpi=200, bbox_inches='tight')
    plt.close()
    print("Saved architecture/crm-flow.png")

if __name__ == "__main__":
    draw_system_architecture()
    draw_client_acquisition_flow()
    draw_agent_workflow()
    draw_crm_flow()
