export type AgentRole = "general" | "coding" | "research" | "custom";

export interface AgentDefinition {
  id: string;
  name: string;
  role: AgentRole;
  instructions: string;
  providerId: string;
  modelId: string;
  toolIds: string[];
}
