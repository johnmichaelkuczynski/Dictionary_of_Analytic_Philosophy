---
name: Deployment run command needs NODE_ENV=production
description: Why the published site crashed with "Internal Server Error" and how to configure the run command
---

The server (`server/index.ts`) branches on Express env: development → Vite middleware (serves `/src/main.tsx` from source), otherwise → static files from `dist/public`. If the deployment run command is just `node dist/index.js` without `NODE_ENV=production`, the built server starts in dev mode, fails to load source files that don't exist in the production bundle, and exits 1 on every request — the live site shows "Internal Server Error".

**Why:** Express defaults env to "development" when NODE_ENV is unset; Replit deployments do not set it automatically for custom run commands.

**How to apply:** Deployment run command must be `["sh", "-c", "NODE_ENV=production node dist/index.js"]` with build `["npm", "run", "build"]`. Smoke-test locally by stopping the dev workflow (prod bundle hardcodes port 5000, ignores PORT) and running with NODE_ENV=production.
