# Shi Yun Foo — Portfolio Landing Page

Personal landing page showcasing live digital applications, data platforms, and educational media channels by **Shi Yun Foo** (Digital & AI Value Stream · Life Sciences Digital & AI Consultant).

## Adding a New Project

All projects are managed in a single typed file: [`src/data/projects.ts`](./src/data/projects.ts).

To add a new project:

1. Open `src/data/projects.ts`.
2. Append a new entry to the `PROJECTS` array with:
   - `tier`: `'flagship'` (featured showcase) or `'experiment'` (sandbox section)
   - `category`: `'Data & Analytics' | 'Geospatial' | 'Media & Education' | 'Consumer Utility'`
   - `liveUrl`: live app or channel URL
   - `highlights`: 2–3 concise bullet points
   - `visual`: `'generic'` (or add a custom preview card in `src/components/ProjectVisual.tsx`)
3. Rebuild and redeploy.

## Local Development

```bash
bun install
bun run dev
```

## Production Build & Start

```bash
bun run build
npm start
```
