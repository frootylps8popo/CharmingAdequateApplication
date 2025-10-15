# Design Guidelines: Elegant Birthday Tribute Website

## Design Approach

**Selected Approach:** Reference-Based with inspiration from premium photo storytelling platforms (Apple Photo Memories, VSCO, Artifact Uprising)

**Core Principles:**
- Timeless elegance over trendy effects
- Content-first design where photos and words are the heroes
- Intimate, personal atmosphere with warm, sophisticated palette
- Seamless, distraction-free browsing experience

## Color Palette

**Primary Colors (Light Mode):**
- Background Base: 40 8% 96% (soft warm white)
- Background Secondary: 38 12% 92% (light beige)
- Text Primary: 30 8% 20% (deep warm brown)
- Text Secondary: 35 6% 45% (muted brown-gray)

**Accent Colors:**
- Interactive Elements: 32 15% 35% (refined taupe-brown)
- Hover States: 28 18% 28% (darker warm brown)
- Borders/Dividers: 40 10% 85% (subtle beige-gray)

**Music Player/Controls:**
- Player Background: 38 20% 88% with backdrop blur
- Control Icons: 30 12% 30%

## Typography

**Font Families:**
- Headings: 'Playfair Display' (serif) - elegant, timeless
- Body Text: 'Inter' (sans-serif) - clean, readable
- Captions: 'Inter' with letter-spacing

**Type Scale:**
- Hero Title: text-5xl md:text-6xl, font-light
- Section Headers: text-2xl md:text-3xl, font-light
- Paragraph Text: text-base md:text-lg, leading-relaxed
- Photo Captions: text-sm, tracking-wide, uppercase

## Layout System

**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 24
- Consistent rhythm: p-8 md:p-12 for containers
- Generous breathing room: gap-12 md:gap-16 between sections
- Photo margins: 6-8 units for elegant framing

**Grid Structure:**
- Desktop: Two-column layout (60/40 split - photo dominant)
- Tablet: Stacked layout with full-width photos
- Mobile: Single column, natural flow

**Container Max-Widths:**
- Main content: max-w-7xl
- Paragraph blocks: max-w-prose for optimal reading

## Component Library

**Photo Slideshow:**
- Full-bleed image container with elegant aspect ratio (4:3 or 3:2)
- Smooth crossfade transitions (duration-700)
- Subtle shadow on photo frame: shadow-2xl with warm tint
- Navigation arrows: Minimalist, appearing on hover
- Slide indicators: Refined dots at bottom, warm beige active state

**Paragraph Cards:**
- Floating appearance with subtle shadow
- Generous padding: p-8 md:p-12
- Warm white background (38 12% 94%)
- Soft rounded corners: rounded-2xl
- Fade-in animation synced with photo transitions

**Music Player:**
- Fixed position, bottom-right corner
- Compact circular or pill-shaped design
- Glass morphism effect: backdrop-blur-lg with semi-transparent background
- Play/pause toggle with smooth icon transitions
- Volume controls (optional secondary interaction)
- Track title display in refined typography

**Navigation Controls:**
- Previous/Next buttons: Subtle, minimal design
- Hover effect: Gentle scale transform (hover:scale-110)
- Icons from Heroicons (outline style)
- Positioned at photo edges or below slideshow

**Progress Indicator:**
- Linear progress bar or fraction display (1/12)
- Positioned elegantly at top or bottom
- Warm beige fill with subtle animation

## Interactions & Animations

**Transitions:**
- Photo changes: Crossfade with 700ms duration
- Paragraph sync: Fade-in with 500ms delay after photo
- Music player: Slide-up on page load (300ms)

**Micro-interactions:**
- Button hover: Subtle scale and opacity changes
- Photo hover: Very subtle zoom (scale-105) on desktop
- Smooth scroll between sections if multi-page

**Animation Principles:**
- Ease-out timing for natural feel
- No aggressive or distracting movements
- Respect user motion preferences (prefers-reduced-motion)

## Images

**Hero Section:** Yes - Opening photo should be a prominent, meaningful image
- Full-width or large centered presentation
- Accompanied by elegant title overlay or side text
- Consider dad's favorite photo or significant moment

**Slideshow Images:** 
- 8-12 curated photos telling a story chronologically or thematically
- High-quality, well-lit images preferred
- Consistent aspect ratios for visual harmony
- Each paired with a heartfelt paragraph or memory

**Placeholder Guidance:**
- Use warm-toned placeholder images during development
- Aspect ratio: 4:3 landscape or 3:2 for photo storytelling

## Accessibility

- Ensure text contrast meets WCAG AA standards (4.5:1 minimum)
- Keyboard navigation for slideshow (arrow keys)
- Music player with clear play/pause states
- Focus indicators with warm brown outline
- Alt text for all photos describing the memory/moment