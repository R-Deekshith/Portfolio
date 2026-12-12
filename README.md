# Deekshith R — Portfolio

A responsive, static portfolio website showcasing three flagship projects:

- **AI Research Assistant** — academic research workflows, PDF analysis, evidence organisation, and report generation.
- **StatusPulse** — uptime monitoring, incident tracking, notifications, and status pages.
- **Security Testing Platform (STP)** — security assessment workflows, findings, and reporting.

Dummy/practice projects are intentionally excluded.

The site also includes the Honours Diploma in Full Stack Development credential, a complete skills section, verified social links, email contact, a floating back-to-top control, active-section navigation, and a downloadable one-page CV at `/assets/download/Deekshith-R-CV.pdf`. The public CV omits the personal phone number; it includes the institutional email address.

## Stack

- HTML
- CSS
- Vanilla JavaScript
- Vercel static hosting

There are no runtime packages, build tools, or environment variables required.

## Run locally

Open `index.html` directly in a browser, or start a small local server from the repository root:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy to Vercel

Import this repository into Vercel and use the repository root as the project root.

- Framework preset: **Other**
- Build command: leave empty
- Output directory: leave empty / project root
- Install command: leave empty

The included `vercel.json` applies clean URLs, basic security headers, and asset caching.

## Notes

- Project illustrations are original CSS/SVG artwork made for this portfolio; they are not screenshots of the actual products.
- STP's demo link opens its public sign-in page. Access to the workspace may require an account.
- AI Research Assistant and StatusPulse source/demo links are omitted until public destinations are confirmed.
- Add verified contact details and a resume download link only after confirming the intended public information.
