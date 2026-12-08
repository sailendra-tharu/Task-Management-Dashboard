# Task Management Dashboard

A responsive task dashboard built for the Frontend Developer Technical Assessment. It supports viewing, searching, filtering, sorting, creating, editing, and deleting tasks.

## Tech stack

- React 19, TypeScript, Vite, and Tailwind CSS
- TanStack Query for server state and cache invalidation
- TanStack Table for pagination
- React Hook Form and Zod for validated task forms
- JSON Server as the local mock REST API
- shadcn-style reusable UI components and Lucide icons

## Run locally

1. `pnpm install`
2. `cp .env.example .env`
3. Start the mock API in one terminal: `pnpm server`
4. Start the app in another terminal: `pnpm dev`

Vite normally serves the app at `http://localhost:5173`; JSON Server runs at `http://localhost:3001`.

## Commands

```bash
pnpm dev       # start Vite
pnpm server    # start JSON Server on port 3001
pnpm build     # type-check and build production assets
pnpm lint      # run ESLint
```

## Implementation decisions

- API calls live in `src/api`; TanStack Query hooks handle querying, mutations, and cache invalidation.
- Filtering and sorting are memoized from the queried task list; TanStack Table handles pagination.
- Search uses a 400 ms debounce. Throttling is intentionally not used: search should use the final typed value, and the app has no high-frequency event that needs rate limiting.
- React Hook Form, Zod, and the shared `ControlledField` component provide consistent validation and accessible messages.
- The app handles skeleton loading, empty, request-error, mutation-error, and unexpected render-error states.

## Submission links

- Repository: https://github.com/sailendra-tharu/Task-Management-Dashboard
- Live deployment: add the deployed application URL here before submission.
