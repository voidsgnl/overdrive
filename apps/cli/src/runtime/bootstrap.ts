/**
 * Composition root for the CLI application.
 * Provider, storage, tool, and agent services will be assembled here.
 */
export interface RuntimeServices {
  readonly initialized: boolean;
}

export async function bootstrap(): Promise<RuntimeServices> {
  return { initialized: true };
}
