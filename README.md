# TriGardening

A Next.js frontend implementation of the TriGardening design — completed as a Frontend Developer intern task by @sihabarnab.  
This repository contains the Figma → Next.js conversion only (UI, components, and client-side interactions). No backend, authentication, or persistent storage is included.

Overview
TriGardening is a gardening app concept. This repository contains the pixel-focused frontend built from the Figma design. The goal of the internship task was to faithfully convert the visual design and interactions into a working Next.js app.

What I implemented (scope)
- Figma design translated into Next.js pages and components
- Responsive layouts and breakpoints to match design across devices
- Reusable UI components (buttons, cards, lists, headers, forms)
- Navigation and client-side routing
- Basic UI interactions and micro-animations from the design
- Image and asset integration (optimized for Next.js)
- Styling consistent with the Figma tokens (CSS Modules / Tailwind / project styling as in repo)

What’s intentionally not included
- Backend APIs or database integration
- User authentication / account management
- Server-side business logic or data persistence
- Production deployment configuration beyond default Next.js settings

Tech stack
- Next.js (app directory)
- React
- CSS (see project for exact setup: Tailwind / CSS Modules / global CSS)

Screenshots / Demo
Replace these with actual files or a live demo link:
- docs/screenshot-1.png
- docs/screenshot-2.png
Live demo: TODO (if you deploy)

Getting started

Requirements
- Node.js 18+
- npm, yarn, or pnpm

Install and run
git clone https://github.com/sihabarnab/TriGardening.git
cd TriGardening
npm install
npm run dev
Open http://localhost:3000

Build for production
npm run build
npm start

Project structure (high-level)
- app/ — Next.js app routes and pages
- components/ — reusable UI components converted from Figma
- public/ — static assets and images exported from Figma
- styles/ — project styling and design tokens
- docs/ — optional screenshots and design notes

Notes for maintainers
- The UI closely follows the Figma design. For future work you can:
  - Hook components to a backend API or local mock data
  - Add state management if needed (Redux / Zustand / Context)
  - Add tests and Storybook for components
  - Add deployment configuration and CI badges
- Add a .env.example if you wire up APIs later.

Credits
- Figma design provided (source file)—credit the designer in the project when available.
- Implemented by @sihabarnab (Frontend Developer intern task)

License
Add your LICENSE file if needed. Example: MIT.

Contact
Maintainer: @sihabarnab  
Repo: https://github.com/sihabarnab/TriGardening

---