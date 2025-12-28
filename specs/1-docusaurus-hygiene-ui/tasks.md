---
description: "Task list for Docusaurus hygiene and UI improvements implementation"
---

# Tasks: Docusaurus Project Hygiene and UI Improvements

**Input**: Design documents from `/specs/1-docusaurus-hygiene-ui/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Docusaurus project**: `frontend-book/` directory with `.gitignore`, `docusaurus.config.js`, etc.
- Paths shown below follow the structure identified in plan.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Navigate to frontend-book directory and verify project structure
- [x] T002 Verify Docusaurus project is properly set up and dependencies are installed

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 Create backup of current docusaurus.config.js file
- [x] T004 [P] Verify root .gitignore file exists and document its current content
- [x] T005 [P] Create directory structure for custom CSS if needed (frontend-book/src/css/)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Clean Git Repository (Priority: P1) 🎯 MVP

**Goal**: Create proper .gitignore file in frontend-book directory to exclude build artifacts and dependencies

**Independent Test**: Can be fully tested by verifying that node_modules, build, .docusaurus, and .cache directories are not tracked by git and don't appear in git status.

### Implementation for User Story 1

- [x] T006 [P] [US1] Create frontend-book/.gitignore file with proper patterns
- [x] T007 [US1] Add node_modules/ pattern to .gitignore
- [x] T008 [US1] Add build/ pattern to .gitignore
- [x] T009 [US1] Add .docusaurus/ pattern to .gitignore
- [x] T010 [US1] Add .cache/ pattern to .gitignore
- [x] T011 [US1] Verify .gitignore doesn't conflict with root .gitignore
- [x] T012 [US1] Test git status after building site to confirm exclusions work

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Improved UI Visual Design (Priority: P2)

**Goal**: Apply light-mode-only styling changes to navbar, homepage button, and sidebar icons

**Independent Test**: Can be fully tested by visiting the site and verifying that navbar has medium green background with white text in light mode only.

### Implementation for User Story 2

- [x] T013 [P] [US2] Create custom CSS file for light-mode styling at frontend-book/src/css/custom.css
- [x] T014 [US2] Add navbar styling for light mode only (medium green background, white text)
- [x] T015 [US2] Add homepage button styling (medium green background, white text)
- [x] T016 [US2] Add sidebar icon styling (medium green color for light mode)
- [x] T017 [US2] Update docusaurus.config.js to include custom CSS file
- [x] T018 [US2] Verify styling does not affect dark mode
- [x] T019 [US2] Test all UI elements display correctly in light mode

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Enhanced Navigation Experience (Priority: P3)

**Goal**: Replace GitHub text with icon and add language selector to navigation

**Independent Test**: Can be fully tested by verifying the GitHub link shows an icon instead of text and that a language selector is available.

### Implementation for User Story 3

- [x] T020 [P] [US3] Research and identify appropriate GitHub icon for navbar
- [x] T021 [US3] Update docusaurus.config.js to replace GitHub text with GitHub icon
- [x] T022 [US3] Configure language selector (EN/اردو) in docusaurus.config.js
- [x] T023 [US3] Position language selector at top-right of navbar
- [x] T024 [US3] Verify GitHub icon maintains same link functionality
- [x] T025 [US3] Test language selector functionality across different pages

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T026 [P] Update documentation to reflect new configuration changes
- [x] T027 Run build process to ensure site builds successfully with all changes
- [x] T028 [P] Test site locally to verify all functionality works as expected
- [x] T029 Validate all success criteria from specification are met
- [x] T030 Run quickstart.md validation steps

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
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tasks for User Story 1 together:
Task: "Create frontend-book/.gitignore file with proper patterns"
Task: "Add node_modules/ pattern to .gitignore"
Task: "Add build/ pattern to .gitignore"
Task: "Add .docusaurus/ pattern to .gitignore"
Task: "Add .cache/ pattern to .gitignore"
Task: "Verify .gitignore doesn't conflict with root .gitignore"
Task: "Test git status after building site to confirm exclusions work"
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
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence