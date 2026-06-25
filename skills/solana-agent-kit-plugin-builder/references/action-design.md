# Action Design

## Good action metadata

An action needs enough information for an AI model to call it correctly.

Include:

- a unique `name`
- a short `description`
- `similes` with natural-language user requests
- 1-3 examples
- examples as nested groups: `ActionExample[][]`
- a zod `schema`
- a small `handler`

## Example

```ts
import { type Action, type SolanaAgentKit } from "solana-agent-kit";
import { z } from "zod";
import { checkActionEndpoint } from "../methods/checkActionEndpoint.js";

const schema = z.object({
  endpointUrl: z.string().url().describe("The public Solana Action endpoint URL to inspect")
});

export const CHECK_SOLANA_ACTION_ENDPOINT: Action = {
  name: "CHECK_SOLANA_ACTION_ENDPOINT",
  description: "Check whether a Solana Actions endpoint has the metadata a Blink client expects.",
  similes: [
    "check this Solana Action URL",
    "validate this Blink endpoint",
    "inspect actions.json readiness"
  ],
  examples: [
    [
      {
        input: { endpointUrl: "https://example.com/api/actions/donate" },
        output: { ok: true, issues: [], warnings: [] },
        explanation: "The endpoint returned usable Action metadata."
      }
    ]
  ],
  schema,
  handler: async (agent: SolanaAgentKit, input: Record<string, any>) => {
    const parsed = schema.parse(input);
    return checkActionEndpoint(agent, parsed.endpointUrl);
  }
};
```

## Schema rules

- Use `z.string().url()` for URLs.
- Use `z.enum([...])` for finite choices.
- Use `.describe(...)` on every field.
- Add numeric limits with `.min(...)` and `.max(...)`.
- Never accept an unconstrained private key, seed phrase, or arbitrary code string.

## Prompt routing

Add similes that match user language:

- direct command: "check this endpoint"
- domain phrase: "Blink readiness"
- developer phrase: "validate Solana Action metadata"

Avoid hype phrases like "make money", "snipe", "auto trade", or "guaranteed".

## Handler rules

Handlers should be boring:

```ts
handler: async (agent, input) => method(agent, input.foo)
```

If the handler needs many branches, move them into a method or helper.
