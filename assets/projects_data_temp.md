# Projects Archive (Temporary Reference Backup)

Saved from `src/content.ts` so all full descriptions, tech stacks, status tags, and repository links remain preserved for later use.

---

## 01 — Quest Board
- **Subtitle:** A gamified freelancing marketplace inspired by classic fantasy RPGs
- **Status Tags:** `Archived`
- **Tech Stack:** `Python`, `FastAPI`, `SQLAlchemy`, `PostgreSQL`, `JWT (python-jose)`, `bcrypt via passlib`, `slowapi (rate limiting)`
- **GitHub:** https://github.com/Shivraj-G/Quest-Board
- **Screenshot:** `assets/projects/QuestBoard.png`

### Description
You know RPGs or Animes with an Adventurer's Guild, where quests are posted, adventurers accept bounties, complete their missions, and earn rewards. Build their reputation, complete quests, and climb the ranks.

Quest Board started as an experimental project while I was learning backend development. The idea was simple: what if boring freelancing platforms felt more like a classic fantasy RPG?

Instead of browsing gigs, you're hunting bounties. Instead of clients, you've got quest givers. And instead of just completing tasks, you're building your reputation as an adventurer.

Pretty cool, right? hehe...

---

## 02 — Kaizen — AI Agent
- **Subtitle:** A lightweight AI agent built for local Small Language Models (SLMs).
- **Status Tags:** `Completed`, `Stable`
- **Tech Stack:** `Python`, `Ollama`, `Qwen 3B`, `nomic-embed`, `numpy`, `DDGs`, `rich`, `python-docx`, `pdfminer.six`
- **GitHub:** https://github.com/Shivraj-G/Kaizen---AI-Agent
- **Screenshot:** `assets/projects/Kaizen AI Agent.png`

### Description
I built this guy because I wanted an AI agent that could run entirely on my laptop, without relying on expensive cloud APIs or massive language models.

It started when I experimented with Ollama and Hermes. The problem? Hermes required a model with a 32K+ context window, which my laptop simply couldn't handle. And paying for cloud models wasn't exactly an option either.

So, did I give up on it?

**Aw hell nah.**

I just built Kaizen from scratch using raw Python — no LangChain, no LangGraph, no agent frameworks. Just Python, a local model, and a whole lot of experimentation.

The result? My own lightweight AI agent that can use tools, interact with files, browse the web, and work with local documents through RAG.

hehe..I'm Goated Fr!

---

## 03 — Cold Case
- **Subtitle:** A detective game featuring AI-powered suspects and real-time interrogations.
- **Status Tags:** `Prototype`
- **Tech Stack:** `Python`, `Pydantic`, `Ollama`, `LLMs`, `Pytest`
- **GitHub:** https://github.com/Shivraj-G/Cold-Case
- **Screenshot:** `assets/projects/coldcase.png`

### Description
Aren't detective games getting a little boring? You walk into an interrogation room, pick a question from a predefined menu, and get a scripted response. Rinse and repeat. Fuhhh...!

But what if you could ask *anything*?

No predefined dialogue options. No rigid interrogation scripts. Just you, a suspect, and a conversation happening in real time.

Now, you might say, *"Can't I just ask ChatGPT to act as a suspect?"*

Aw Come on, burhh!

Here, you're not simply chatting with an AI. You're investigating an actual crime. Inspect crime scenes and gathered evidence, connect clues, and interrogate multiple suspects. Each suspect has their own personality, knowledge, secrets, and version of events. They only know their part of the story, and they're certainly not going to tell you everything. Some will lie, some will mislead you, and others will try their best to defend themselves.

It's up to you to question their stories, catch inconsistencies, connect the evidence, and use your brains to uncover the truth.

Now that's the real "Detactive" feeling.

---

## 04 — Open Source contributions
- **Subtitle:** Community PRs & repositories
- **GitHub:** https://github.com/Shivraj-G

### Overview
Placeholder overview for Open Source contributions: bug fixes, retrieval middleware, and lightweight evaluation helpers shared back with local-LLM and Python developer tooling ecosystems.

Replace this note anytime with specific pull requests, maintainer highlights, or links to public work.

### Repositories
1. **ollama/ollama-python** (`Merged`) — https://github.com/example/ollama-python
   Improved streaming tool-call edge cases and added typed examples.
2. **fastapi/fastapi-rag-starter** (`Active`) — https://github.com/example/fastapi-rag-starter
   Added hybrid BM25 + dense vector retrieval middleware.
3. **local-agents/eval-harness** (`Maintainer`) — https://github.com/example/eval-harness
   Lightweight benchmark suite for local tool-calling models.
