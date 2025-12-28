# Feature Specification: UI Polish and GitHub Push

**Feature Branch**: `1-ui-polish-github-push`
**Created**: 2025-12-27
**Status**: Draft
**Input**: User description: "Finalize UI polish and push current project state to GitHub.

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
  - On click: navigate to"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Clean Git Repository (Priority: P1)

As a developer working on the documentation site, I want the git repository to properly ignore build artifacts and dependencies so that I can maintain a clean repository with minimal noise in git diffs and commits.

**Why this priority**: This is critical for development hygiene - without proper git ignore rules, commits become bloated with thousands of unnecessary files.

**Independent Test**: Can be fully tested by verifying that node_modules, build, .docusaurus, and .cache directories are not tracked by git and don't appear in git status.

**Acceptance Scenarios**:

1. **Given** I am in the frontend-book directory, **When** I run `git status`, **Then** I don't see node_modules/, build/, .docusaurus/, or .cache/ in the untracked files list
2. **Given** I have built the Docusaurus site, **When** I check git status, **Then** the generated build files are not shown as untracked
3. **Given** I have run Docusaurus development server, **When** I check git status, **Then** temporary cache files are not shown as untracked

---

### User Story 2 - Improved UI Visual Design (Priority: P2)

As a user visiting the documentation site, I want to see a visually appealing and consistent UI with proper branding colors so that I have a better experience navigating the documentation.

**Why this priority**: Visual design improvements directly impact user experience and perception of the documentation quality.

**Independent Test**: Can be fully tested by visiting the site and verifying that navbar has medium green background with white text in light mode only.

**Acceptance Scenarios**:

1. **Given** I am viewing the site in light mode, **When** I look at the navbar, **Then** I see medium green background with white text
2. **Given** I am viewing the site in light mode, **When** I look at the sidebar, **Then** I see white text and icons with proper hover effects
3. **Given** I am on the homepage, **When** I see the "Start Reading" button, **Then** it has medium green background with white text

---

### User Story 3 - Enhanced Navigation Experience (Priority: P3)

As a user visiting the documentation site, I want to see a clean navigation interface with proper icons and language selection so that I can easily navigate and access content in my preferred language.

**Why this priority**: Enhanced navigation improves user accessibility and internationalization capabilities.

**Independent Test**: Can be fully tested by verifying the GitHub link shows an icon instead of text and that a language selector is available.

**Acceptance Scenarios**:

1. **Given** I am viewing the navbar, **When** I look for GitHub link, **Then** I see a GitHub icon instead of text
2. **Given** I am viewing the site, **When** I look at top-right corner, **Then** I see a language selector with properly styled button and dropdown
3. **Given** I select a different language, **When** I navigate through pages, **Then** the content remains in the selected language

---

### Edge Cases

- What happens when user toggles between light and dark mode?
- How does the UI handle different screen sizes and responsive layouts?
- What happens when the GitHub link is clicked in various states?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST ensure `frontend-book/node_modules` is ignored by git
- **FR-002**: System MUST stage all valid changes and commit with message "UI polish and sidebar light-mode fixes"
- **FR-003**: System MUST push changes to the default branch of https://github.com/Shehzad-Rahim/Physical-ai-text-book
- **FR-004**: System MUST keep GitHub link in navbar but replace text with GitHub icon
- **FR-005**: System MUST change navbar background to medium green in light mode only
- **FR-006**: System MUST change navbar text/icons to white in light mode only
- **FR-007**: System MUST set theme toggle icon to white color with transparent background in light mode
- **FR-008**: System MUST style language switcher button with dark/medium green background and white text in light mode
- **FR-009**: System MUST style language switcher dropdown with dark/medium green background and white text in light mode
- **FR-010**: System MUST change sidebar module & chapter text to white in light mode only
- **FR-011**: System MUST change sidebar chevron/arrow icons to white in light mode only
- **FR-012**: System MUST preserve dark mode styling without changes
- **FR-013**: System MUST implement proper hover and active effects for sidebar items
- **FR-014**: System MUST change "Start Reading" button background to same green as navbar
- **FR-015**: System MUST change "Start Reading" button text to white
- **FR-016**: System MUST ensure "Start Reading" button navigates to documentation on click

### Key Entities

- **.gitignore Configuration**: Rules that specify which files and directories should be ignored by git
- **Navigation Bar**: Header component containing site navigation elements including GitHub link and language selector
- **Sidebar Elements**: Navigation components in the sidebar, including icons that indicate expandable content
- **Homepage Button**: Primary call-to-action button on the homepage that guides users to the documentation

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The git repository shows minimal changes in git status after running Docusaurus build and development server
- **SC-002**: Changes are successfully pushed to the GitHub repository at https://github.com/Shehzad-Rahim/Physical-ai-text-book
- **SC-003**: Navbar displays with medium green background and white text in light mode
- **SC-004**: GitHub link in navbar shows an icon instead of text while maintaining functionality
- **SC-005**: Language switcher button and dropdown are properly styled with green background and white text in light mode
- **SC-006**: Sidebar displays white text and icons in light mode with proper hover effects
- **SC-007**: Dark mode functionality remains unbroken and unchanged
- **SC-008**: Homepage "Start Reading" button has the same green background as navbar with white text
- **SC-009**: "Start Reading" button navigates to documentation when clicked
- **SC-010**: All UI changes are applied only to light mode and do not affect dark mode