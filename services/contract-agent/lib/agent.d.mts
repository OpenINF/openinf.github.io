// Types for agent.mjs, which is plain JavaScript so Vercel can run it as is.

export declare const MAX_TURNS: number;

export interface AssistantMessage {
  role: 'assistant';
  content?: string | null;
  // biome-ignore lint/style/useNamingConvention: the chat-completions API's name
  tool_calls?: {
    id: string;
    type: 'function';
    function: { name: string; arguments: string };
  }[];
}

export interface RunEvent {
  type: 'attempt' | 'done';
  turn?: number;
  sent?: unknown;
  problems?: string[];
  accepted?: boolean;
  reply?: string;
}

export interface Contract {
  readonly rules: readonly { path: string }[];
  check(value: unknown): {
    ok: boolean;
    violations?: { message: string; received: unknown }[];
  };
  describe(): string[];
}

export declare function shown(value: unknown): string;

export declare function argumentSchema(
  rules: readonly { path: string }[]
): object;

export declare function instructions(
  name: string,
  rules: string[],
  tellRules: boolean
): string;

export declare function runAgent(options: {
  contract: Contract;
  name: string;
  task: string;
  tellRules: boolean;
  complete: (messages: object[], tools: object[]) => Promise<AssistantMessage>;
}): AsyncGenerator<RunEvent>;
