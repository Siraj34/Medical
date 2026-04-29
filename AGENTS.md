<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Setup
- MongoDB required: set `MONGODB_URI` in `.env.local` (local or Atlas)
- NextAuth: configure `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXTAUTH_SECRET` in `.env.local` (see file for template)

## Structure
- App Router: routes in `src/app/`, no `pages/` directory
- `@/*` path alias → `src/*` (per `tsconfig.json`)
- Mongoose models: `src/models/`, DB connection: `src/lib/mongodb.ts`
