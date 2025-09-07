# Repository Guidelines

These guidelines help contributors work consistently across age-visualizations. Keep changes small, focused, and well‑tested.

## Project Structure & Module Organization
- `src/` – source for visualizations and utilities (e.g., `src/charts/BarChart.ts`, `src/utils/scale.ts`).
- `public/` – static assets and demo pages (e.g., `public/index.html`).
- `data/` – small, versionable sample datasets (`.csv`, `.json`); avoid large files.
- `tests/` – unit and integration tests mirroring `src/` (e.g., `tests/charts/BarChart.test.ts`).
- `scripts/` – build, data prep, or release helpers.
- `docs/` – usage notes and architecture diagrams.

## Build, Test, and Development Commands
- `npm install` – install Node dependencies.
- `npm run dev` – start local dev server with hot reload.
- `npm run build` – produce optimized bundles to `dist/`.
- `npm test` – run test suite once; add `-- --watch` to watch.
- `npm run lint` / `npm run format` – check and fix style issues.
If Python notebooks are used: `pip install -r requirements.txt` and `pytest` under `tests/`.

## Coding Style & Naming Conventions
- TypeScript preferred for `src/`; 2‑space indent; no semicolons optional but be consistent.
- File names: `PascalCase` for components/charts, `camelCase` for helpers, `kebab-case` for assets.
- Enforce with ESLint + Prettier; don’t disable rules without rationale.
- Keep modules small; export pure functions where possible.

## Testing Guidelines
- Framework: Jest/Vitest for TS; Pytest for Python.
- Naming: colocate under `tests/` mirroring `src/` (`*.test.ts`, `test_*.py`).
- Aim for ≥80% coverage on core logic; mock external I/O and random data.
- Add snapshot tests for SVG/DOM output where stable.

## Commit & Pull Request Guidelines
- Use Conventional Commits (e.g., `feat(charts): add age pyramid`).
- PRs include: clear description, before/after screenshots or GIFs for visuals, linked issues, and test coverage notes.
- Keep PRs under ~400 LOC; split if larger.

## Security & Configuration Tips
- Do not commit secrets; use `.env.local` and include `.env.example`.
- Keep sample datasets small (<10MB); consider Git LFS for larger artifacts.
- Validate and sanitize external data before rendering.

## Agent‑Specific Instructions
- The scope of this AGENTS.md is the entire repository.
- Follow structure, style, and testing rules above for any files you touch.
