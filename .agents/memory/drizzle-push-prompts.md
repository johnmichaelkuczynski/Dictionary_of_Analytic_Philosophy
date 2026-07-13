---
name: Drizzle push prompts
description: How to handle drizzle-kit push interactive prompts in this environment
---

drizzle-kit push opens an interactive TUI selector when a change needs confirmation (e.g. adding a unique constraint to a non-empty table). Piping input (`printf "\n" | npx drizzle-kit push`) and `--force` do not get past it in this non-TTY shell.

**How to apply:** For safe additive changes (new columns, new tables, new constraints), run the equivalent DDL directly with `psql "$DATABASE_URL" -c "..."` using IF NOT EXISTS guards, then verify with `\d table`.
