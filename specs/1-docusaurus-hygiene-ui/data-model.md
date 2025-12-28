# Data Model: Docusaurus Hygiene and UI Configuration

## Entities

### .gitignore Configuration
- **name**: .gitignore
- **purpose**: Specifies which files and directories should be ignored by git
- **structure**:
  - patterns: array of strings (file/directory patterns to ignore)
  - comments: string (explanatory comments for patterns)
- **properties**:
  - node_modules/: ignore Node.js dependencies
  - build/: ignore Docusaurus build output
  - .docusaurus/: ignore Docusaurus temporary files
  - .cache/: ignore general cache files

### Navigation Bar Configuration
- **name**: Navigation Bar
- **purpose**: Header component containing site navigation elements
- **properties**:
  - backgroundColor: string (CSS color value for light mode)
  - textColor: string (CSS color value for text in light mode)
  - items: array of navigation elements
- **relationships**: Contains GitHub link and language selector elements

### GitHub Link Element
- **name**: GitHub Link
- **purpose**: Link to the project's GitHub repository
- **properties**:
  - icon: string (icon identifier or path)
  - url: string (destination URL)
  - showIconOnly: boolean (whether to show icon instead of text)
- **relationships**: Part of Navigation Bar

### Language Selector Configuration
- **name**: Language Selector
- **purpose**: Component allowing users to switch between languages
- **properties**:
  - position: string (where to display - top-right)
  - languages: array of language options (e.g., ["EN", "اردو"])
  - defaultLanguage: string (default language selection)
- **relationships**: Part of Navigation Bar

### Homepage Button Configuration
- **name**: Homepage Button
- **purpose**: Primary call-to-action button on the homepage
- **properties**:
  - backgroundColor: string (CSS color value)
  - textColor: string (CSS color value for text)
  - text: string (button label text)
  - destination: string (URL to navigate to on click)
- **constraints**: Must navigate to /docs when clicked

### Sidebar Icon Configuration
- **name**: Sidebar Icon
- **purpose**: Icons in the sidebar indicating expandable content
- **properties**:
  - color: string (CSS color value for light mode)
  - type: string (icon type - right arrow)
  - state: string (default or hover state)
- **relationships**: Part of sidebar navigation elements