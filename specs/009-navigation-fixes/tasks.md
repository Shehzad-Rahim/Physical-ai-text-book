# Task Breakdown: Navigation Fixes and GitHub Push

**Feature**: Navigation Fixes and GitHub Push
**Branch**: `009-navigation-fixes`
**Date**: 2025-12-28
**Input**: specs/009-navigation-fixes/spec.md, plan.md, research.md, data-model.md

## Implementation Strategy

This task breakdown implements the navigation fixes feature following the specification. The approach is to:
1. First implement foundational setup tasks
2. Then implement each user story in priority order (P1, P2)
3. Each user story is implemented as a separate phase with independent testability
4. Finally, implement cross-cutting concerns and final GitHub push

## Dependencies

- User Story 1 (P1) and User Story 2 (P2) can be developed in parallel after foundational tasks
- Final GitHub push depends on all user stories being completed

## Parallel Execution Examples

- Tasks T003 [P] [US1] and T004 [P] [US2] can be executed in parallel (different components)

---

## Phase 1: Setup

Goal: Initialize project with proper configuration

- [x] T001 Verify project structure and dependencies in frontend-book directory
- [x] T002 Confirm Docusaurus configuration file exists at frontend-book/docusaurus.config.js

## Phase 2: Foundational Tasks

Goal: Prepare foundational configuration that supports all user stories

- [x] T003 Backup current docusaurus.config.js file to docusaurus.config.js.backup
- [x] T004 Identify homepage component file that contains the "Start Reading" button

## Phase 3: User Story 1 - Homepage Navigation Fix (P1)

Goal: Update "Start Reading" button link to redirect to correct documentation path

- [x] T005 [P] [US1] Locate the homepage component file containing the "Start Reading" button
- [x] T006 [US1] Update the "Start Reading" button link to redirect to `/Physical-ai-text-book/docs/intro`
- [x] T007 [US1] Verify button styling, text, and layout remain unchanged
- [x] T008 [US1] Test that the button redirects correctly in development server

## Phase 4: User Story 2 - Language Switching Fix (P2)

Goal: Fix Page Not Found errors when switching between English and Urdu languages

- [x] T009 [P] [US2] Review current i18n configuration in docusaurus.config.js
- [x] T010 [P] [US2] Configure proper locale fallback for Urdu to English for untranslated content
- [x] T011 [US2] Verify language switching works without Page Not Found errors
- [x] T012 [US2] Test that Urdu locale correctly falls back to English content when Urdu translations are unavailable
- [x] T013 [US2] Confirm English content loads properly when selected

## Phase 5: Polish & Cross-Cutting Concerns

Goal: Final implementation and GitHub push

- [x] T014 Update docusaurus.config.js to ensure all configuration changes are properly applied
- [x] T015 Run Docusaurus development server to verify all navigation changes work together
- [x] T016 Test that documentation content files remain unmodified
- [x] T017 Verify sidebar, theme, and styling configurations remain unchanged
- [x] T018 Stage only the affected configuration changes with git add .
- [x] T019 Commit changes with message "Fix Start Reading CTA and language switcher routing"
- [x] T020 Push changes to the GitHub repository
- [x] T021 Verify GitHub push was successful and changes are visible in repository