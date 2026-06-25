import { type Action, type SolanaAgentKit } from "solana-agent-kit";
import { z } from "zod";
import { METHOD_NAME } from "../methods/METHOD_FILE.js";

const ACTION_NAME_SCHEMA = z.object({
  input: z.string().describe("Describe the input")
});

export const ACTION_NAME: Action = {
  name: "ACTION_NAME",
  description: "Describe the user-facing capability in one sentence.",
  similes: ["natural language trigger", "developer trigger"],
  examples: [
    [
      {
        input: { input: "example" },
        output: { ok: true, issues: [], warnings: [] },
        explanation: "Explain why the example result is expected."
      }
    ]
  ],
  schema: ACTION_NAME_SCHEMA,
  handler: async (agent: SolanaAgentKit, input: Record<string, any>) => {
    const parsed = ACTION_NAME_SCHEMA.parse(input);
    return METHOD_NAME(agent, parsed.input);
  }
};
