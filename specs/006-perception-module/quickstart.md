# Quickstart: Module 3 – Perception for Physical AI

**Feature**: 006-perception-module
**Created**: 2025-12-26
**Purpose**: Quick setup guide for the perception module implementation

## Prerequisites

- Docusaurus v2.x or v3.x project already set up
- Access to the `frontend-book/docs/` directory
- Understanding of the existing module structure
- Knowledge of perception concepts in robotics

## Step-by-Step Setup

### Step 1: Create Module Directory
1. Navigate to the `frontend-book/docs/` directory
2. Create a new directory named `perception`
3. Verify the directory was created successfully

### Step 2: Create Module Index File
1. Create `index.md` file in the `frontend-book/docs/perception/` directory
2. Add proper frontmatter with title and sidebar_label:
```yaml
---
title: Module 3 - Perception for Physical AI
sidebar_label: Perception for Physical AI
description: Learn about robot perception systems for physical AI applications
---
```
3. Add the main content for the module introduction

### Step 3: Create Chapter Files
1. Create three chapter files in the `frontend-book/docs/perception/` directory:
   - `chapter-1-intro-perception.md`
   - `chapter-2-vision-systems.md`
   - `chapter-3-sensor-fusion.md`

### Step 4: Add Content with Learning Objectives
1. For each chapter, include clear learning objectives at the beginning
2. Add structured explanations with diagrams where appropriate
3. Include practical examples that connect to the perception concepts

### Step 5: Verify Integration
1. Run the local development server: `npm run start` or `yarn start`
2. Navigate to the new perception module to verify it appears correctly
3. Check that the sidebar displays the module with the correct title

## Common Issues and Solutions

### Issue: Module appears as "Introduction" in sidebar
**Solution**: Verify that the index.md file has proper frontmatter with `sidebar_label: Perception for Physical AI`

### Issue: Chapters don't appear under the module
**Solution**: Ensure the auto-generated sidebar is properly configured and all files are in the correct directory

### Issue: Broken links between chapters
**Solution**: Use relative paths when linking between chapter files within the module

## Verification Checklist

- [ ] Module directory created at `frontend-book/docs/perception/`
- [ ] Index file includes proper frontmatter with correct title and sidebar_label
- [ ] All three chapter files created with learning objectives
- [ ] Content includes diagrams and structured explanations
- [ ] Module appears in sidebar with correct title
- [ ] No duplicate "Introduction" entries in sidebar
- [ ] Chapters are properly nested under module title
- [ ] All content follows Markdown formatting standards

## Next Steps

1. Add detailed content to each chapter following the learning objectives
2. Include code examples that connect to ROS 2 concepts from Module 1
3. Add practical exercises that reinforce the concepts
4. Test the navigation flow from Module 2 (Digital Twin) to Module 3 (Perception)