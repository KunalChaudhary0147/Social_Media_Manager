# Social Media Manager

A lightweight, extensible dashboard for planning, generating, and scheduling social media content.

This repository contains a Vite + React + TypeScript app using Tailwind CSS and shadcn-ui components. It also includes Supabase integration and an edge function for AI-generated content.

**Live demo / screenshots:** Add a screenshot or deployment link here for best GitHub display.

--

## Quick links
- **Source:** This repository
- **Local dev:** `npm run dev`
- **Build:** `npm run build`

--

## Features
- Create and manage audiences and scheduled posts
- AI-assisted caption generation (see `supabase/functions/ai-generate`)
- Post scheduling and calendar view
- Modern UI components via shadcn-ui + Tailwind
- Supabase auth and storage integration

--

## Tech stack
- **Framework:** Vite + React + TypeScript
- **Styling:** Tailwind CSS
- **UI primitives:** shadcn-ui
- **Backend / Auth:** Supabase
- **Edge functions:** Supabase Functions (server-side AI generation)

--

## Getting Started

Prerequisites
- Node.js 18+ or compatible (use nvm if needed)
- npm or pnpm

Clone and install

```bash
git clone <YOUR_GIT_URL>
cd Social\ Media\ Manager
npm install
```

Run development server

```bash
npm run dev
```

Build for production

```bash
npm run build
npm run preview
```

Tests

```bash
npm run test
```

--

## Environment & Supabase
- Copy `.env.example` (if present) or configure environment variables for Supabase.
- The Supabase client lives in `src/integrations/supabase/client.ts` and types in `src/integrations/supabase/types.ts`.
- Server-side function for AI generation is at `supabase/functions/ai-generate/index.ts`.

--

## Project structure (high level)
- `src/` — frontend source
	- `components/` — UI components and layout
	- `pages/` — route pages (Audience, Generator, Scheduler, Settings)
	- `integrations/` — Supabase client and types
	- `lib/` — utilities
- `supabase/` — Supabase config and edge functions

--

## Deployment
- This project can be deployed to Vercel, Netlify, or Supabase Hosting. For Supabase, follow their docs to deploy the functions and connect environment variables.

--

## Contributing
- Fork the repo and open a pull request with a clear description.
- Add or update tests for new features or bug fixes.

--

## License
- Add a license file (e.g., MIT) or update this section to reflect your chosen license.

--

## Contact
- Maintainer: Add your name and contact or link to your GitHub profile.

If you'd like, I can add a screenshot, badges, or a ready-to-use `.env.example` and `LICENSE` file next.
