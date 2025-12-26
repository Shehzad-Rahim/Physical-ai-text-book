# API Contracts: Custom Animated Homepage for Physical AI & Humanoid Robotics Textbook

## Component Interface Contract

### Homepage Component

**Endpoint**: `/` (root route)
**Component**: `src/pages/index.js`
**Technology**: React component with CSS Modules

#### Input Parameters (Props)
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `title` | string | Yes | The main book title displayed prominently |
| `subtitle` | string | Yes | The subtitle that captures the essence of the content |
| `description` | string | Yes | The introductory description of the course and target audience |
| `ctaText` | string | Yes | The text for the call-to-action button |
| `ctaLink` | string | Yes | The destination link for the call-to-action |

#### Output/Behavior Contract
| Element | Expected Behavior | Validation |
|---------|------------------|------------|
| Title | Rendered prominently at the top of the page | Must match input parameter |
| Subtitle | Rendered below the title with appropriate styling | Must match input parameter |
| Description | Rendered with readable typography | Must match input parameter |
| CTA Button | Prominently displayed with right arrow icon | Must link to specified destination |
| Dark Theme | Applied consistently across all elements | Must follow specified color palette |
| Animations | Subtle entrance animations for key elements | Must trigger on component mount |

#### Error Handling
| Error Condition | Behavior |
|----------------|----------|
| Missing required props | Component renders with fallback values and console warning |
| Invalid link format | CTA button becomes disabled with appropriate user feedback |

### Navigation Link Component

**Component**: Internal component within homepage
**Technology**: React component with CSS Modules

#### Input Parameters (Props)
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `text` | string | Yes | The button text |
| `destination` | string | Yes | The URL to navigate to when clicked |
| `icon` | ReactNode | No | Optional icon to display (defaults to right arrow) |

#### Output/Behavior Contract
| Element | Expected Behavior | Validation |
|---------|------------------|------------|
| Button | Rendered prominently with appropriate styling | Must be visible and clickable |
| Icon | Right arrow icon displayed | Must be present when icon prop not provided |
| Link | Navigates to specified destination | Must be a valid internal path |

## Visual Design Contract

### Color Palette
| Element | Color Value | Usage |
|---------|-------------|-------|
| Background | `#09090b` | Main page background |
| Primary Text | `#f9fafb` | Headings and important text |
| Secondary Text | `#d1d5db` | Descriptive text and subtitles |
| Accent | `#3b82f6` | Links and interactive elements |
| Button Background | `#3b82f6` | Primary CTA button |

### Typography Contract
| Element | Font Family | Size | Weight | Line Height |
|---------|-------------|------|--------|-------------|
| Title | System font stack | 2.5rem (mobile), 4rem (desktop) | 700 | 1.2 |
| Subtitle | System font stack | 1.25rem (mobile), 1.5rem (desktop) | 400 | 1.4 |
| Description | System font stack | 1rem | 400 | 1.6 |
| CTA Button | System font stack | 1.125rem | 600 | 1.5 |

### Animation Contract
| Element | Animation | Duration | Timing Function |
|---------|-----------|----------|-----------------|
| Title | Fade In + Slide Up | 0.8s | `ease-out` |
| Subtitle | Fade In + Slide Up | 0.8s | `ease-out` (delay: 0.1s) |
| Description | Fade In + Slide Up | 0.8s | `ease-out` (delay: 0.2s) |
| CTA Button | Fade In + Slide Up | 0.8s | `ease-out` (delay: 0.3s) |

## Accessibility Contract

### WCAG Compliance Requirements
| Requirement | Implementation |
|-------------|----------------|
| Color Contrast | Minimum 4.5:1 contrast ratio for normal text |
| Focus Management | Visible focus indicators for interactive elements |
| Screen Reader Support | Proper heading hierarchy and ARIA labels |
| Keyboard Navigation | All interactive elements accessible via keyboard |

### Responsive Design Contract
| Breakpoint | Behavior |
|------------|----------|
| Mobile (<768px) | Single column layout with adjusted typography |
| Tablet (768px - 1024px) | Adjusted spacing and font sizes |
| Desktop (>1024px) | Full desktop layout with optimal spacing |

## Performance Contract

### Load Time Requirements
| Metric | Requirement |
|--------|-------------|
| First Contentful Paint | <1.5s on fast 3G |
| Largest Contentful Paint | <2.5s on fast 3G |
| Cumulative Layout Shift | <0.1 |

### Bundle Size Constraints
| Resource | Maximum Size |
|----------|--------------|
| JavaScript Bundle | <100KB gzipped |
| CSS Bundle | <50KB gzipped |
| Total Initial Payload | <200KB |

## Testing Contract

### Functional Tests
| Test | Requirement |
|------|-------------|
| Homepage renders at `/` | 100% success rate |
| All text elements display correctly | 100% success rate |
| CTA button is clickable and links correctly | 100% success rate |
| All existing `/docs` routes continue to work | 100% success rate |

### Visual Tests
| Test | Requirement |
|------|-------------|
| Dark theme applied correctly | 100% compliance |
| Typography displays properly | 100% compliance |
| Animations function correctly | 95%+ browser compatibility |

### Cross-Browser Tests
| Browser | Requirement |
|---------|-------------|
| Chrome | Passes all functional tests |
| Firefox | Passes all functional tests |
| Safari | Passes all functional tests |
| Edge | Passes all functional tests |