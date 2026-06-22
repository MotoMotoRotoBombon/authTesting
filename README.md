# Platform Audit Exercise

You have inherited DocuShelf, a small full-stack document service. It works in
development and its existing tests pass, but the team has received reports of
data exposure, intermittent failures, and degraded performance under load.

## Your assignment

You have **90 minutes**. Audit the entire repository, prioritize the highest-risk
issues, and make minimal fixes without changing the documented API contract.

Evaluate the system across:

- security
- performance and scalability
- reliability
- developer tooling
- testing

For every issue you fix, add a concise entry to `AUDIT.md` covering severity,
trigger or exploit, root cause, fix, and compatibility considerations. Use one
atomic Git commit per issue.

## API contract

All `/api` routes require `Authorization: Bearer <token>`. A token represents a
user with an `id` and `role`. Existing clients use tokens produced by
`packages/auth/src/token.ts`.

- `GET /health` returns service status.
- `GET /api/documents?q=<text>` lists documents visible to the current user.
- `GET /api/documents/:id` returns one document with its comments.
- `POST /api/documents/:id/share` grants another user access. Body: `{ "userId": "..." }`.
- `GET /api/metrics` returns request counters for administrators.

## Commands

```bash
pnpm install
pnpm test
pnpm typecheck
pnpm dev
```

The API listens on `http://localhost:3000`; run `pnpm --filter @acme/web dev`
in a second terminal for the UI at `http://localhost:5173`.

## Rules

- Preserve the API response shapes unless a security fix requires rejection.
- Do not replace the architecture or database abstraction.
- Add focused tests for changed behavior.
- Record worthwhile findings you cannot finish in `AUDIT.md`.
