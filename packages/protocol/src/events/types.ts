export type RuntimeEvent =
  | { type: "agent.started"; sessionId: string; agentId: string }
  | { type: "agent.completed"; sessionId: string; agentId: string }
  | { type: "tool.started"; sessionId: string; toolName: string; callId: string }
  | { type: "tool.completed"; sessionId: string; toolName: string; callId: string }
  | { type: "tool.failed"; sessionId: string; toolName: string; callId: string; error: string };
