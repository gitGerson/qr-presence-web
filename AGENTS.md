# Repository Guidelines

## Product Concept & Purpose

Use `prd.md` as the source of truth for scope, flows, fields, and acceptance criteria. This portfolio QR attendance SPA lets participants register and download a unique QR code, while operators scan it and view attendance backed by Google Sheets. Prioritize a mobile-friendly demo and the complete QR workflow.

The MVP routes are `/`, `/scan` for registration and scanning, and `/presence` for attendance and registered users. Authentication, multiple events, QR expiration, exports, dashboards, and local databases are out of scope.

## Project Structure & Module Organization

This repository uses Next.js 16 App Router, React 19, strict TypeScript, and Tailwind CSS 4.

- `app/`: routes, layouts, page components, and global styles.
- `public/`: static assets served from the site root.
- `prd.md`: authoritative product requirements.

Keep route code nearby. Place reusable UI in `components/`, Sheets access in `lib/`, and domain types in `types/`. Choose Route Handlers or Server Actions consistently.

## Architecture & Security

Google Sheets is the MVP storage. Preserve the PRD's `RegisteredUsers` and `Presences` schemas. Keep credentials and Sheets operations server-side. Never prefix secrets with `NEXT_PUBLIC_` or commit `.env.local`. Validate names and QR payloads server-side. Every deliberate scan may append a presence row; the camera must stop after one result and require an explicit restart.

## Build, Test, and Development Commands

- `npm install`: install the locked dependencies from `package-lock.json`.
- `npm run dev`: start development at `http://localhost:3000`.
- `npm run lint`: run the Next.js Core Web Vitals and TypeScript ESLint rules.
- `npm run build`: catch type/rendering errors and create a production build.
- `npm run start`: serve the completed production build.

## Coding Style & Naming Conventions

Use two-space indentation, semicolons, and double quotes. Use `PascalCase` components, `camelCase` functions/variables, and lowercase route folders. Prefer Server Components; use `"use client"` only for camera access, state, or browser events. Separate UI, domain logic, and service access.

## Testing Guidelines

Vitest is configured for unit and API integration tests. Run `npm run test`, lint, and build, then manually verify QR download, repeated/invalid scans, Sheets failures, camera denial, and mobile layouts. Name tests `*.test.ts(x)`.

## Commit & Pull Request Guidelines

Use imperative commits such as `Stop camera after each scan`. Pull requests must reference the PRD section, explain changes, list verification, and include UI screenshots.

## Agent-Specific Instructions

Plan before editing: understand the problem, map affected routes, Sheets schemas, and user flows, then code. Read the relevant guide under `node_modules/next/dist/docs/` before changing Next.js APIs or structure; this version contains breaking changes.
