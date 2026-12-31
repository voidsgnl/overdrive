export interface ModelDescriptor {
  id: string;
  name: string;
  providerId: string;
  contextWindow?: number;
}

export interface ModelMessage {
  role: "system" | "user" | "assistant" | "tool";
  content: string;
  toolCallId?: string;
}

export interface ModelRequest {
  model: string;
  messages: ModelMessage[];
  temperature?: number;
}

export interface ModelResponse {
  message: ModelMessage;
  finishReason: "stop" | "tool_calls" | "length" | "error";
}

export interface ModelProvider {
  readonly id: string;
  listModels(): Promise<ModelDescriptor[]>;
  generate(request: ModelRequest): Promise<ModelResponse>;
}
