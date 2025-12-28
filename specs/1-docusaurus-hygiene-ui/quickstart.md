# Quickstart: Docusaurus Hygiene and UI Improvements

## Prerequisites
- Node.js and npm installed
- Docusaurus project set up
- Access to the `frontend-book` directory

## Setup
1. Navigate to the frontend-book directory:
   ```bash
   cd frontend-book
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

## Git Hygiene Implementation
1. Create the .gitignore file:
   ```bash
   touch .gitignore
   ```

2. Add the following patterns to `frontend-book/.gitignore`:
   ```
   node_modules/
   build/
   .docusaurus/
   .cache/
   ```

## UI Configuration Updates
1. Update the docusaurus.config.js file to include:
   - Custom CSS for navbar styling
   - GitHub icon configuration
   - Language selector setup
   - Homepage button styling
   - Sidebar icon color overrides

2. Add custom CSS for light-mode-only styling:
   ```css
   /* For navbar */
   html[data-theme="light"] nav.navbar {
     background-color: #medium-green-color;
     color: white;
   }

   /* For homepage button */
   html[data-theme="light"] .hero__button {
     background-color: #medium-green-color;
     color: white;
   }
   ```

## Local Development
1. Start the development server:
   ```bash
   npm run start
   ```

2. Verify that:
   - Git status shows no unwanted files
   - Navbar displays with correct colors in light mode
   - GitHub link shows icon instead of text
   - Language selector appears in top-right
   - Homepage button has correct styling
   - Sidebar icons have correct colors
   - Dark mode remains functional

## Build and Deploy
1. Build the site:
   ```bash
   npm run build
   ```

2. Verify the build completes successfully
3. Test the production build locally (optional):
   ```bash
   npm run serve
   ```