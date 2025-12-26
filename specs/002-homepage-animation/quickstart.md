# Quickstart: Custom Animated Homepage for Physical AI & Humanoid Robotics Textbook

## Overview

This guide helps you set up and run the custom animated homepage for the Physical AI & Humanoid Robotics textbook. The homepage features a clean dark theme with modern typography and subtle entrance animations, providing an engaging entry point to the documentation.

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Git for version control

## Setup Instructions

### 1. Clone the Repository

```bash
git clone [repository-url]
cd [repository-name]
```

### 2. Navigate to the Frontend Directory

```bash
cd frontend-book
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm start
```

This will start the Docusaurus development server and open the site in your browser at `http://localhost:3000`.

## Key Features

### Homepage Structure
- **Title**: "Physical AI & Humanoid Robotics Textbook" prominently displayed
- **Subtitle**: Engaging subtitle that captures the essence of the content
- **Description**: Introductory description of the course and target audience
- **Call-to-Action**: "Start Reading" button with right arrow icon linking to Module 1

### Dark Theme
- Clean dark background with appropriate contrast
- Modern typography with proper font hierarchy
- Subtle entrance animations for key elements

### Navigation
- The "Start Reading" button links directly to `/docs/ros2/`
- All existing documentation routes remain unchanged
- Responsive design works on all device sizes

## File Structure

The homepage is implemented as a single React component:

```
frontend-book/
├── src/
│   └── pages/
│       └── index.js          # Homepage React component
└── src/
    └── css/
        └── custom.css       # Unmodified (per constraints)
```

## Customization

### Modifying Content
To change the title, subtitle, or description, edit the `src/pages/index.js` file and update the corresponding props in the component.

### Styling
All styling is done using CSS Modules in the same file as the component. Modify the CSS classes to adjust colors, spacing, or animations.

### Animations
Animations are implemented using CSS keyframes. You can adjust the animation duration, easing, or keyframes in the CSS module.

## Development

### Running in Development Mode
```bash
npm start
```

### Building for Production
```bash
npm run build
```

### Serving Production Build
```bash
npm run serve
```

## Troubleshooting

### Homepage Not Loading
- Ensure you're running the development server from the `frontend-book` directory
- Check that the `index.js` file exists in `src/pages/`

### Animations Not Working
- Verify that CSS classes are properly applied
- Check browser compatibility for CSS animation features

### Link Not Working
- Confirm that the destination `/docs/ros2/` exists and is accessible
- Check that the link is properly formatted in the component

## Next Steps

After exploring the homepage, you can:
1. Navigate to the documentation by clicking the "Start Reading" button
2. Explore the existing documentation in the `/docs` directory
3. Review the Docusaurus configuration in `docusaurus.config.js`