# Quickstart: UI Polish and GitHub Push

**Feature**: UI Polish and GitHub Push
**Date**: 2025-12-27
**Branch**: 1-ui-polish-github-push

## Overview

This quickstart guide provides the essential steps to implement the UI polish and GitHub push feature. This includes ensuring proper git hygiene and applying light-mode-only styling changes while preserving dark mode functionality.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git for version control
- Docusaurus 3.x development environment
- Access to GitHub repository: https://github.com/Shehzad-Rahim/Physical-ai-text-book

## Setup Steps

### 1. Git Hygiene Setup

1. Navigate to the `frontend-book` directory:
   ```bash
   cd frontend-book
   ```

2. Verify the `.gitignore` file contains the required patterns:
   ```
   node_modules/
   build/
   .docusaurus/
   .cache/
   ```

3. Verify the git status to confirm these directories are ignored:
   ```bash
   git status
   ```

### 2. UI Styling Implementation

1. Update the `docusaurus.config.js` file to ensure:
   - GitHub link uses an icon instead of text (while maintaining functionality)
   - Language selector is properly configured with required styling
   - Theme toggle icon is set to white with transparent background in light mode

2. Update the custom CSS in `src/css/custom.css` to include light-mode-only styling:
   - Navbar styling with medium green background and white text
   - Language switcher button styling with dark/medium green background and white text
   - Language switcher dropdown styling with dark/medium green background and white text
   - Sidebar text styling with white color
   - Sidebar icon styling with white color
   - Homepage button styling with medium green background and white text

### 3. Verification Steps

1. Start the Docusaurus development server:
   ```bash
   npm start
   ```

2. Verify the following:
   - Git status shows no unwanted files from node_modules/, build/, .docusaurus/, or .cache/
   - Navbar displays with medium green background and white text in light mode
   - GitHub link shows an icon instead of text
   - Language selector has properly styled button and dropdown
   - Theme toggle icon appears in white with transparent background in light mode
   - Sidebar displays white text and icons in light mode
   - "Start Reading" button has medium green background and white text
   - Dark mode functionality remains unchanged
   - Sidebar has proper hover and active effects

## Git Operations

1. Stage all valid changes:
   ```bash
   git add .
   ```

2. Commit with the required message:
   ```bash
   git commit -m "UI polish and sidebar light-mode fixes"
   ```

3. Push changes to the default branch:
   ```bash
   git push origin main
   ```

## Running Tests

1. Build the site to ensure all changes work correctly:
   ```bash
   npm run build
   ```

2. Serve the built site locally to verify production build:
   ```bash
   npm run serve
   ```

## Common Issues and Solutions

### Issue: Dark mode styles affected
**Solution**: Ensure all custom CSS uses light-mode media queries or `html[data-theme='light']` selectors to avoid affecting dark mode.

### Issue: GitHub icon not displaying
**Solution**: Verify that the docusaurus.config.js has the correct GitHub link configuration with appropriate CSS classes.

### Issue: Language selector not appearing
**Solution**: Check that i18n configuration in docusaurus.config.js includes required locales and styling.

### Issue: Sidebar styling not applied
**Solution**: Verify CSS selectors target sidebar elements correctly for text and icon colors in light mode.

## Next Steps

After completing this quickstart:
1. Run the full test suite to ensure all functionality works as expected
2. Review the implementation against the specification requirements
3. Prepare for the task breakdown phase by running `/sp.tasks`