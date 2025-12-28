---
id: 1
title: UI Polish GitHub Push Spec
stage: spec
date: 2025-12-27
surface: agent
model: claude-sonnet-4-5-20250929
feature: ui-polish-github-push
branch: 1-ui-polish-github-push
user: Fine Gallery
command: sp.specify
labels: ["spec", "ui", "github", "polish"]
links:
  spec: specs/1-ui-polish-github-push/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/1-ui-polish-github-push/spec.md
 - specs/1-ui-polish-github-push/checklists/requirements.md
tests:
 - spec validation
 - requirement checklist creation

---

## Prompt

Finalize UI polish and push current project state to GitHub.

Repository:
- Push to: https://github.com/Shehzad-Rahim/Physical-ai-text-book

Tasks:

1. GitHub push (mandatory)
- Stage all valid changes
- Ensure `frontend-book/node_modules` is ignored
- Commit with message:
  "UI polish and sidebar light-mode fixes"
- Push to default branch

2. Navbar fixes (light mode only)
- Keep GitHub link but replace text with GitHub icon (do NOT remove link)
- Navbar background: medium green
- Navbar text/icons: white
- Theme toggle icon: white color with transparent background in light mode
- Language switcher:
  - Button background: dark/medium green
  - Text: white
  - Dropdown background: dark/medium green
  - Dropdown text: white

3. Sidebar fixes (light mode only)
- Module & chapter text: white
- Chevron / arrow icons: white
- Do NOT affect dark mode styling
- Hover and Active effect

4. Homepage CTA button
- "Start Reading" button:
  - Background: same green as navbar
  - Text: white
  - On click: navigate to

## Response snapshot

Created a comprehensive specification for the UI polish and GitHub push feature. The specification includes:

- Three user stories with priorities: Clean Git Repository (P1), Improved UI Visual Design (P2), and Enhanced Navigation Experience (P3)
- Functional requirements (FR-001 to FR-016) covering all specified tasks
- Key entities related to configuration and UI components
- Success criteria (SC-001 to SC-010) with measurable outcomes
- Edge cases for mode toggling and responsive layouts

The specification follows best practices with clear user stories and testable requirements, ready for the planning phase.

## Outcome

- ✅ Impact: Created complete specification for UI polish and GitHub push
- 🧪 Tests: Spec validation and requirement checklist completed
- 📁 Files: spec.md and requirements checklist created
- 🔁 Next prompts: Ready for planning phase (/sp.plan)
- 🧠 Reflection: Specification follows best practices with clear user stories and testable requirements

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Proceed to planning phase