# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Structure

This is a **dual-project setup** with two main components:
1. **Frontend**: Sapling SSR application (root directory)
2. **CMS**: Sanity Studio (sanity/ directory)

## Common Development Commands

**Frontend (Sapling + Hono):**
```bash
# Development server (runs both CSS compilation and TypeScript watch mode)
npm run dev

# Production build and start
npm run build
npm run start

# Individual tasks
npm run dev:css      # CSS watch mode only
npm run dev:sapling  # TypeScript watch mode only
npm run build:css    # Build CSS only
npm run clean        # Clean build directory
```

**CMS (Sanity Studio):**
```bash
cd sanity/

# Development server for Sanity Studio
npm run dev

# Production build and deployment
npm run build
npm run deploy
npm run deploy-graphql  # Deploy GraphQL API
```

## Architecture Overview

**Frontend Stack:**
- **Sapling SSR framework** for server-side rendering
- **Hono** as the web framework
- **TypeScript** with JSX support (using Hono's JSX runtime)
- **TailwindCSS** for styling
- **Sapling Islands** for client-side interactivity

**CMS Stack:**
- **Sanity Studio** v4+ for content management
- Project ID: `i4rlbnq7`, Dataset: `production`
- **React** v19+ with styled-components
- ESLint and Prettier configured

### Key Architecture Patterns

**Server Structure (`src/index.tsx`):**
- Hono app with route definitions
- Static file serving (must be last route before 404)
- 404 handler using NotFoundLayout

**Component Architecture:**
- **Layouts**: Base layout components that wrap pages (`src/layouts/`)
- **Pages**: Route components that represent full pages (`src/pages/`)
- **Components**: Reusable UI components (`src/components/`)

**Sapling Islands Pattern:**
- Interactive components use `<sapling-island loading="visible">` wrapper
- Client-side JavaScript embedded via `<template dangerouslySetInnerHTML>` 
- Server-rendered with selective hydration for interactivity

**File Extensions and Imports:**
- All TypeScript files must use `.js` extensions in imports (e.g., `import Layout from "./layouts/Layout.js"`)
- This is required for NodeNext module resolution

**CSS Architecture:**
- TailwindCSS configured to scan `src/**/*.{js,ts,jsx,tsx}` and `static/**/*.{js,ts,jsx,tsx}`
- Dark mode support using `@dark:` prefix
- Typography plugin enabled
- Base styles in `src/styles/main.css`, output to `static/styles/main.css`

**Build Process:**
- TypeScript compilation outputs to `dist/`
- Static assets copied from `static/` to `dist/static/`
- CSS built separately and concurrently with TypeScript

## Development Notes

**Frontend:**
- Server runs on port 8080 by default
- Environment variable `ENV` controls development/production mode
- Static assets served from `./static` directory
- Islands enable client-side JavaScript while maintaining SSR benefits

**CMS:**
- Sanity Studio typically runs on port 3333 by default
- Schema definitions in `sanity/schemaTypes/` (currently empty)
- Prettier configured with single quotes, no semicolons, 100 char line width
- ESLint uses @sanity/eslint-config-studio

**Working with Both:**
- Run both projects simultaneously during development
- Frontend can connect to Sanity via client APIs (not yet implemented)
- Both projects have separate package.json and dependencies