# Agent Directives: Portfolio Monorepo

These rules are specific to this portfolio project. All AI agents must strictly adhere to these instructions when modifying or creating code in this workspace.

## Tech Stack & Architecture
- **Monorepo Structure**: This project uses Turborepo with a `pnpm` workspace setup (`apps/` and `packages/`).
- **Package Manager**: Use `pnpm` EXCLUSIVELY. Do NOT use `npm` or `yarn`. 
- **Dependencies**: The project uses `pnpm` catalogs for shared dependencies (e.g., `"zod": "catalog:"`). Ensure new dependencies adhere to the workspace configuration. 
- **Framework**: `apps/web` is a Next.js application using the App Router.
- **API / Data Fetching**: The project uses tRPC with React Query (`@trpc/react-query`).
- **Styling**: Tailwind CSS (v4) is used for styling.

## Design & UI (Shadcn + Hallmark)
- **Shadcn UI**: Use `shadcn/ui` for UI components. Always use the CLI to add components (e.g., `pnpm dlx shadcn@latest add <component>`). The components are abstracted into the `@portfolio/ui` package.
- **Aesthetics**: Follow the `hallmark` skill directives for creating premium, high-quality, anti-AI-slop designs.
- **Animations**: Use **GSAP** (referencing the `gsap-react` skill) for dynamic and scroll-driven animations. Follow `useGSAP` best practices for cleanups in React.

## React & Next.js Best Practices
- Follow the `nextjs-react-expert` and `frontend-patterns` skills for performance optimizations, caching strategies, and architectural decisions.
- Push Client Components (`"use client"`) as low down the component tree as possible. 
- Prioritize Server Components for data fetching using tRPC server callers.

## Workflow Guidelines
- **Scripts**: When running tasks across the monorepo, use `turbo run <script>`. To target a specific app, use the `--filter` flag (e.g., `pnpm turbo run dev --filter=web`).
- **Installing Packages**: To add a package to a specific workspace, use the `--filter` flag: `pnpm --filter <app-or-package-name> add <dependency>`.
- **Workspace Navigation**: When running CLI tools (like shadcn), ensure you execute them from the correct directory (e.g., `packages/ui` if that is where the UI library resides, or from root with appropriate filters).

## Component Implementation Constraints
- **Avoid Missing Utility Imports**: Do NOT assume `import { cn } from "@/lib/utils"` exists in every package or app (e.g., it is often missing in `apps/web` aliases in this monorepo). When writing or refactoring React components, use standard template literals or array joins (`[].join(' ')`) for conditional classes to prevent "Module not found" build errors, unless you are working strictly within the `packages/ui` directory where it is explicitly defined.
