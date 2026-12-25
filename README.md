# PixelOps

PixelOps is a SaaS platform for asynchronous image processing. Its planned workflow accepts image processing requests through an API, queues jobs for background workers, and stores image files in Amazon S3.

## Repository layout

| Workspace | Responsibility | Planned technology |
| --- | --- | --- |
| `apps/web` | Web interface for submitting image jobs and checking their status | Next.js, TypeScript |
| `apps/api` | HTTP API for image jobs, status, and billing | Express.js, TypeScript, Razorpay |
| `apps/worker` | Background image processing and object storage | BullMQ, Redis, Sharp, AWS S3, TypeScript |
| `packages/database` | PostgreSQL connection and pooling | PostgreSQL, Sequelize, TypeScript |
| `packages/shared` | Shared types and contracts used by the applications | TypeScript |

## Local development

Install Node.js 20.19 or later with npm and work from the repository root. Link the existing Neon project and deploy its PostgreSQL configuration.

```sh
npm i -g neon@latest
neon init -y --org-id org-green-morning-65254293 --project-id lively-cell-82522902 --branch production --services postgres
neon deploy
```

You can use `npx neon@latest` in place of `neon`. The API reads Neon’s pooled `DATABASE_URL` from the process environment, the root `.env`, or the root `.env.local`, in that order. Keep the URL in one of those locations because it contains database credentials. The API uses port `4000` by default.

```sh
npm install
npm run build
npm start
```

The API waits for a successful database connection before listening. Use a second terminal to check liveness and database readiness.

```sh
curl -i http://localhost:4000/api/v1/health
curl -i http://localhost:4000/api/v1/ready
```

Liveness returns HTTP 200 while the API is running. Readiness runs `SELECT 1` and returns HTTP 200 on success or HTTP 503 if the query fails.

Run the workspace type checks from the repository root.

```sh
npm run typecheck --workspace @pixelops/database
npm run typecheck --workspace @pixelops/api
```

The API builds the database workspace before its dev, build, and typecheck scripts. For watch mode, use `npm run dev --workspace @pixelops/api`.

See [AGENTS.md](AGENTS.md) for the development sequence and contribution guidelines.
