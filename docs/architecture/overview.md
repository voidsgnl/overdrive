# Architecture overview

OVERDRIVE is a CLI-first agent runtime. The terminal interface is a client of the runtime, not the owner of agent execution logic.

## Package responsibilities

- `protocol`: shared contracts and event types; no runtime dependencies.
- `core`: agent loop, context construction, lifecycle, permissions, and event dispatch.
- `providers`: model-provider adapters implementing protocol contracts.
- `tools`: discoverable capabilities exposed through a registry and executor.
- `agents`: named agent configurations, registry, and delegation.
- `storage`: persistence for sessions, history, tasks, settings, and workspaces.
- `mcp`: external MCP connectivity and adaptation into the tool system.
- `extensions`: third-party extension loading and lifecycle.
- `skills`: reusable instruction bundles.
- `workflows`: repeatable multi-step task orchestration.
- `apps/cli`: commands, TUI, and composition root.

## Dependency rules

1. Protocol types do not depend on implementation packages.
2. Core depends on contracts, not concrete providers or tool implementations.
3. Providers and tools implement shared contracts.
4. The CLI composes implementations at the application boundary.
5. Storage is accessed through repository interfaces.
6. Avoid circular dependencies.

## Execution flow

A user request is combined with workspace and session context. The model may return text or request tool calls. The runtime validates each call, checks its permission context, executes the registered tool, records the result, and continues until completion, cancellation, or an execution limit.

## First milestone

Implement one provider, a single-agent loop, filesystem and shell tools, persistent sessions, and an interactive TUI. Add delegation, MCP, extensions, and workflows after the base execution path is reliable.
