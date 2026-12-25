# PixelOps development instructions

Work in small, verifiable increments. Limit each change to the requested milestone and verify it through the affected workspace before starting the next one.

## Development sequence

1. Maintain the npm workspace structure. The initial scaffold consists of the root configuration and private workspace manifests.
2. When application setup is requested, initialize the relevant workspace with TypeScript and its planned framework. Install only the dependencies required for that milestone.
3. Add PostgreSQL and Sequelize configuration, migrations, and models in `packages/database`. Place cross-workspace types and contracts in `packages/shared` as they gain consumers.
4. Add the Express API and the Redis-backed BullMQ job flow in small, testable steps.
5. Add Sharp processing and S3 storage to the worker, then connect the Next.js interface to the verified job flow.
6. Add Razorpay billing as a dedicated milestone and verify the payment and webhook flows before relying on them.

## Working conventions

- Run npm workspace commands from the repository root. Scope app-specific dependencies and commands to the workspace that uses them.
- Keep runtime configuration in environment variables. Put only placeholder values in tracked `.env.example` files.
- Run the checks available for the changed workspace and report any verification gaps.
- Commit or push only with explicit user approval.
