# Sahanbyte Technologies

> **Beyond Code. Beyond Limits.** — *Engineering What's Next.*

Official website, portfolio, lead generation platform, and modular backend API for **Sahanbyte Technologies**.

## Architecture (Monorepo — `pnpm` + Turborepo)

```text
├── apps/
│   ├── web/              # Next.js + TypeScript + Tailwind CSS + Framer Motion (Public site + /admin)
│   └── api/              # NestJS + TypeScript + REST API (/api/v1) + Swagger (/api/docs)
├── packages/
│   ├── shared/           # Shared TypeScript types, enums, and brand constants
│   ├── validation/       # Shared Zod validation schemas
│   ├── config/           # Shared base tsconfig
│   └── eslint-config/    # Shared ESLint config
├── infrastructure/
│   └── docker/           # API Dockerfile
├── docs/                 # Architecture, database, API, deployment, and business docs
└── .github/workflows/    # CI/CD workflows
```

## Brand Colors

- **Obsidian:** `#171D19`
- **Volt Lime:** `#D5F16A`
- **Terracotta:** `#E27B59`

## Quick Start

```bash
# Install dependencies
pnpm install

# Copy env template
cp .env.example .env

# Run frontend and backend together
pnpm dev

# Or run individually
pnpm dev:web   # http://localhost:3000
pnpm dev:api   # http://localhost:4000/api/v1 (Swagger: /api/docs)
```

## Database & Auth Setup (Supabase + Prisma 8)

1. Create a Supabase project and fill `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `DATABASE_URL` in `.env` (never expose service role keys to `NEXT_PUBLIC_*`).
2. Review `apps/api/prisma/contract.prisma` and apply `apps/api/prisma/rls-policies.sql` in the Supabase SQL Editor.
3. Configure public buckets (`branding`, `projects`, `services`, `team`, `blog`) and private bucket (`documents`).
