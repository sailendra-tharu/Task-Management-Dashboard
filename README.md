# TaskFlow Task Management Dashboard

A responsive task management dashboard built with React, TypeScript, Vite, TanStack Query/Table, React Hook Form, Zod, Tailwind CSS, shadcn-style components, and Framer Motion.

## Features

- Create, edit and delete tasks
- Search task titles with debounced input
- Filter by status and priority
- Sort by due date, created date, priority or title
- Client-side pagination
- Loading skeletons, empty states, API errors and success notifications
- Form validation and API error feedback
- Responsive and animated UI
- React Suspense and application Error Boundary

## Prerequisites

- Node.js 20+
- pnpm 10+

## Setup

```bash
pnpm install
cp .env.example .env
```

Set `VITE_TASKS_API_URL` in `.env`:

```dotenv
VITE_TASKS_API_URL=http://localhost:3001
```

## Run locally

Start the JSON Server API:

```bash
pnpm server
```

Start the frontend in another terminal:

```bash
pnpm dev
```

The frontend uses Vite's default port, usually `http://localhost:5173`, and the API uses port `3001`.

## Verification

```bash
pnpm test
pnpm lint
pnpm build
```

## Project structure

- `src/api` — API requests
- `src/hooks` — TanStack Query hooks
- `src/components` — reusable UI and feature components
- `src/page` — dashboard, table and columns
- `src/schema` — Zod form schemas
- `backend/db.json` — local JSON Server database

## Deployment

Deploy the frontend with a Vite-compatible host and set `VITE_TASKS_API_URL` to the deployed JSON Server URL. The backend package in `backend/` starts JSON Server using the `PORT` environment variable.
