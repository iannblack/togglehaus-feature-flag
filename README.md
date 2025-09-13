# togglehaus
Feature Flags Service — Next.js + Fastify + Prisma + PostgreSQL + Zod + JWT + OpenAPI.

## Dev
1) `docker compose up -d`  (Postgres)
2) API: `cd api && cp .env.example .env && npm i && npm run db:push && npm run db:seed && npm run dev`
3) Web: `cd web && cp .env.local.example .env.local && npm i && npm run dev`

- API: http://localhost:4000  • Swagger: http://localhost:4000/docs
- Web: http://localhost:3000

> The create endpoint uses a header `Authorization: Bearer dev` (demo). Change JWT and add real auth as needed.
