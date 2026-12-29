# Shi Yun Foo — Portfolio Landing Page

Personal landing page for **Shi Yun Foo** (Life Sciences Digital & AI Consultant · Operations, Quality Validation C&Q, CSV, Enterprise Digital Systems & Industry 4.0), showcasing career progression, cross-functional GMP capabilities, and ongoing personal projects.

## Adding a New Project

All ongoing personal projects are managed in [`src/data/projects.ts`](./src/data/projects.ts).

To add a new project:

1. Open `src/data/projects.ts`.
2. Append a new entry to the `PROJECTS` array with:
   - `category`: `'Biopharma & Industry 4.0' | 'Data & Analytics' | 'Geospatial' | 'Media & Education'`
   - `liveUrl`: live application or channel URL
   - `highlights`: 2–3 concise bullet points
   - `visual`: `'generic'` (or add a custom preview frame in `src/components/ProjectVisual.tsx`)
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
