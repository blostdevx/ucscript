# Design Guidelines: Cybersecurity Writeups Platform

## Design Approach
**System Approach**: Material Design with cybersecurity aesthetic modifications
- Dark-first design philosophy reflecting hacking/security culture
- Technical precision with clean, readable interfaces
- Professional academic presentation for university context

## Core Design Elements

### Color Palette
**Dark Mode Primary** (default):
- Background: 220 15% 8%
- Surface: 220 12% 12%
- Primary accent: 140 70% 50% (terminal green)
- Secondary: 200 80% 60% (cyber blue)
- Text: 0 0% 92%
- Muted text: 0 0% 65%

**Light Mode** (optional toggle):
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Text: 220 15% 15%

### Typography
- **Primary**: JetBrains Mono (code-focused, technical feel)
- **Secondary**: Inter (readable body text)
- Headers: 24px, 20px, 18px weights
- Body: 16px regular, 14px small text
- Code blocks: 14px monospace with syntax highlighting

### Layout System
**Tailwind Spacing**: Consistent use of 2, 4, 6, 8, 12, 16 units
- Container max-width: 1200px
- Grid: 12-column responsive system
- Generous whitespace for readability

### Component Library

#### Authentication
- **Login Page**: Full-screen centered card with university branding
- Password field with show/hide toggle
- Subtle loading states and error messaging
- "Universidad Católica - Ciberseguridad" header

#### Main Interface
- **Navigation**: Fixed sidebar with collapsible categories
- **Writeup Cards**: Grid layout with difficulty indicators, tags, and completion status
- **Search/Filter**: Top bar with real-time filtering
- **Breadcrumbs**: Clear navigation path

#### Writeup Display
- **Split Layout**: Table of contents sidebar + main content
- **Markdown Rendering**: Syntax-highlighted code blocks
- **Progress Tracking**: Reading progress indicator
- **Navigation**: Previous/next writeup buttons

### Visual Treatment
- **Gradients**: Subtle dark-to-darker gradients on cards and surfaces
- **Borders**: Thin borders (1px) with primary accent colors
- **Shadows**: Minimal, soft shadows for depth
- **Icons**: Heroicons for consistency
- **No Hero Image**: Focus on clean, functional interface without large imagery

### Security Theme Elements
- Terminal-inspired color schemes
- Monospace fonts for technical authenticity
- Clean, matrix-like data presentation
- Subtle glitch effects on hover (very minimal)
- Lock icons and security badges throughout interface

### Accessibility & Polish
- High contrast ratios for all text
- Keyboard navigation support
- Screen reader friendly structure
- Consistent focus states with primary accent color
- Smooth transitions (200ms) between states

This design creates a professional, security-focused learning environment that respects both the academic context and the technical subject matter.