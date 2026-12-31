# Contributing

## Setup

Install Bun, clone the repository, and run `bun install`.

## Guidelines

- Keep package responsibilities explicit.
- Prefer shared contracts from `@overdrive/protocol`.
- Avoid circular dependencies.
- Add tests for behavior.
- Never commit credentials, local databases, or generated output.
- Keep tool execution observable and return structured results.

Run `bun run check` before submitting changes.
