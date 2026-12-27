"""Role-specific summaries assembled exclusively from verified portfolio facts."""
import json
import os
from typing import Literal
from pydantic import BaseModel

class SummaryRequest(BaseModel):
    role: Literal["Full Stack Developer", "Python Developer", "Backend Developer", "AI/ML Developer", "Fresher", "Internship Applicant"]
    length: Literal["short", "medium", "long"] = "medium"
    tone: Literal["professional", "confident", "first-person"] = "professional"

FACTS = {
    "education": "Completed a B.Tech in Computer Science and Engineering at ITS Engineering College with a CGPA of 7.5/10.",
    "internship": "Worked as a Technology Intern at Indev Consultancy Pvt. Ltd. from July to November 2026, contributing to healthcare application workflows.",
    "stack": "Documented internship technologies include Python, FastAPI, React, MySQL, PostgreSQL and REST APIs.",
    "backend": "Contributed to database queries, validation, reporting and laboratory workflows during the internship.",
    "web": "Built Campus Scale, a college admission portal using JavaScript, PHP and MySQL.",
    "ml": "Built a Career Path Prediction System using Random Forest, with SQL-backed profiles and prediction history.",
    "data": "Analyzed electric vehicle data in Python and created Tableau dashboards.",
    "frontend": "Built a responsive QR code generator using HTML, CSS and JavaScript.",
}
ORDERS = {
    "Full Stack Developer": ["internship", "stack", "web", "frontend", "education", "backend"],
    "Python Developer": ["stack", "internship", "data", "ml", "education", "backend"],
    "Backend Developer": ["internship", "backend", "stack", "web", "education", "ml"],
    "AI/ML Developer": ["ml", "data", "education", "stack", "internship", "web"],
    "Fresher": ["education", "internship", "stack", "web", "ml", "data"],
    "Internship Applicant": ["education", "internship", "stack", "ml", "web", "frontend"],
}

async def generate_summary(payload: SummaryRequest):
    count = {"short": 2, "medium": 4, "long": 6}[payload.length]
    choices = ORDERS[payload.role]
    selected, mode = choices[:count], "fallback"
    key = os.getenv("GROQ_API_KEY")
    if key:
        try:
            from openai import AsyncOpenAI
            async with AsyncOpenAI(api_key=key, base_url="https://api.groq.com/openai/v1", timeout=15, max_retries=0) as client:
                response = await client.chat.completions.create(
                    model=os.getenv("GROQ_MODEL", "openai/gpt-oss-120b"),
                    messages=[{"role": "system", "content": "Select exactly the requested number of distinct fact IDs for a targeted professional summary. Return only a JSON array of IDs from the supplied facts."},
                              {"role": "user", "content": json.dumps({"role": payload.role, "tone": payload.tone, "count": count, "facts": {i: FACTS[i] for i in choices}})}],
                    max_completion_tokens=500, reasoning_effort="low")
            ids = json.loads(response.choices[0].message.content)
            if isinstance(ids, list) and len(ids) == count and all(isinstance(i, str) and i in choices for i in ids) and len(set(ids)) == count:
                selected, mode = ids, "ai"
        except Exception:
            pass
    target = {"Fresher": "entry-level software development opportunities", "Internship Applicant": "software development internship opportunities"}.get(payload.role, f"a {payload.role} role")
    opening = {
        "professional": f"Kumar Shivam is a full stack developer seeking {target}.",
        "confident": f"Kumar Shivam brings hands-on portfolio and internship experience to {target}.",
        "first-person": f"I am Kumar Shivam, a full stack developer seeking {target}.",
    }[payload.tone]
    sentences = [FACTS[i] for i in selected]
    if payload.tone == "first-person":
        sentences = ["I " + s[0].lower() + s[1:] if i != "stack" else "My " + s[0].lower() + s[1:] for i, s in zip(selected, sentences)]
    return {"summary": " ".join([opening, *sentences]), "mode": mode, "factIds": selected}
