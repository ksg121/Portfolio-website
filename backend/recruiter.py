"""Recruiter tools using verified data and transparent matching."""
import json
import re
from pathlib import Path
from pydantic import BaseModel, Field, field_validator
from fastapi import HTTPException

DATA = json.loads((Path(__file__).resolve().parents[1] / "public" / "recruiter-data.json").read_text(encoding="utf-8"))
SKILLS = {skill.casefold(): skill for group in DATA["skills"] for skill in group["items"]}
ALIASES = {"react.js":"react", "node":"node.js", "postgres":"postgresql", "machine learning":"scikit-learn", "html":"html5", "css":"css3"}
OTHER = ["TypeScript", "Docker", "Kubernetes", "AWS", "Azure", "GCP", "Redis", "Django", "Spring Boot", "Go", "Rust", "C++", "GraphQL", "Next.js", "Angular", "Vue", "Linux", "Terraform", "CI/CD", "Kafka", "Kotlin", "Swift", "Tailwind CSS", "Jenkins", "Elasticsearch", "Ruby", "Scala", "Selenium", "PyTorch", ".NET", "C#", "NoSQL"]
VOCAB = {**SKILLS, **{item.casefold():item for item in OTHER}}
CATEGORIES = {"all","fullstack","frontend","backend","ai","data"}

class JobRequest(BaseModel):
    description: str = Field(min_length=20, max_length=12000)
    @field_validator("description")
    @classmethod
    def nonblank(cls, value):
        if len(value.strip()) < 20:
            raise ValueError("Enter at least 20 characters.")
        return value.strip()

class RecommendationRequest(BaseModel):
    query: str = Field(min_length=2, max_length=600)
    categories: list[str] = Field(default_factory=list, max_length=6)
    @field_validator("query")
    @classmethod
    def nonblank(cls, value):
        if not value.strip():
            raise ValueError("Enter your interests.")
        return value.strip()
    @field_validator("categories")
    @classmethod
    def valid_categories(cls, value):
        if any(item not in CATEGORIES for item in value):
            raise ValueError("Unknown project category.")
        return value

def extract_skills(text):
    text = text.casefold()
    # Match complete technology names, including punctuation in C++ and Node.js.
    found = set()
    for label in sorted(VOCAB, key=len, reverse=True):
        if re.search(r"(?<![\w+#])" + re.escape(label) + r"(?![\w+#])", text):
            found.add(label)
    for alias, canonical in ALIASES.items():
        if re.search(r"(?<![\w+#])" + re.escape(alias) + r"(?![\w+#])", text):
            found.add(canonical)
    return sorted(found)

def recommend(query, categories=()):
    required = set(extract_skills(query))
    inferred = set(categories) - {"all"}
    lower = query.casefold()
    if "machine learning" in lower or re.search(r"\b(ai|ml)\b", lower):
        inferred.add("ai")
    if "frontend" in lower or "front end" in lower:
        inferred.add("frontend")
    if "full stack" in lower:
        inferred.add("fullstack")
    if "backend" in lower or "back end" in lower:
        inferred.add("backend")
    if "data analysis" in lower or "analytics" in lower:
        inferred.add("data")
    results = []
    for project in DATA["projects"]:
        tech = {item.casefold() for item in project["technologyStack"]}
        matched = sorted(required & tech)
        categories_found = sorted(inferred & set(project["category"]))
        name_match = project["title"].casefold() in lower
        topic_words = set(re.findall(r"[a-z0-9]+", lower)) - {"show", "find", "projects", "project", "using", "with", "the", "and", "for", "about", "demonstrate", "work", "looking", "want", "like"}
        metadata = " ".join([project["title"], project["description"], *project["technologyStack"]]).casefold()
        topic_match = sorted(word for word in topic_words if len(word) > 2 and re.search(r"\b" + re.escape(word) + r"\b", metadata))
        if required and not required.issubset(tech):
            continue
        if inferred and not categories_found:
            continue
        if not matched and not categories_found and not name_match and not topic_match:
            continue
        reason = []
        if matched:
            reason.append("Verified technology match: " + ", ".join(VOCAB.get(item,item) for item in matched))
        if categories_found:
            reason.append("Relevant category: " + ", ".join(categories_found))
        if topic_match and not matched and not categories_found:
            reason.append("Project description matches: " + ", ".join(topic_match))
        if name_match:
            reason.append("Requested project title")
        results.append({**project, "reason": ". ".join(reason), "demonstratedSkills": project["technologyStack"], "score":len(matched)*3+len(categories_found)+int(name_match)+len(topic_match)})
    return sorted(results, key=lambda p:-p["score"])[:6]

def analyze_job(description):
    required = extract_skills(description)
    matched = [SKILLS[item] for item in required if item in SKILLS]
    missing = [VOCAB.get(item,item) for item in required if item not in SKILLS]
    relevant = []
    for project in DATA["projects"]:
        overlap = sorted(set(required) & {item.casefold() for item in project["technologyStack"]})
        if overlap:
            relevant.append({ "id":project["id"], "title":project["title"], "matches":overlap })
    experience = DATA["experience"][0]
    work_matches = sorted(set(required) & {item.casefold() for item in experience["technologyStack"]})
    title = next((line.split(":",1)[1].strip()[:120] for line in description.splitlines() if line.lower().startswith(("job title:", "role:"))), None)
    return {"jobTitle":title, "requiredTechnologies":[VOCAB.get(item,item) for item in required], "matchingSkills":[{"skill":item,"reason":"Listed in verified portfolio skill records."} for item in matched], "missingSkills":missing, "projects":relevant, "experience":[{"title":experience["title"],"company":experience["company"],"matches":work_matches,"summary":experience["summary"]}] if work_matches else [], "score":round(100*len(matched)/len(required)) if required else None, "method":"Percentage of recognized required technologies listed in the portfolio. Unrecognized requirements are excluded. This is not a hiring probability.", "summary":f"{len(matched)} of {len(required)} recognized technologies match Kumar’s portfolio. Review role responsibilities and any unverified requirements separately." if required else "No recognized technologies were found. Provide explicit technology requirements."}
