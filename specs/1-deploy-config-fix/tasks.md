---
description: "Task list for deployment configuration fix and git history reconciliation"
---

# Tasks: Deploy Configuration Fix and Git History Reconciliation

**Input**: Design documents from `/specs/1-deploy-config-fix/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Tests**: No explicit test requirements in the specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Docusaurus project**: `frontend-book/` directory contains the main site
- **Configuration**: `docusaurus.config.js` files in root and frontend-book/
- **Documentation**: `README.md` at repository root

<!--
  ============================================================================
  Actual tasks based on:
  - User stories from spec.md (with their priorities)
  - Feature requirements from plan.md
  - Entities from data-model.md
  - Research decisions from research.md
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure per implementation plan
- [x] T002 Verify Node.js and Git are available in environment
- [x] T003 [P] Verify existing docusaurus.config.js files in root and frontend-book/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Verify local build works with current configuration: `npm run build` in frontend-book/
- [x] T005 [P] Verify local server works: `npm start` in frontend-book/
- [x] T006 [P] Backup current configuration files before making changes
- [x] T007 Create backup of current docusaurus.config.js files

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Successful Vercel Deployment (Priority: P1) 🎯 MVP

**Goal**: Update the Docusaurus configuration to fix the baseUrl for proper Vercel deployment so the site serves from the root path instead of under /Physical-ai-text-book/

**Independent Test**: Run local build and verify site functions properly with new baseUrl configuration

### Implementation for User Story 1

- [x] T008 [P] [US1] Update baseUrl in frontend-book/docusaurus.config.js from "/Physical-ai-text-book/" to "/"
- [x] T009 [P] [US1] Update baseUrl in root docusaurus.config.js from "/Physical-ai-text-book/" to "/"
- [x] T010 [US1] Test local build with new baseUrl: `npm run build` in frontend-book/
- [x] T011 [US1] Verify site functionality with new baseUrl: `npm start` in frontend-book/

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Correct GitHub Integration (Priority: P2)

**Goal**: Replace all outdated account references with current account information so all GitHub links point to the correct repository and user account (Shehzad-Rahim)

**Independent Test**: Verify all GitHub links and edit links point to the correct repository

### Implementation for User Story 2

- [x] T012 [P] [US2] Update organizationName in frontend-book/docusaurus.config.js from "your-username" to "Shehzad-Rahim"
- [x] T013 [P] [US2] Update organizationName in root docusaurus.config.js from "your-username" to "Shehzad-Rahim"
- [x] T014 [P] [US2] Update editUrl in frontend-book/docusaurus.config.js from "your-username/your-repo" to "Shehzad-Rahim/Physical-ai-text-book"
- [x] T015 [P] [US2] Update editUrl in root docusaurus.config.js from "your-username/your-repo" to "Shehzad-Rahim/Physical-ai-text-book"
- [x] T016 [P] [US2] Update GitHub URL in frontend-book/docusaurus.config.js navbar from "your-username/your-repo" to "Shehzad-Rahim/Physical-ai-text-book"
- [x] T017 [US2] Test all GitHub links work correctly after updates
- [x] T018 [US2] Verify edit links in documentation point to correct repository

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Proper Git Authorship (Priority: P3)

**Goal**: Configure git settings to ensure future commits use correct author information so new commits are attributed to the correct user (Shehzad-Rahim)

**Independent Test**: Create a test commit and verify it shows correct author information

### Implementation for User Story 3

- [x] T019 [US3] Configure git user.name to "Shehzad-Rahim"
- [x] T020 [US3] Configure git user.email to "139489588+Shehzad-Rahim@users.noreply.github.com"
- [x] T021 [US3] Verify git configuration with `git config --list`
- [x] T022 [US3] Create test commit to verify author information is correct

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T023 [P] Add transparency note to README.md about early commits having incorrect author information
- [x] T024 Update site URL in configuration files from "your-username.github.io" to "shehzad-rahim.github.io"
- [x] T025 Run final build test to ensure all changes work together
- [x] T026 Commit all changes with descriptive commit message

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - No dependencies on other stories

### Within Each User Story

- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all configuration updates for User Story 1 together:
Task: "Update baseUrl in frontend-book/docusaurus.config.js from '/Physical-ai-text-book/' to '/'"
Task: "Update baseUrl in root docusaurus.config.js from '/Physical-ai-text-book/' to '/'"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence