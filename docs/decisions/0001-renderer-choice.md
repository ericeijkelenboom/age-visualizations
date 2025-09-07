# ADR 0001 — 3D Renderer Choice

- Status: Proposed
- Context: Render up to ~120k day-dots interactively; need good developer ergonomics.
- Decision: Prefer Three.js instanced meshes for CubeViz; revisit if bundle size or constraints require CSS 3D.
- Consequences: Adds dependency; gains mature abstractions, tooling, and examples. Allows LOD, frustum culling, and export via canvas.
- Alternatives: Raw WebGL (more boilerplate), CSS 3D (limited performance for many nodes), Canvas 2D (harder 3D effects).
