# Specification: Deploy Configuration Fix and Git History Reconciliation

## Feature Overview

This feature addresses deployment configuration issues, corrects account references throughout the codebase, and safely reconciles git history to ensure proper authorship attribution.

### Problem Statement

The Docusaurus application has incorrect configuration settings that prevent proper deployment to Vercel, with incorrect base URL settings and outdated account references. Additionally, git history contains commits with misconfigured author information that needs to be corrected for future consistency.

### Solution Approach

1. Update the Docusaurus configuration to fix the baseUrl for proper Vercel deployment
2. Replace all outdated account references with current account information
3. Configure git settings to ensure future commits use correct author information
4. Document the git history reconciliation for transparency

## User Scenarios & Testing

### Scenario 1: Successful Vercel Deployment
- **Given**: User accesses the deployed application
- **When**: The application is built and deployed to Vercel
- **Then**: The site loads correctly at the root path instead of under /Physical-ai-text-book/

### Scenario 2: Correct GitHub Integration
- **Given**: User navigates through the documentation site
- **When**: User clicks GitHub links or edit links
- **Then**: All links point to the correct repository and user account (Shehzad-Rahim)

### Scenario 3: Proper Git Authorship
- **Given**: New commits are made to the repository
- **When**: User creates a new commit
- **Then**: The commit is attributed to the correct user (Shehzad-Rahim)

## Functional Requirements

### FR-001: Base URL Configuration
- **Requirement**: The application must serve from the root path when deployed to Vercel
- **Acceptance Criteria**:
  - baseUrl in docusaurus.config.js is set to "/"
  - Site functions properly when deployed to Vercel
  - All internal links resolve correctly

### FR-002: Account Reference Updates
- **Requirement**: All GitHub account references must point to the correct user account
- **Acceptance Criteria**:
  - All instances of placeholder "your-username" are replaced with "Shehzad-Rahim"
  - All GitHub URLs reference the correct repository path
  - Edit links in documentation point to the correct repository

### FR-003: Git Configuration
- **Requirement**: Future commits must use the correct author information
- **Acceptance Criteria**:
  - git user.name is configured as "Shehzad-Rahim"
  - git user.email is configured as "139489588+Shehzad-Rahim@users.noreply.github.com"
  - New commits show correct author information

### FR-004: Transparency Documentation
- **Requirement**: Repository must document the git history reconciliation
- **Acceptance Criteria**:
  - README contains a note about early commits having incorrect author information
  - The reason for the historical author issues is explained
  - Future contributors are aware of the correction

## Non-Functional Requirements

### NFR-001: Deployment Reliability
- The application must deploy successfully to Vercel without configuration errors
- All site functionality must remain intact after configuration changes

### NFR-002: Documentation Consistency
- All documentation links must remain functional after account reference updates
- Edit links must point to the correct repository for contribution

## Success Criteria

- Vercel deployment succeeds with the new configuration
- All GitHub links in the application point to the correct repository
- New commits are properly attributed to Shehzad-Rahim
- The site continues to function as expected after changes
- Documentation about git history correction is clear and visible

## Key Entities

- Docusaurus configuration (docusaurus.config.js)
- Git configuration (user.name and user.email)
- GitHub repository references
- Deployment configuration

## Assumptions

- The Vercel deployment target expects the site to be served from the root path
- The correct GitHub account is Shehzad-Rahim
- Placeholder values in configuration files can be safely replaced
- Git history reconciliation only affects future commits, not past ones