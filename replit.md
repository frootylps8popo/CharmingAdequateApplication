# Birthday Tribute Website

## Overview

A beautiful, interactive birthday tribute website featuring an elegant photo slideshow with heartfelt messages. The application presents photos side-by-side with personalized paragraphs, smooth crossfade transitions, optional background music, and keyboard navigation. Built with React, TypeScript, and modern web technologies, it provides a sophisticated user experience with a warm beige and white color palette designed for celebrating special occasions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- Single-page application (SPA) architecture with `/` as the main route

**UI Component System**
- Radix UI primitives for accessible, unstyled base components
- shadcn/ui design system with customized "new-york" style preset
- Tailwind CSS for utility-first styling with custom HSL color variables
- Framer Motion for smooth animations and transitions (slideshow crossfades)
- Custom component aliases configured via TypeScript path mapping (`@/components`, `@/lib`, etc.)

**State Management**
- React hooks (useState, useEffect, useRef) for local component state
- TanStack Query (React Query) for server state management (configured but not actively used)
- No global state management - application is content-focused with minimal interactivity

**Design System**
- Custom color palette using HSL values for light mode (warm beiges, browns)
- Sophisticated typography scale with Playfair Display (serif) for headings and Inter (sans-serif) for body text
- Consistent spacing system using Tailwind's 4px-based scale
- Glass-morphism effects for music player controls using backdrop blur
- Responsive design with mobile-first approach

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- Minimal backend - primarily serves static assets and the React SPA
- Development mode includes Vite middleware for HMR
- Production mode serves pre-built static files from `dist/public`

**Storage Layer**
- Currently uses in-memory storage (MemStorage class) with no active persistence
- Storage interface defined but unused - application is fully static/client-side
- All slide content and music tracks are hardcoded in the frontend component

**Build & Deployment**
- ESBuild bundles the Express server for production
- Vite builds the React client into static assets
- Separate `dev`, `build`, and `start` scripts for development and production workflows

### Data Architecture

**Content Model**
- Slides: Each slide contains id, imageUrl, title, paragraph, and optional caption
- Music Tracks: Each track has id, title, artist, and url
- Schema validation using Zod for type safety
- Content is defined directly in React components (no database or CMS)

**Asset Management**
- Images stored in `attached_assets/stock_images` directory
- Music files expected in `public/music` directory
- Static assets resolved via Vite aliases (`@assets`)

### External Dependencies

**UI Component Libraries**
- @radix-ui/* - 20+ accessible component primitives (Dialog, Popover, Accordion, etc.)
- framer-motion - Animation library for smooth transitions
- embla-carousel-react - Carousel functionality (imported but not actively used)
- lucide-react - Icon library for UI elements
- class-variance-authority (CVA) - Variant-based component styling
- tailwind-merge & clsx - Utility class merging

**Form & Data Handling**
- react-hook-form - Form state management (imported but not actively used)
- @hookform/resolvers - Validation resolvers
- zod - Schema validation and TypeScript type inference
- drizzle-zod - Zod schema generation for Drizzle ORM

**Database & ORM** (Configured but not actively used)
- drizzle-orm - TypeScript ORM
- @neondatabase/serverless - Neon PostgreSQL serverless driver
- drizzle-kit - Database migration toolkit
- connect-pg-simple - PostgreSQL session store for Express

**Development Tools**
- @replit/vite-plugin-runtime-error-modal - Development error overlay
- @replit/vite-plugin-cartographer - Replit-specific tooling
- @replit/vite-plugin-dev-banner - Development banner
- tsx - TypeScript execution for development server

**Routing & State**
- wouter - Lightweight routing (2 routes: home and 404)
- @tanstack/react-query - Server state management (configured with custom fetch utilities)

**Styling**
- tailwindcss - Utility-first CSS framework
- autoprefixer - PostCSS plugin for vendor prefixes
- Custom design tokens defined in CSS variables (HSL color system)

**Date & Time**
- date-fns - Date utility library (imported but not actively used)

**Utilities**
- nanoid - Unique ID generation
- @jridgewell/trace-mapping - Source map utilities