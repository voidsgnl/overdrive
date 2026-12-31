import type { ModelProvider } from "@overdrive/protocol";
export class ProviderRegistry {
  readonly #providers = new Map<string, ModelProvider>();
  register(provider: ModelProvider): void { this.#providers.set(provider.id, provider); }
  get(id: string): ModelProvider | undefined { return this.#providers.get(id); }
  list(): ModelProvider[] { return [...this.#providers.values()]; }
}