# Install Emil Kowalski Skill: Make UI Motion Feel Right (Cross-Agent Guide)

Copy the `emil-design-eng/` folder into your coding agent's skills directory.

## 1. Google Antigravity

- **Project-scoped (recommended)**: place `emil-design-eng/` at `.agents/skills/emil-design-eng/` in your repository root (verified against Antigravity CLI 1.5.21 and built-in `agy-customizations/SKILL.md`).
- **Global (machine-wide)**: place `emil-design-eng/` at `~/.gemini/config/skills/emil-design-eng/` (documented in built-in `agy-customizations/SKILL.md`; machine-global reload not live-tested in this build).

## 2. Claude Code

- **Project-scoped**: place `emil-design-eng/` at `.claude/skills/emil-design-eng/` (docs: https://code.claude.com/docs/en/skills).
- **Global**: place `emil-design-eng/` at `~/.claude/skills/emil-design-eng/` (docs: https://code.claude.com/docs/en/skills).

## 3. OpenAI Codex / Cursor (Not Locally Live-Tested)

- **OpenAI Codex**: place `emil-design-eng/` at `.agents/skills/emil-design-eng/` (docs: https://developers.openai.com/codex/skills; not locally live-tested by this package).
- **Cursor**: reference `emil-design-eng/SKILL.md` from `.cursor/rules/` or `AGENTS.md` (not locally live-tested; confirm discovery path in Cursor docs: https://docs.cursor.com/context/rules).

## 4. Verify Installation (Read-Only)

Run `scripts/verify.sh` using the directory where you installed `emil-design-eng`:

```bash
# Antigravity / Codex project install:
bash .agents/skills/emil-design-eng/scripts/verify.sh

# Antigravity global install:
bash ~/.gemini/config/skills/emil-design-eng/scripts/verify.sh

# Claude Code project install:
bash .claude/skills/emil-design-eng/scripts/verify.sh

# Claude Code global install:
bash ~/.claude/skills/emil-design-eng/scripts/verify.sh
```
