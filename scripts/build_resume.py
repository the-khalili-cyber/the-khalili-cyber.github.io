from pathlib import Path
from textwrap import wrap

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "muhammad-khalili-kamal-resume.pdf"
PUBLIC_COPY = ROOT / "public" / "muhammad-khalili-kamal-resume.pdf"

INK = HexColor("#10243A")
ORANGE = HexColor("#D84218")
MUTED = HexColor("#596473")
RULE = HexColor("#C9C3B6")
PAPER = HexColor("#FFFDF8")

PAGE_W, PAGE_H = A4
LEFT = 42
RIGHT = PAGE_W - 42


def line(c, y, color=RULE, width=0.6):
    c.setStrokeColor(color)
    c.setLineWidth(width)
    c.line(LEFT, y, RIGHT, y)


def label(c, text, x, y, color=ORANGE):
    c.setFillColor(color)
    c.setFont("Helvetica-Bold", 6.7)
    c.drawString(x, y, text.upper())


def wrapped(c, text, x, y, width_chars, font="Helvetica", size=8.2, leading=11, color=INK):
    c.setFillColor(color)
    c.setFont(font, size)
    for paragraph in text.split("\n"):
        for item in wrap(paragraph, width_chars, break_long_words=False, break_on_hyphens=False) or [""]:
            c.drawString(x, y, item)
            y -= leading
    return y


def bullet(c, text, x, y, width_chars=92):
    c.setFillColor(ORANGE)
    c.circle(x + 2, y + 2.2, 1.2, fill=1, stroke=0)
    return wrapped(c, text, x + 11, y, width_chars, size=7.7, leading=10.1)


def role(c, y, period, employer, title, location, bullets):
    line(c, y)
    y -= 13
    label(c, period, LEFT, y)
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 10.2)
    c.drawString(LEFT + 112, y - 1, employer)
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 7.4)
    c.drawRightString(RIGHT, y - 1, location)
    y -= 15
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 7.8)
    c.drawString(LEFT + 112, y, title)
    y -= 13
    for item in bullets:
        y = bullet(c, item, LEFT + 112, y, 86) - 2
    return y - 3


def page_number(c, number):
    line(c, 28, INK, 0.7)
    label(c, "MUHAMMAD KHALILI KAMAL", LEFT, 15, INK)
    label(c, f"RESUME / {number:02d}", RIGHT - 55, 15, INK)


def first_page(c):
    c.setFillColor(PAPER)
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    label(c, "SENIOR ENGINEERING PROFILE / 2026", LEFT, PAGE_H - 38)
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 24)
    c.drawString(LEFT, PAGE_H - 70, "MUHAMMAD KHALILI KAMAL")
    c.setFont("Helvetica", 13)
    c.drawString(LEFT, PAGE_H - 91, "Senior Full-Stack Engineer")
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 8)
    c.drawString(LEFT, PAGE_H - 111, "Cloud Platforms · Integrations · Automation")
    c.drawRightString(RIGHT, PAGE_H - 70, "Cyberjaya, Malaysia")
    c.drawRightString(RIGHT, PAGE_H - 85, "the.khalili.kamal@gmail.com")
    c.drawRightString(RIGHT, PAGE_H - 100, "linkedin.com/in/muhammad-khalili-kamal-81ab78177")

    y = PAGE_H - 132
    line(c, y, INK, 0.8)
    y -= 19
    label(c, "PROFILE", LEFT, y)
    y = wrapped(
        c,
        "Senior full-stack engineer with more than seven years of experience delivering production systems across payments, government services, enterprise operations, property technology, HR, and sensitive client-data workflows. Hands-on across backend, frontend, data, cloud delivery, testing, and practical automation, with a focus on systems that remain secure, understandable, and supportable in production.",
        LEFT + 112,
        y,
        91,
        size=8.2,
        leading=11,
    ) - 9

    line(c, y)
    y -= 18
    label(c, "CORE CAPABILITIES", LEFT, y)
    y = wrapped(c, "Python · FastAPI · PHP · Laravel · Node.js · React · TypeScript · Vue · PostgreSQL · SQL", LEFT + 112, y, 88, size=7.7, leading=10) - 2
    y = wrapped(c, "Azure · AWS · Google Cloud · Docker · Bicep · CI/CD · Pytest · PEST/PHPUnit · Playwright", LEFT + 112, y, 88, size=7.7, leading=10) - 2
    y = wrapped(c, "Secure APIs · RBAC · Audit trails · Payments · Integrations · MCP · Workflow automation", LEFT + 112, y, 88, size=7.7, leading=10) - 11

    label(c, "EXPERIENCE", LEFT, y)
    y -= 9
    y = role(c, y, "FEB 2026 — PRESENT", "CryoCord Sdn Bhd", "Full Stack Developer (AI & Automation)", "Cyberjaya", [
        "Builds internal operations workflows with Kanban, calendars, granular RBAC, audit history, notifications, and governed knowledge automation.",
        "Develops Python/FastAPI, PostgreSQL, Pytest, and React services for controlled client-account workflows across Azure-managed services.",
        "Supports cloud delivery, recovery planning, visitor and parking workflows, and payment integration through Razorpay Curlec.",
    ])
    y = role(c, y, "OCT 2025 — JAN 2026", "MAP2U Sdn Bhd", "Senior Application Developer Engineer", "Nilai", [
        "Contributed to IRDA Insight, DisasterNow, NPIS, and Kampung Digital government and geospatial platforms.",
    ])
    y = role(c, y, "FEB 2025 — AUG 2025", "IQI Global", "Full Stack Developer", "Kuala Lumpur", [
        "Improved WordPress and Corcel query efficiency by more than 50% and delivered dedicated and event-payment functionality.",
        "Connected image and voice extraction to structured inventory entry and property workflows using practical AI tooling.",
    ])
    y = role(c, y, "JUL 2023 — FEB 2025", "Hemmersbach", "Software Development Specialist", "Kuala Lumpur", [
        "Delivered enterprise backend work with caching, query optimization, automated testing, Swagger documentation, code review, security awareness, and CI/CD practices.",
    ])
    page_number(c, 1)
    c.showPage()


def second_page(c):
    c.setFillColor(PAPER)
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    label(c, "CAREER RECORD / CONTINUED", LEFT, PAGE_H - 38)
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 18)
    c.drawString(LEFT, PAGE_H - 65, "EXPERIENCE")
    y = PAGE_H - 83
    y = role(c, y, "MAR 2023 — JUL 2023", "DCAP Commercial / DCAP Holdings", "Senior Software Engineer", "Kuala Lumpur", [
        "Built Laravel and Vue support workflows, case assignment, and memory-efficient data processing through chunking and query-builder practices.",
    ])
    y = role(c, y, "MAY 2022 — NOV 2022", "UEM Sunrise Berhad", "Executive, PHP Developer", "Kuala Lumpur", [
        "Delivered internal health and sustainability systems with AWS S3, CodeDeploy, Bitbucket CI/CD, and Active Directory integration.",
    ])
    y = role(c, y, "JUN 2020 — MAY 2022", "MY E.G. Services Berhad", "Software Developer", "Malaysia", [
        "Contributed to payment gateway services offered to businesses in Malaysia, with development responsibilities across integrations and production support.",
        "Worked on banking and payment integrations including RHB, Maybank, Atome, and Ksher WeChat Pay.",
        "Contributed to MySafeTravel and SafeQ systems supporting Ministry of Health workflows.",
    ])
    y = role(c, y, "DEC 2019 — MAY 2020", "Unijaya Resources", "Web System and Mobile Apps Developer", "Kuala Lumpur", [
        "Built government and enterprise web/mobile applications, implemented Laravel Passport, supported Linux and Ionic delivery, gathered requirements, and trained users.",
    ])

    line(c, y, INK, 0.8)
    y -= 18
    label(c, "EARLIER EXPERIENCE", LEFT, y)
    y = wrapped(c, "Vision Technology Consulting · HIERO7 (M) Sdn Bhd · Finexus Group · Accenture · PETRONAS internship", LEFT + 112, y, 88, size=7.8, leading=10) - 15

    line(c, y)
    y -= 18
    label(c, "EDUCATION", LEFT, y)
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 9)
    c.drawString(LEFT + 112, y, "Universiti Teknologi MARA (UiTM)")
    y -= 13
    y = wrapped(c, "Bachelor Hons. of Information Technology of Business Computing, Computer and Mathematical Science · 2016 — 2019", LEFT + 112, y, 88, size=7.8, leading=10) - 14

    line(c, y)
    y -= 18
    label(c, "RECOGNITION", LEFT, y)
    y = bullet(c, "Dean List Award; PHP Workshop Facilitator; IEEE Final Year Project participation; Big Data Analytics and Prediction Modeling Final Year Project; AWSome Day Online Conference.", LEFT + 112, y, 86) - 2
    y = bullet(c, "Focused Recognition of Contribution on Data Visualization during PETRONAS internship.", LEFT + 112, y, 86)
    page_number(c, 2)
    c.showPage()


def build():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(OUTPUT), pagesize=A4, pageCompression=1)
    c.setTitle("Muhammad Khalili Kamal — Senior Full-Stack Engineer")
    c.setAuthor("Muhammad Khalili Kamal")
    c.setSubject("Senior Full-Stack Engineer | Cloud Platforms, Integrations & Automation")
    first_page(c)
    second_page(c)
    c.save()
    PUBLIC_COPY.write_bytes(OUTPUT.read_bytes())
    print(OUTPUT)


if __name__ == "__main__":
    build()
