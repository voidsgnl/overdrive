import type { ToolDefinition } from "@overdrive/protocol";
export class ToolRegistry {
  readonly #tools = new Map<string, ToolDefinition<any>>();
  register(tool: ToolDefinition<any>): void {
    if (this.#tools.has(tool.name)) throw new Error(`Tool already registered: ${tool.name}`);
    this.#tools.set(tool.name, tool);
  }
  get(name: string): ToolDefinition<any> | undefined { return this.#tools.get(name); }
  list(): ToolDefinition<any>[] { return [...this.#tools.values()]; }
}