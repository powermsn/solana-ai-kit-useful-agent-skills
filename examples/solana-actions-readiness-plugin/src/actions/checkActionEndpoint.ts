import { type Action, type SolanaAgentKit } from "solana-agent-kit";
import { z } from "zod";
import { checkActionEndpoint } from "../methods/checkActionEndpoint.js";

const checkActionEndpointSchema = z.object({
  endpointUrl: z
    .string()
    .url()
    .describe("The public Solana Actions endpoint URL to inspect")
});

export const CHECK_SOLANA_ACTION_ENDPOINT: Action = {
  name: "CHECK_SOLANA_ACTION_ENDPOINT",
  description:
    "Check whether a public Solana Actions endpoint returns metadata a Blink client can use.",
  similes: [
    "check this Solana Action URL",
    "validate this Blink endpoint",
    "inspect a Solana Actions endpoint",
    "check actions metadata"
  ],
  examples: [
    [
      {
        input: {
          endpointUrl: "https://example.com/api/actions/donate"
        },
        output: {
          ok: true,
          issues: [],
          warnings: []
        },
        explanation:
          "The endpoint returned usable Solana Actions metadata without signing or sending a transaction."
      }
    ]
  ],
  schema: checkActionEndpointSchema,
  handler: async (agent: SolanaAgentKit, input: Record<string, any>) => {
    const parsed = checkActionEndpointSchema.parse(input);
    return checkActionEndpoint(agent, parsed.endpointUrl);
  }
};
