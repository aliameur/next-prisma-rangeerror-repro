# Next.js + Prisma MSSQL Dev Crash Repro

This repository demonstrates a **dev-only crash** in the Next.js App Router when resolving a large Prisma MSSQL query inside a Server Component.

The same query works fine in:

- production (`next build && next start`)
- API routes
- standalone Node scripts
- synthetic large arrays in RSC dev

The issue only appears in the **dev App Router runtime** when Prisma returns ~10k MSSQL rows.

---

## Installation

```bash
pnpm install
```

## DB

```bash
docker compose up -d
```

## Prisma

```bash
pnpm prisma:generate
pnpm prisma:push
pnpm prisma:seed
```

## Reproduce the crash

Run dev:

```bash
pnpm dev
```

Open:

```
http://localhost:3000/mssql
```

Expected logs

```
prisma:query SELECT ... FROM [dbo].[Post] ...
[PAGE] len: 10000
RangeError: Maximum call stack size exceeded
at Map.has (<anonymous>)
at visitAsyncNode (app-page-turbo.runtime.dev.js:25:...)
at visitAsyncNode (...)
...
```

There will be many repeated visitAsyncNode frames, indicating infinite recursion in the dev runtime.

## Observations

- The crash happens after the Prisma query resolves but before any of the data is rendered.
- Same page works if the query is limited to fewer rows (for example take: 1000).
- A synthetic Promise that returns 10k plain JS objects of the same shape does not crash.
- The same Prisma MSSQL query in:
  - production (next build && next start)
  - an API route
  - a standalone Node script \
    **does not crash**.
