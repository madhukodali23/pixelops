# PixelOps

PixelOps is a SaaS platform for asynchronous image processing. Its planned workflow accepts image processing requests through an API, queues jobs for background workers, and stores image files in Amazon S3.

## Repository layout

| Workspace | Responsibility | Planned technology |
| --- | --- | --- |
| `apps/web` | Web interface for submitting image jobs and checking their status | Next.js, TypeScript |
| `apps/api` | HTTP API for image jobs, status, and billing | Express.js, TypeScript, Razorpay |
| `apps/worker` | Background image processing and object storage | BullMQ, Redis, Sharp, AWS S3, TypeScript |
| `packages/database` | Database models, migrations, and connection setup | PostgreSQL, Sequelize, TypeScript |
| `packages/shared` | Shared types and contracts used by the applications | TypeScript |

## Local development

The repository currently contains the npm workspace scaffold. From the repository root, use npm to list the workspaces without installing dependencies.

```sh
npm pkg get name --workspaces
```

See [AGENTS.md](AGENTS.md) for the development sequence and contribution guidelines.
