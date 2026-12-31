# OVERDRIVE

**The extensible CLI interface for AI agents.**

OVERDRIVE is a model-independent command-line environment for running AI agents, connecting providers, executing tools, managing workspaces, and automating development tasks.

## Status

Early development. This repository establishes the monorepo architecture and package boundaries. The first milestone is a working single-agent runtime with a real model provider, filesystem and shell tools, persistent sessions, and an interactive TUI.

## Packages

- `apps/cli` — interactive terminal interface and command-line entry point.
- `packages/protocol` — shared contracts, schemas, events, and errors.
- `packages/core` — agent loop, context, permissions, and runtime lifecycle.
- `packages/agents` — agent definitions, registry, and delegation.
- `packages/providers` — hosted and local model adapters.
- `packages/tools` — filesystem, shell, Git, browser, process, and system tools.
- `packages/storage` — SQLite persistence, sessions, history, and workspaces.
- `packages/mcp` — Model Context Protocol integrations.
- `packages/extensions` — third-party extension loading.
- `packages/skills` — reusable agent instructions.
- `packages/workflows` — repeatable multi-step task execution.

See [architecture overview](docs/architecture/overview.md).

## Development

Requirements: Node.js 20 or newer and npm.

Install dependencies and start the CLI:

```bash
npm install
npm run dev
```

Run validation:

```bash
npm run check
```

Other useful commands:

```bash
npm run typecheck
npm test
npm run lint
npm run format
```

The initial scaffold is intentionally minimal. Implementations will be added incrementally as package contracts stabilize.

## Principles

1. Model-independent and provider-agnostic.
2. Runtime logic separated from the CLI.
3. Typed, discoverable, independently testable tools.
4. Observable execution through structured events.
5. Persistent sessions and workspace-aware context.
6. Explicit package boundaries and no circular dependencies.

## License

MIT.
