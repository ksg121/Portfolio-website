# Portfolio repository audit and implementation plan

Audit date: 27 December 2026  
Repository: https://github.com/ksg121/Portfolio-website  
Live site: https://ksg121.github.io/Portfolio-website/

## Scope and current state

The repository actually found at the supplied GitHub URL is a **static HTML/CSS/JavaScript project**, not a React/Vite project. Its baseline root contains `index.html`, `g.css`, `g.js`, `README.md`, photographs, project screenshots, certificate images, and PDF resumes. There is no `package.json`, `src/`, React component, Vite configuration, lockfile, route configuration, or backend directory in that baseline. The earlier version was published from the repository root through GitHub Pages.

An initial redesign was prepared and submitted to GitHub under the user's earlier direct-edit request before this audit-first instruction arrived. Further redesign work was paused for this report. This audit distinguishes the original site from that pending redesign.

## 1. Existing architecture

| Layer | What the repository contained before redesign |
| --- | --- |
| UI | One page in `index.html`, with Home, About, Skills, Services, Projects, Education/Experience, Achievements, Contact and Footer sections |
| Styling | `g.css` (~39 KB, ~1,932 lines); Poppins from Google Fonts and Font Awesome from cdnjs |
| Interaction | `g.js` (~29 KB, ~927 lines), using direct DOM event handlers, animation, tabs, filters, service slider, certificate modal, mobile menu and scroll behavior |
| Content | Project and career information embedded directly in HTML; no data layer or content schema |
| Assets | Actual portrait `shivamgandhi.jpg`; admission and QR screenshots; nine certificate/recognition images; resume PDF. Image files total ~7.9 MB |
| Contact | Existing Formspree form action at `https://formspree.io/f/xovldqgy`; no owned backend |
| Delivery | GitHub Pages static hosting; no build step, API server, environment variables or CI tests |

## 2. Current problems and risks

- **Architecture mismatch:** The user's stated React/Vite architecture is not present in the supplied repository. A migration is required; existing components cannot be reused as React components because none exist.
- **Project accuracy:** The baseline combines NRVSIS and VBD & Zoonotic in one card. They are separate applications with separate supplied login URLs. The employer's source and application contents are private, so per-application contributions should not be invented.
- **Project links and details:** Only Campus Scale, QR Code Generator and Smart Library Borrowing have public links in the baseline. The career prediction and EV projects are resume descriptions without verified public demos. The baseline project detail modal function is defined but never initialized. It also assumes every card has an `<img>`, which is false for several illustrated cards.
- **Contact:** The baseline has an unused simulated success handler. The actual form has a Formspree action, but delivery depends on that external endpoint being active; there is no confirmed end-to-end submission test. A contact flow must never show a success message without a successful response.
- **Accessibility:** Several icon-only links and buttons have no clear accessible name; the hamburger control is a `div` without button semantics or expanded state; custom modal behavior needs focus management; animations lack a reduced-motion strategy in the baseline.
- **Performance:** The initial page loads a large stylesheet, extensive JavaScript, web fonts, Font Awesome and many high-resolution images. Particle/cursor/scroll listeners add work; certificate images are largely not lazy loaded. Profile image is small enough to reuse.
- **SEO:** The baseline has a description and title, but no canonical URL, Open Graph preview, favicon, sitemap or robots file. Heading hierarchy includes multiple page-level headings.
- **Maintainability:** Content and presentation are tightly coupled; one long script holds unrelated behavior. There are unused functions and conditional branches for missing elements, including a newsletter handler without a newsletter form.
- **Security and operations:** No secrets are present, but there is no backend, API validation, rate limit, CORS policy, observability or deployment configuration for a chatbot.

## 3. Reusable parts

- Verified copy and links for existing projects, education, skills and contact channels, after correcting the internship application split.
- Actual portrait, project screenshots, certificate images and the updated resume; these should be retained and optimized, not replaced with stock art.
- Formspree endpoint already attached to the contact form, subject to account verification.
- UX patterns worth keeping in improved form: mobile navigation, category filters, certificate viewing, resume download and a short project overview.
- GitHub Pages and the existing repository URL for the public frontend.

## 4. Required changes

1. Move the site to React + Vite + JavaScript after preserving verified content and assets. Use CSS3 for design tokens, layout and responsive rules. Add Lucide React for consistent icons. Use Framer Motion only for a few optional entrance/transitions and honor reduced-motion preferences.
2. Create data files for projects, skills, experience, education, recognition, services and contact links. Keep claims tied to the resume, existing site and supplied internship documents. Treat NRVSIS and VBD & Zoonotic as distinct records.
3. Build accessible reusable components for navigation, hero, section headings, skill cards, experience timeline, project cards/detail dialogs, recognition items, contact form and chatbot. Preserve working flows while replacing the direct DOM script.
4. Build a FastAPI `/api/chat` endpoint that retrieves relevant facts from a structured knowledge base, validates input/history, limits requests, calls a configured LLM with a backend-only key, and returns a clearly labelled factual fallback if the provider is unavailable.
5. Keep the contact form functional through the existing Formspree integration unless the owner provides a different email service. Verify a real submission before claiming email delivery is production ready.
6. Add semantic metadata, optimized image loading, favicon, sitemap, robots rules, responsive and keyboard checks, and a concise setup/deployment README.

## 5. Proposed folder structure

```text
Portfolio-website/
  index.html
  package.json
  vite.config.js
  public/
    images/                 # Existing portrait, screenshots, certificate files
    Kumar_Shivam_resume.pdf
    favicon.svg
    robots.txt
    sitemap.xml
  src/
    main.jsx
    App.jsx
    components/             # Nav, cards, dialogs, chatbot, contact form
    sections/               # Hero, About, Skills, Experience, Services, Projects, Education, Contact
    data/                   # Verified portfolio facts and link metadata
    styles/                 # Tokens, global rules, component styles
  backend/
    main.py                 # FastAPI app and /api/chat
    retrieval.py            # Local fact retrieval
    knowledge.json          # Structured verified facts
    requirements.txt
    .env.example
  README.md
```

PostgreSQL is unnecessary for the current single-owner portfolio and session-local chat history. Introduce it only if persistent conversations or a content admin panel become a real requirement.

## 6. Implementation phases

| Phase | Outcome | Exit check |
| --- | --- | --- |
| 1. Content and asset audit | Verified facts, links, asset inventory, baseline issues | No invented claims; two internship applications are distinct |
| 2. React/Vite migration | Existing content rendered through reusable components | Build succeeds; anchors, resume and project links work |
| 3. Premium interface | Dark design, responsive layouts, accessible menus/dialogs | Desktop/mobile and keyboard review; reduced motion respected |
| 4. Contact and AI | Real contact submission, structured RAG, FastAPI endpoint, React chat | Success/error paths and factual fallback tested |
| 5. Release | SEO, performance, documentation, deployment configuration | Production build, link check, live Pages check, API health check |

## 7. Dependencies

Frontend: `react`, `react-dom`, `vite`, `lucide-react`, and `framer-motion` (also published as Motion for React; pin compatible versions in a lockfile). No TypeScript. A lightweight test runner may be added only for behaviors that need regression protection.

Backend: `fastapi`, `uvicorn`, `pydantic`, `openai`. Retrieval can use standard-library scoring initially; no vector database is needed for this small verified knowledge base. Do not add Docker, Nginx or Redis.

## 8. Deployment recommendation

- Publish the Vite `dist/` output to GitHub Pages under the existing project path. Set Vite's base path to `/Portfolio-website/` and use relative asset URLs correctly.
- Deploy FastAPI separately to a Python/ASGI host with HTTPS. Set `OPENAI_API_KEY` and the chosen model through host-managed environment variables, and restrict CORS to the portfolio origin. Configure the frontend with the API's public HTTPS URL at build time. A static GitHub Pages site cannot itself run FastAPI or protect a server key.
- Keep Formspree for contact if its account and endpoint are active. Test delivery with the owner before relying on it.
- Set cost and abuse controls for the LLM provider and backend host. For a single service instance, an in-memory rate limiter is sufficient for an initial release; shared rate limiting would require another service if scaled.

## Evidence and limits

This report is based on the supplied GitHub repository, the local copies of its original `index.html`, `g.css`, and `g.js`, the visible repository asset list, the prior resume/internship document review, and the two supplied application URLs. It does not claim access to the employer applications behind their login pages. The GitHub upload and deployment status must be verified separately after processing completes.
# Portfolio audit — revised redesign

- Frontend: React/Vite JavaScript, Framer Motion and Lucide, structured profile, experience, skills, projects, education and certificates. Existing professional content and source links are reusable.
- Styling: three overlapping CSS files with inconsistent dark and light variables, duplicate visual selectors and inconsistent card layouts. Consolidate the portfolio visual design into a single stylesheet with dedicated interactive-tool styles.
- Navigation: existing anchor links and responsive menu work; expose Home, AI tools and recognition explicitly, keep layout compact on mobile. Use existing portrait and thumbnails; avoid invented project screenshots.
- AI: chatbot retrieves versioned verified facts and uses Groq. Job analyzer and recommendations apply evidence-based matching. Duplicated recommendation surface can be replaced by one dedicated tool. Retire summary and assessment from public navigation per revised three-tool specification, then add the separately requested mock interview and career coach.
- Database: Neon PostgreSQL is already configured in Render. Retain previous assessment records and their schema; use SQLAlchemy for new anonymous interview sessions, questions, responses and feedback with 24-hour access and cleanup.
- Voice: browser SpeechRecognition could remain requesting permission indefinitely. Replace with bounded MediaRecorder input, one explicit microphone request, permission timeout, secure server-side Groq transcription and text review before sending.
- Deployment: preserve GitHub, Vercel, Render, environment secrets and CORS. Build and run regression checks, then verify deployed API and browser workflow.
- SEO/accessibility: existing canonical, Open Graph, sitemap, semantic headings and mobile support. Keep metadata, add visible focus, lazy-load below-fold assets and honor reduced motion.
