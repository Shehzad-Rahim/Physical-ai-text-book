# AI- and Spec-Driven Technical Book with Embedded RAG Chatbot Constitution

## Core Principles

### I. Specification-First Development
Specification-first development with Spec-Kit Plus as the single source of truth. All development must begin with clear, detailed specifications that serve as the authoritative reference throughout the project lifecycle.

### II. Technical Accuracy and Verifiability
Technical accuracy and verifiability of all claims, with traceability to authoritative sources. All factual and technical claims must be verifiable through official documentation, standards, or reputable technical sources, with clear citations where applicable.

### III. Pedagogical Clarity
Pedagogical clarity in explanations for developers and technical learners. Content must be concise, instructional, and example-driven to ensure maximum comprehension for the target audience.

### IV. Reproducibility
Reproducibility of all steps, commands, and configurations. Every process, setup instruction, and code example must be documented completely so that users can reproduce results without modification or additional information.

### V. Production Readiness
Production readiness for deployable book and chatbot solutions, not prototypes. All deliverables must be production-quality, with proper error handling, security considerations, and operational readiness built in from the start.

### VI. Integrated RAG Architecture
Integrated RAG chatbot architecture with clear separation of concerns. The chatbot must be embedded directly within the published book, with well-defined components: OpenAI Agents/ChatKit SDKs, FastAPI backend, Neon Serverless Postgres for metadata and conversation state, and Qdrant Cloud for vector storage.

## Additional Constraints and Standards

Technology stack requirements:
- Site generator: Docusaurus for documentation
- File format: all content files must be in `.md` or `.mdx`
- Each chapter must clearly state learning objectives, include diagrams or structured explanations where helpful, contain runnable code snippets with explanations
- Navigation must be auto-generated via Docusaurus sidebar configuration
- Chatbot must answer questions using the book's content only, support answering questions based on user-selected text, and not hallucinate beyond indexed content
- Clear explanation of indexing, embedding, retrieval, and inference pipeline must be provided

Deployment requirements:
- Book must be deployed to GitHub Pages
- All deployment steps must be automated and documented
- Repository must be reproducible via clean clone and install

## Development Workflow and Quality Standards

Code quality requirements:
- All factual and technical claims must be verifiable and, where applicable, cited
- Source preference: official documentation, standards, and reputable technical sources
- Writing style: concise, instructional, and example-driven
- Code quality: idiomatic, secure, and runnable without modification
- Specification compliance: all generated content must conform to Spec-Kit Plus outputs

Quality gates:
- All content must undergo technical review for accuracy
- Code examples must be tested and verified as runnable
- All claims must be supported by authoritative sources
- Documentation must meet pedagogical standards for the target audience

## Governance

This constitution serves as the authoritative guide for all project decisions. All development, documentation, and deployment activities must align with these principles. Deviations require explicit approval and documentation of rationale.

Amendments to this constitution require:
- Clear justification for the change
- Review by project stakeholders
- Updated documentation of all affected processes
- Communication of changes to all team members

All pull requests and code reviews must verify compliance with these principles. Any complexity introduced must be justified by clear benefits that align with the core principles.

**Version**: 1.0.0 | **Ratified**: 2025-12-24 | **Last Amended**: 2025-12-24
