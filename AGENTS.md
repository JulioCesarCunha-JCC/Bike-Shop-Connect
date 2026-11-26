# AGENTS.md

Instructions for AI coding agents working on Bike Shop Connect (Claude, Copilot, Cursor, Codex and others).

Before changing anything, read the files in `ai_docs/`:

1. `ai_docs/PROJECT.md`
2. `ai_docs/BUSINESS_RULES.md`
3. `ai_docs/ROADMAP.md`
4. `ai_docs/CODING_STANDARDS.md`

## Mandatory coding standards

Full details and examples: `ai_docs/CODING_STANDARDS.md`. Skill files: `.claude/skills/`.

1. **Indentation:** spaces only. If a block opener has `n` spaces before it, its content has `n + 2` and its closer has `n + 1` (top-level opener at column 1, content at column 3, closer at column 2). Every block opener and closer is on its own line.
2. **Variable names:** English, all lowercase, separated by underscores (`snake_case`), and extremely clear (include the unit when relevant). Names required by a framework keep the required form.
3. **File header:** every source file starts with the team header comment (author, maintenance, email, season, team, competition, modality, description, version dictionary and version history). When you change a file, add a new version entry.

## Other rules

- Do not implement roadmap features without explicit approval.
- Do not introduce new infrastructure without a concrete requirement.
- Use the design tokens from `ai_docs/BRAND.md`, never hardcoded colors.
- Ask or document uncertainty instead of inventing business rules.
