# Kumar Shivam — Developer Portfolio

React + Vite + JavaScript frontend with a Python FastAPI recruiter chatbot backend. The website presents verified professional information and keeps NRVSIS and VBD & Zoonotic as separate healthcare applications.

Live site: https://ksg121.github.io/Portfolio-website/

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
