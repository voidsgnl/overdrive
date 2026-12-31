import type { AgentDefinition } from "@overdrive/protocol";
export class AgentRegistry {
  readonly #agents = new Map<string, AgentDefinition>();
  register(agent: AgentDefinition): void {
    if (this.#agents.has(agent.id)) throw new Error(`Agent already registered: ${agent.id}`);
    this.#agents.set(agent.id, agent);
  }
  get(id: string): AgentDefinition | undefined { return this.#agents.get(id); }
  list(): AgentDefinition[] { return [...this.#agents.values()]; }
}