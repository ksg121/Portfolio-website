"""Small, deterministic retrieval layer over public portfolio facts."""

import json
import math
import re
from pathlib import Path

KNOWLEDGE_FILE = Path(__file__).resolve().parents[1] / "public" / "chat-knowledge.json"
STOPWORDS = {"a", "about", "all", "an", "and", "are", "can", "do", "does", "for", "he", "his", "i", "in", "is", "kumar", "me", "my", "of", "on", "or", "shivam", "the", "to", "what", "which", "who", "with", "you"}
ALIASES = {"fullstack": "full stack", "ml": "machine learning", "api": "backend", "cv": "resume", "job": "role", "hire": "role", "virus": "respiratory"}


def tokens(text: str) -> list[str]:
    for short, expanded in ALIASES.items():
        text = re.sub(rf"\b{re.escape(short)}\b", expanded, text.lower())
    return [word for word in re.findall(r"[a-z0-9]+", text.lower()) if len(word) > 1 and word not in STOPWORDS]


def load_entries() -> list[dict]:
    document = json.loads(KNOWLEDGE_FILE.read_text(encoding="utf-8"))
    return document["entries"]


def retrieve(query: str, limit: int = 3) -> list[dict]:
    entries = load_entries()
    query_terms = set(tokens(query))
    if not query_terms:
        return []
    documents = [set(tokens(entry["text"] + " " + " ".join(entry["topics"]))) for entry in entries]
    frequency = {term: sum(term in document for document in documents) for term in query_terms}
    ranked = []
    for entry, document in zip(entries, documents):
        overlap = query_terms & document
        score = sum(math.log(1 + len(entries) / (1 + frequency[term])) for term in overlap)
        # A named project or organization is a stronger signal than a generic skill.
        topic_tokens = set(tokens(" ".join(entry["topics"])))
        score += 0.7 * len(overlap & topic_tokens)
        if score:
            ranked.append((score, entry))
    ranked.sort(key=lambda item: item[0], reverse=True)
    return [entry for _, entry in ranked[:limit]]


def fallback_answer(matches: list[dict]) -> str:
    if not matches:
        return "I do not have verified information to answer that. Please contact Kumar directly for details."
    return "Based on the verified portfolio facts: " + " ".join(entry["text"] for entry in matches[:2])

