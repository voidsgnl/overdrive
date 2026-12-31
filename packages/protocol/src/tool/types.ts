export interface ToolContext {
  sessionId: string;
  workspacePath: string;
  signal?: AbortSignal;
}

export interface ToolDefinition<TInput = unknown> {
  name: string;
  description: string;
  inputSchema: unknown;
  execute(input: TInput, context: ToolContext): Promise<ToolResult>;
}

export interface ToolResult {
  content: string;
  isError?: boolean;
  metadata?: Record<string, unknown>;
}
