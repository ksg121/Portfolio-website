# Kumar Shivam — Developer Portfolio

React + Vite + JavaScript frontend with a Python FastAPI recruiter chatbot backend. The website presents verified professional information and keeps NRVSIS and VBD & Zoonotic as separate healthcare applications.

Live site: https://kumarshivam-dev.vercel.app/

## Local setup

Requirements: Node.js 22 and Python 3.11 or newer.

1. Run `npm ci` and `npm run dev` in the repository root.
2. Open the local Vite URL shown in the terminal.
3. For the chat API, create a Python environment, install `backend/requirements.txt`, set `OPENAI_API_KEY` and optional `OPENAI_MODEL`, then run `uvicorn main:app --reload` from `backend/`.
4. Copy `.env.example` to `.env.local` and set `VITE_CHAT_API_URL=http://127.0.0.1:8000` for local testing. Add your local Vite origin to `ALLOWED_ORIGINS` in the backend environment. Never put a private key in a `VITE_` variable.

The chat reads facts from `public/chat-knowledge.json`, which the backend also loads. Edit that file to update public portfolio information. The browser keeps only the current session's messages in `sessionStorage`. The backend validates the request, applies a per-IP rate limit, retrieves matching facts, then calls the configured OpenAI model. If the model is unavailable or no key is configured, it returns a source based fallback. Without a deployed API URL, the frontend gives a local fact lookup fallback and labels the limitation.

The contact form uses the existing Formspree endpoint from the previous portfolio. Confirm that account and endpoint are active before relying on email notifications.

## Build and deployment

Run `npm run build`. Vite writes the site to `dist/` using the `/Portfolio-website/` base path. The included GitHub Actions workflow publishes that directory to GitHub Pages on pushes to `main`. Set the repository's Pages source to **GitHub Actions**. Host FastAPI on a separate HTTPS Python service, set `OPENAI_API_KEY`, `OPENAI_MODEL`, and `ALLOWED_ORIGINS` as service environment variables, and add its public base URL as the GitHub Actions repository variable `VITE_CHAT_API_URL`. Re-run the workflow after changing that variable.

No Docker, Nginx, Redis, PostgreSQL or TypeScript is required. Conversation persistence is limited to the current browser session; a database can be added only if long-term storage becomes necessary.

## Content integrity

Internship: Technology Intern at Indev Consultancy Pvt. Ltd., 16 July–18 November 2026. Work spanned two separate applications, [NRVSIS](https://rcdc-dev.indevconsultancy.in/NRVSIS/login.php) and [VBD & Zoonotic](https://vbd-zoonotic.indevconsultancy.in/login). Their public URLs are restricted login pages. Employer source code is private, and the portfolio does not attribute undocumented features to either application individually.
## Recruiter tools and hosting

- POST /api/chat: message (2–600 characters), optional history (up to 8 turns). Returns answer, mode and sources. Uses OpenAI Responses API with retrieved portfolio facts.
- POST /api/job-analyzer: description (20–12,000 characters). Returns recognized technologies, matching and unverified skills, related projects and experience, and an explainable skill-coverage percentage.
- POST /api/project-recommendations: query (2–600 characters) and optional categories. Recommendations require verified project metadata. Explicit technology requirements must all match.
- GET /health: API status and whether an AI key is configured.

The job analyzer and recommendation endpoints use deterministic matching. Their coverage is limited to the recognized technology vocabulary. The chat supports a configurable OpenAI-compatible Responses API base URL via LLM_BASE_URL. The frontend uses a verified local fallback if the server cannot be reached. PostgreSQL is used for anonymous skill assessments; the chatbot and recruiter tools use public, versioned knowledge records.

### Production
Render: import the repository Blueprint (render.yaml), select the free Python web service, and enter OPENAI_API_KEY in Render's secret field. ALLOWED_ORIGINS must include GitHub Pages and the exact Vercel production origin. Vercel: import this repository, set VITE_BASE_PATH=/ and VITE_CHAT_API_URL to the Render HTTPS origin, and deploy. The existing GitHub Pages workflow uses the same API URL via the VITE_CHAT_API_URL repository variable. Use the HTTPS URLs assigned by the providers; a custom domain requires an owned domain name and DNS access.

### Free-tier AI provider
Create a Groq API key using https://console.groq.com/keys and add GROQ_API_KEY as a backend-only Render environment variable. When present, the chatbot uses Groq with the openai/gpt-oss-120b model by default (configurable via GROQ_MODEL). Keep the Groq account on its free plan. Free usage is subject to rate limits; the verified portfolio fallback handles provider outages and quota exhaustion.

### Portfolio learning tools

- Voice chat uses browser Speech Recognition and Speech Synthesis. Start and stop explicitly; review the recognized text before pressing Send. Browser support and microphone permissions vary.
- `POST /api/v1/summary/generate` accepts role, length (short/medium/long), and tone (professional/confident/first-person). The LLM selects from reviewed facts; a deterministic selection is available if the service fails.
- `POST /api/v1/skills/assessment/generate` accepts technology, difficulty, count (1–3), and questionType (multiple-choice/short-answer).
- `POST /api/v1/skills/assessment/submit` accepts sessionId and an answers array of questionId/answer objects. The API reveals keys and explanations only after submission.
- Set server-side DATABASE_URL to an authorized PostgreSQL connection string. The assessment schema is initialized from backend/migrations/001_assessments.sql. Anonymous sessions expire after 24 hours; without DATABASE_URL local practice uses bounded, temporary memory. Production uses Neon Free PostgreSQL in AWS Oregon without a fixed 30-day expiry. Store the SSL-enabled Neon connection string as DATABASE_URL in Render. Neon compute sleeps after inactivity and wakes on connections; free-tier quotas apply. GET /health/database verifies the configured provider, connectivity and assessment schema. Assessment sessions in the previous database remain there and expire under the existing retention policy.

