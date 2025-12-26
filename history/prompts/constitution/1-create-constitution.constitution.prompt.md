---
id: 1
title: Create Constitution
stage: constitution
date: 2025-12-24
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: Shehzad-Rahim
command: /sp.constitution
labels: [constitution, spec-kit-plus, ai-book, rag-chatbot]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - none
---

## Prompt

```text
/sp.constitution

Project: AI- and Spec-Driven Technical Book with Embedded RAG Chatbot

Core principles:
- Specification-first development (Spec-Kit Plus as the single source of truth)
- Technical accuracy and verifiability (all claims traceable to authoritative sources)
- Pedagogical clarity (clear explanations for developers and technical learners)
- Reproducibility (all steps, commands, and configurations documented)
- Production readiness (deployable book and chatbot, not prototypes)

Key standards:
- All factual and technical claims must be verifiable and, where applicable, cited
- Source preference: official documentation, standards, and reputable technical sources
- Writing style: concise, instructional, and example-driven
- Code quality: idiomatic, secure, and runnable without modification
- Specification compliance: all generated content must conform to Spec-Kit Plus outputs

Documentation & content standards:
- Site generator: Docusaurus
- File format: all content files must be in `.md` or `.mdx`
- Each chapter must:
  - Clearly state learning objectives
  - Include diagrams or structured explanations where helpful
  - Contain runnable code snippets with explanations
- Navigation must be auto-generated via Docusaurus sidebar configuration

Integrated RAG chatbot standards:
- Chatbot must be embedded directly within the published book
- Chatbot architecture:
  - OpenAI Agents / ChatKit SDKs
  - FastAPI backend
  - Neon Serverless Postgres for metadata and conversation state
  - Qdrant Cloud (Free Tier) for vector storage
- Retrieval requirements:
  - Must answer questions using the book's content only
  - Must support answering questions based solely on user-selected text
  - Must not hallucinate beyond indexed content
- Clear explanation of indexing, embedding, retrieval, and inference pipeline

Deployment standards:
- Book must be deployed to GitHub Pages
- All deployment steps must be automated and documented
- Repository must be reproducible via clean clone and install

Constraints:
- All architec
```

## Response snapshot

Updated the constitution template at `.specify/memory/constitution.md` with project-specific details for the AI- and Spec-Driven Technical Book with Embedded RAG Chatbot project. The constitution now includes six core principles:

1. Specification-First Development
2. Technical Accuracy and Verifiability
3. Pedagogical Clarity
4. Reproducibility
5. Production Readiness
6. Integrated RAG Architecture

The document also includes additional constraints and standards, development workflow requirements, and governance procedures. All placeholder tokens were replaced with specific project requirements.

## Outcome

- ✅ Impact: Created complete project constitution with 6 core principles and governance procedures
- 🧪 Tests: none
- 📁 Files: Updated .specify/memory/constitution.md with project-specific content
- 🔁 Next prompts: Plan development tasks based on the constitution
- 🧠 Reflection: Constitution provides clear guidance for the AI book and RAG chatbot project

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A