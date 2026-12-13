# Deekshith R — Portfolio

A responsive, static portfolio website showcasing three selected projects, the HDFD credential, technical skills, contact links, and a viewable/downloadable resume PDF.

## Featured projects

### AI Research Assistant

A team-developed, browser-based academic research assistant. Deekshith's documented contribution focuses on evidence verification, citation validation, and contradiction detection to improve research reliability.

- **GitHub:** [AI Research Assistant — web-version branch](https://github.com/krish29-RJ/AI-Research-Assistant/tree/web-version)
- **Live demo:** [AI Research Assistant](https://ai-research-assistant-two-umber.vercel.app/)

The Vercel deployment serves the browser interface; it does **not** independently host the complete research engine. Full research workflows require the locally running Python helper, Ollama, and SearXNG. The web-version repository README documents setup, privacy boundaries, and the team's division of responsibilities:

| Responsibility | Team member | Documented scope |
|---|---|---|
| Research & Tool Integration | Ripunjay Roshan | arXiv, Crossref, PDF extraction, and provider integration |
| Agent Logic & Backend | Shivansh Goel | Planning, local AI client, and autonomous research workflow |
| Analysis & Verification | Deekshith R | Evidence, citation, and contradiction verification |
| UI & Report Generation | Pranav Singh | Original UI, browser integration, and report export |

### PulseMonitor

A platform for monitoring websites and REST APIs, tracking outages and recovery, retaining check history, and publishing public status pages.

- **GitHub:** [PulseMonitor repository](https://github.com/R-Deekshith/PulseMonitor) — private repository; access is limited to authorized GitHub users.
- **Live demo:** [PulseMonitor API](https://pulsemonitor-api.onrender.com/)

### Security Testing Platform (STP)

An API-only security assessment workspace integrating external security providers, with centralized findings, assessment tracking, and report exports.

- **GitHub:** [STP repository](https://github.com/R-Deekshith/STP) — private repository; access is limited to authorized GitHub users.
- **Live demo:** [Security Testing Platform](https://stp-self.vercel.app/)

The STP demo opens the platform sign-in page; workspace access may require an account.

## Resume

The **View CV** and **Download CV** actions use the same PDF asset:

assets/Deekshith-R-Resume.pdf

The Resume section appears at the end of the portfolio, immediately before the footer. View CV opens the PDF in a new browser tab, and Download CV downloads that same PDF as Deekshith-R-Resume.pdf.

## Other links

- **GitHub profile:** https://github.com/R-Deekshith
- **LinkedIn:** https://in.linkedin.com/in/deekshith-r-730985376
- **Email:** 2102508735@svyasa-sas.edu.in
- **HDFD certificate:** https://drive.google.com/file/d/1ElQb49FsYcEFHzHq60K1GfZ_f2-ZNdeD/view?usp=sharing

Navigation items use in-page anchors for Projects, About, Certification, Skills, and Contact.

## Stack and local preview

- HTML
- CSS
- Vanilla JavaScript
- Vercel static hosting

There are no runtime packages, build tools, or environment variables required.

Open index.html directly in a browser, or start a local server from the repository root:

    python3 -m http.server 8080

Then visit http://localhost:8080.

## Deploy to Vercel

The existing Vercel project is connected to this GitHub repository and deploys from the main branch. The repository root is the project root.

- Framework preset: **Other** / static site
- Build command: none
- Output directory: repository root
- Install command: none

The included vercel.json applies clean URLs, security headers, and asset caching.

## Notes

- Project illustrations are original CSS/SVG artwork made for this portfolio; they are not screenshots of the actual products.
- The PulseMonitor and STP GitHub repositories are private. Their supplied demo URLs remain public destinations.
- The AI Research Assistant source link intentionally targets the web-version branch, not the desktop application's default main branch.
- Dummy/practice projects are intentionally excluded.
