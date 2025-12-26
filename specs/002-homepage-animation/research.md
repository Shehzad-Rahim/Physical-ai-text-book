# Research: Custom Animated Homepage for Physical AI & Humanoid Robotics Textbook

## Decision: Docusaurus Homepage Implementation Approach
**Rationale**: Docusaurus follows a standard approach for creating homepages by placing an `index.js` file in the `src/pages` directory. This file automatically becomes the root route (`/`) and doesn't interfere with existing documentation routes under `/docs`. This approach aligns with Docusaurus best practices and meets our constraint of additive changes only.

**Alternatives considered**:
- Modifying the existing `docusaurus.config.js` to add a custom homepage component - rejected because it would modify existing configuration
- Creating a custom route in `docusaurus.config.js` - rejected because it would require configuration changes
- Using Docusaurus' built-in homepage features - rejected because we need custom animations and styling

## Decision: CSS Modules for Styling
**Rationale**: The specification requires using CSS Modules as mentioned in the technology stack. CSS Modules provide scoped styling without affecting existing components, which is perfect for our clean dark theme requirements. This approach allows for modern CSS features like animations while maintaining component isolation.

**Alternatives considered**:
- Global CSS in `src/css/custom.css` - rejected because specification explicitly states this file must not be modified
- Inline styles - rejected because CSS Modules are specified in the technology requirements
- Styled components library - rejected because CSS Modules are specified in the technology requirements

## Decision: Animation Implementation
**Rationale**: For subtle entrance animations, CSS animations with `@keyframes` and `animation` properties will provide the best performance and compatibility. Using CSS animations ensures they're lightweight and don't require additional JavaScript libraries. The animations will be triggered with CSS classes that can be applied with React's `className` property.

**Alternatives considered**:
- JavaScript-based animations - rejected because CSS animations are more performant for simple entrance animations
- Third-party animation libraries like Framer Motion or AOS - rejected because they add bundle size for simple animations
- GSAP - rejected because it's overkill for subtle entrance animations

## Decision: Dark Theme Implementation
**Rationale**: The dark theme will be implemented using CSS custom properties (variables) defined in the CSS Module file. This approach allows for consistent color management while maintaining the scoped nature of CSS Modules. The color palette will follow modern design principles with appropriate contrast ratios for accessibility.

**Alternatives considered**:
- Using Docusaurus' built-in themes - rejected because we need a custom dark theme with specific styling
- External CSS framework like Tailwind - rejected because CSS Modules are specified in requirements
- Hardcoded color values - rejected because CSS variables provide better maintainability

## Decision: Typography Approach
**Rationale**: Modern typography will be implemented using web-safe fonts with appropriate font stacks, line heights, and spacing. We'll use CSS to implement responsive typography that works well on different screen sizes. The typography will follow accessibility best practices with proper heading hierarchy.

**Alternatives considered**:
- Importing Google Fonts - rejected because we want to minimize external dependencies for faster loading
- Custom font files - rejected because web-safe fonts provide sufficient modern typography
- Complex typography frameworks - rejected because simple CSS properties meet the requirements

## Decision: Responsive Design
**Rationale**: The homepage will be responsive across different device sizes using CSS media queries and flexible layout techniques like Flexbox or CSS Grid. This ensures the design works well on mobile, tablet, and desktop devices, meeting the accessibility requirement for various screen sizes.

**Alternatives considered**:
- Fixed-width design - rejected because it doesn't work on mobile devices
- Separate mobile version - rejected because responsive design is more maintainable
- JavaScript-based responsive design - rejected because CSS media queries are the standard approach