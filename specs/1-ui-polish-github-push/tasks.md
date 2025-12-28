# Task Breakdown: UI Polish and GitHub Push

**Feature**: UI Polish and GitHub Push
**Branch**: `1-ui-polish-github-push`
**Date**: 2025-12-28
**Input**: specs/1-ui-polish-github-push/spec.md, plan.md, research.md, data-model.md

## Implementation Strategy

This task breakdown implements the UI polish and GitHub push feature following the specification. The approach is to:
1. First implement foundational setup tasks (git hygiene)
2. Then implement each user story in priority order (P1, P2, P3)
3. Each user story is implemented as a separate phase with independent testability
4. Finally, implement cross-cutting concerns and final GitHub push

## Dependencies

- User Story 1 (P1) must be completed before User Story 2 (P2) and User Story 3 (P3)
- User Story 2 and User Story 3 can be developed in parallel after User Story 1
- Final GitHub push depends on all user stories being completed

## Parallel Execution Examples

- Tasks T007 [P] [US2] and T008 [P] [US3] can be executed in parallel (different components)
- Tasks T009 [P] [US2] and T010 [P] [US3] can be executed in parallel (different components)

---

## Phase 1: Setup

Goal: Initialize project with proper git hygiene and configuration

- [x] T001 Create/update .gitignore file in frontend-book directory to exclude node_modules/, build/, .docusaurus/, .cache/
- [x] T002 Verify git status shows no unwanted files from node_modules/, build/, .docusaurus/, or .cache/

## Phase 2: Foundational Tasks

Goal: Prepare foundational configuration that supports all user stories

- [x] T003 Update docusaurus.config.js to enable proper theme configuration for light/dark mode
- [x] T004 Create custom CSS file for light-mode-only styling in src/css/custom.css
- [x] T005 Set up internationalization (i18n) configuration for language selector in docusaurus.config.js
- [x] T006 Define CSS custom properties for consistent green color scheme in src/css/custom.css

## Phase 3: User Story 1 - Clean Git Repository (P1)

Goal: Ensure proper git hygiene by ignoring build artifacts and dependencies

- [x] T007 [P] [US1] Add node_modules/ pattern to .gitignore in frontend-book directory
- [x] T008 [P] [US1] Add build/ pattern to .gitignore in frontend-book directory
- [x] T009 [P] [US1] Add .docusaurus/ pattern to .gitignore in frontend-book directory
- [x] T010 [P] [US1] Add .cache/ pattern to .gitignore in frontend-book directory
- [x] T011 [US1] Verify git status shows no unwanted files after configuration changes
- [x] T012 [US1] Test that Docusaurus build artifacts are properly ignored by running npm run build

## Phase 4: User Story 2 - Improved UI Visual Design (P2)

Goal: Implement visual design improvements with proper branding colors

- [x] T013 [P] [US2] Implement navbar styling with medium green background and white text for light mode only in src/css/custom.css
- [x] T014 [P] [US2] Implement sidebar text styling with white color for light mode only in src/css/custom.css
- [x] T015 [P] [US2] Implement sidebar icon styling with white color for light mode only in src/css/custom.css
- [x] T016 [P] [US2] Implement homepage "Start Reading" button styling with medium green background and white text in src/css/custom.css
- [x] T017 [US2] Add hover and active effects for sidebar items in src/css/custom.css
- [x] T018 [US2] Verify all styling changes only apply to light mode and don't affect dark mode
- [x] T019 [US2] Test that UI changes maintain accessibility standards with proper contrast ratios

## Phase 5: User Story 3 - Enhanced Navigation Experience (P3)

Goal: Implement clean navigation interface with proper icons and language selection

- [x] T020 [P] [US3] Update docusaurus.config.js to replace GitHub link text with GitHub icon
- [x] T021 [P] [US3] Implement theme toggle icon styling with white color and transparent background in light mode in src/css/custom.css
- [x] T022 [P] [US3] Implement language switcher button styling with dark/medium green background and white text in light mode in src/css/custom.css
- [x] T023 [P] [US3] Implement language switcher dropdown styling with dark/medium green background and white text in light mode in src/css/custom.css
- [x] T024 [US3] Verify GitHub link functionality remains intact after icon replacement
- [x] T025 [US3] Test language selector functionality with proper styling

## Phase 6: Polish & Cross-Cutting Concerns

Goal: Final implementation and GitHub push

- [x] T026 Update docusaurus.config.js to ensure all configuration changes are properly applied
- [x] T027 Run Docusaurus development server to verify all changes work together
- [x] T028 Test that dark mode functionality remains unchanged and works properly
- [x] T029 Verify all UI changes only affect light mode as required
- [x] T030 Stage all valid changes with git add .
- [x] T031 Commit changes with message "UI polish and sidebar light-mode fixes"
- [x] T032 Push changes to the default branch of GitHub repository
- [x] T033 Verify GitHub push was successful and changes are visible in repository