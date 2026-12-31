import type { ModelProvider, ModelRequest, ModelResponse } from "@overdrive/protocol";
export interface AgentLoopOptions { provider: ModelProvider; maxIterations: number; }
/** Initial model invocation boundary; tool orchestration follows in the next milestone. */
export async function requestModel(options: AgentLoopOptions, request: ModelRequest): Promise<ModelResponse> {
  return options.provider.generate(request);
}