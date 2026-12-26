# Portfolio chat API

FastAPI service for the React portfolio chatbot. The public facts are maintained in `../public/chat-knowledge.json`. Retrieval uses local text scoring, then sends only matching facts to the LLM. When no fact matches or the LLM is unavailable, the service returns a clearly labelled, source based fallback.

## Run

Create a Python virtual environment, install `requirements.txt`, set the environment variables from `.env.example` in your hosting service, and run:

`uvicorn main:app --host 0.0.0.0 --port 8000`

Run that command from `backend/`. Keep `OPENAI_API_KEY` in the hosting service's secrets; never add a real key to Git. Configure the site's `chat-config.js` with the public HTTPS origin of this service after deployment. Set `ALLOWED_ORIGINS` to the exact front end origin. `/health` reports service status; `/api/chat` accepts a JSON `message` and up to eight prior user/assistant messages.

This service has an in-memory per-IP rate limit. For multi-instance hosting, move the limiter to shared storage such as Redis. Do not log chat content or API credentials. Review model cost limits in your OpenAI account.

