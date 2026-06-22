# Neon Drip Forge

Marketing site for **Neon Drip** — a premium digital agency focused on high-converting landing pages, SaaS products, and web experiences.

Built with [TanStack Start](https://tanstack.com/start) and [Lovable](https://lovable.dev).

## Tech stack

- **Framework** — React 19, TanStack Start, TanStack Router, TanStack Query
- **Styling** — Tailwind CSS 4, Framer Motion
- **UI** — Radix UI primitives (shadcn/ui-style components)
- **Tooling** — Vite, TypeScript, ESLint, Prettier

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20+ (or [Bun](https://bun.sh/))

### Install

```bash
npm install
```

Or with Bun:

```bash
bun install
```

### Development

```bash
npm run dev
```

The dev server starts locally (default port is managed by the Lovable/Vite config).

### Production build

```bash
npm run build
npm run preview
```

## Scripts

| Command            | Description                          |
| ------------------ | ------------------------------------ |
| `npm run dev`      | Start the development server         |
| `npm run build`    | Create a production build            |
| `npm run build:dev`| Build in development mode            |
| `npm run preview`  | Preview the production build locally |
| `npm run lint`     | Run ESLint                           |
| `npm run format`   | Format code with Prettier            |

## Project structure

```
src/
├── components/
│   ├── site/          # Landing page sections (Nav, Hero, Services, etc.)
│   └── ui/            # Reusable UI components
├── routes/            # TanStack Router file-based routes
├── lib/               # Utilities and error handling
├── styles.css         # Global styles and design tokens
├── router.tsx         # Router configuration
└── server.ts          # SSR server entry
```

## License

Private — all rights reserved.
