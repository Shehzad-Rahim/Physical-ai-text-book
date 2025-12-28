# Quickstart: Navigation Fixes and GitHub Push

**Feature**: Navigation Fixes and GitHub Push
**Date**: 2025-12-28
**Branch**: 009-navigation-fixes

## Overview

This quickstart guide provides the essential steps to implement the navigation fixes feature. This includes updating the "Start Reading" button link and fixing language switcher routing issues while preserving existing styling and content.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git for version control
- Docusaurus 3.x development environment
- Access to GitHub repository: https://github.com/Shehzad-Rahim/Physical-ai-text-book

## Setup Steps

### 1. Project Setup

1. Navigate to the `frontend-book` directory:
   ```bash
   cd frontend-book
   ```

2. Verify the project configuration:
   ```bash
   npm list @docusaurus/core
   ```

### 2. Navigation Implementation

1. Update the homepage CTA button to redirect to the correct path:
   - Locate the homepage component (likely in `src/pages/index.js` or similar)
   - Update the "Start Reading" button link to `/Physical-ai-text-book/docs/intro`
   - Preserve existing button styling, text, and layout

2. Fix language switcher configuration in `docusaurus.config.js`:
   - Ensure proper i18n configuration for English and Urdu locales
   - Configure fallback behavior for untranslated content
   - Verify locale routing works without Page Not Found errors

### 3. Verification Steps

1. Start the Docusaurus development server:
   ```bash
   npm start
   ```

2. Verify the following:
   - "Start Reading" button redirects to `/Physical-ai-text-book/docs/intro`
   - Language switching works without Page Not Found errors
   - Urdu locale falls back to English for untranslated content
   - Button styling, text, and layout remain unchanged
   - Documentation content files remain unmodified
   - Sidebar, theme, and styling configurations remain unmodified

## Git Operations

1. Stage only the affected configuration changes:
   ```bash
   git add .
   ```

2. Commit with the required message:
   ```bash
   git commit -m "Fix Start Reading CTA and language switcher routing"
   ```

3. Push changes to the repository:
   ```bash
   git push origin 009-navigation-fixes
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

### Issue: Language switcher still shows Page Not Found
**Solution**: Verify that the i18n configuration in docusaurus.config.js includes proper fallback settings and that locale directories are properly structured.

### Issue: Start Reading button doesn't redirect to correct path
**Solution**: Check that the button's href or onClick handler points to `/Physical-ai-text-book/docs/intro` and that this path exists in your documentation.

### Issue: Styling changes occurred unexpectedly
**Solution**: Review changes to ensure only navigation-related configurations were modified and styling remains unchanged.

## Next Steps

After completing this quickstart:
1. Run the full test suite to ensure all functionality works as expected
2. Review the implementation against the specification requirements
3. Prepare for the task breakdown phase by running `/sp.tasks`