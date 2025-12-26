# Data Model: Custom Animated Homepage for Physical AI & Humanoid Robotics Textbook

## Entity: Homepage Component

**Description**: The main React component that renders the homepage at the root route (`/`)

**Fields/Props**:
- `title`: string - The main book title "Physical AI & Humanoid Robotics Textbook"
- `subtitle`: string - The subtitle that captures the essence of the content
- `description`: string - The introductory description of the course and target audience
- `ctaText`: string - The text for the call-to-action button ("Start Reading")
- `ctaLink`: string - The destination link for the call-to-action ("/docs/ros2/")
- `theme`: object - Configuration for dark theme colors and styling

**State**:
- `isVisible`: boolean - Controls the entrance animation state
- `isMounted`: boolean - Tracks component mount status for animation timing

**Validation Rules**:
- Title must not be empty (from FR-002)
- Subtitle must not be empty (from FR-003)
- Description must not be empty (from FR-004)
- CTA text must not be empty (from FR-005)
- CTA link must be a valid internal path (from FR-006)

## Entity: Navigation Link

**Description**: The "Start Reading" button that connects users to Module 1 documentation

**Fields/Props**:
- `text`: string - The button text ("Start Reading")
- `icon`: React component - The right arrow icon to display
- `destination`: string - The destination URL ("/docs/ros2/")
- `variant`: string - The button style variant ("primary" for prominent display)

**Validation Rules**:
- Text must not be empty (from FR-005)
- Destination must be a valid internal path (from FR-006)
- Must include right arrow icon (from FR-005)

## Entity: Visual Design System

**Description**: The dark theme, typography, and animation elements that create the user experience

**Fields/Props**:
- `colors`: object - Color palette for the dark theme (background, text, accents)
- `typography`: object - Font settings (family, sizes, weights, line-heights)
- `animations`: object - Animation definitions (duration, easing, keyframes)
- `spacing`: object - Spacing system (padding, margins, layout)
- `breakpoints`: object - Responsive design breakpoints

**Validation Rules**:
- Must implement clean dark theme (from FR-007)
- Must include subtle entrance animations (from FR-008)
- Must support accessibility requirements (from acceptance criteria)

## State Transitions

1. **Initial State** → **Animation Triggered**:
   - Component mounts and `isVisible` is set to false
   - After component renders, `isVisible` is set to true to trigger entrance animations

2. **Animation Triggered** → **Animation Complete**:
   - CSS animations run and complete
   - Elements remain visible with animated properties

## Relationships

- Homepage Component contains Navigation Link
- Homepage Component uses Visual Design System for styling
- Navigation Link is a child element of Homepage Component