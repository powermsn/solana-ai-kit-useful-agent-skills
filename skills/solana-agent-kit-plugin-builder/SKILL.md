---
name: solana-agent-kit-plugin-builder
description: Builds Solana Agent Kit v2 plugins with typed methods, zod-backed actions, adapter exports, tests, and safety gates. Use when creating a Solana Agent Kit plugin, adding protocol capabilities to an AI agent, exposing Solana tools to Vercel AI/LangChain/OpenAI/MCP, or packaging an integration for Solana AI Kit.
license: MIT
compatibility: Solana Agent Kit v2, TypeScript, Node.js 18+
metadata:
  user-invocable: true
---

# Solana Agent Kit Plugin Builder

## Quick start

Use this when the user asks to create or review a Solana Agent Kit v2 plugin.

Default output:

```text
src/
  index.ts
  methods/<capability>.ts
  actions/<capability>.ts
tests/
  plugin-shape.test.mjs
README.md
```

## Plugin fit gate

Before writing code, classify the requested capability:

- Plugin: reusable Solana capability that should attach with `agent.use(...)`.
- App code: project-specific UI, storage, routing, or business workflow.
- Skill only: guidance/checklist with no runtime package.
- Unsafe: private-key handling, unreviewed mainnet transactions, sybil/bot abuse, or unauthorized exploitation.

Only build a plugin when the capability is reusable and has a stable method/action boundary.

## Architecture workflow

1. Name the plugin in PascalCase and include `Plugin`, for example `SolanaActionsReadinessPlugin`.
2. Design programmatic `methods` first. Methods do the actual work and may receive `agent` when they need `agent.wallet`, `agent.connection`, or network config.
3. Design AI-facing `actions` second. Actions wrap methods with:
   - clear action name
   - one-sentence description
   - similes for tool routing
   - examples
   - `zod` schema
   - handler that validates input and calls the method
4. Export one default plugin object with:
   - `name`
   - `methods`
   - `actions`
   - optional `initialize`
5. Add adapter examples:
   - `createVercelAITools(agent, agent.actions)`
   - `createLangchainTools(agent, agent.actions)`
   - `createOpenAITools(agent, agent.actions)`
   - MCP adapter when appropriate

See [plugin-architecture.md](references/plugin-architecture.md).

## Implementation rules

- Keep action handlers thin; put logic in methods.
- Use `z.object(...)` schemas with descriptions for every user-provided field.
- Return structured objects for read-only actions.
- Return unsigned transactions or preview data before signing flows.
- Do not ask for seed phrases, raw private keys, or keypair files.
- Default network examples to devnet/localnet unless the user explicitly requests mainnet.
- If a method constructs a transaction, require simulation and a human-readable transaction summary before any signature request.
- Include tests that can run without wallet secrets.

## Safety gates

Refuse or redesign requests that involve:

- mainnet transaction sending without explicit user approval
- hidden signing, seed phrase handling, or private key collection
- MEV, sandwiching, front-running, wash trading, or sybil automation
- unauthorized program testing or exploit execution
- claims of guaranteed yield, guaranteed airdrops, or risk-free trading

## Validation checklist

Before delivery:

- `SKILL.md` or README states what the plugin does and when to use it.
- `src/index.ts` exports one plugin object.
- Every method is imported and exposed through `methods`.
- Every action has a zod schema, examples, and a handler.
- At least one smoke test verifies plugin shape and action metadata.
- README shows installation, usage, adapter export, and security notes.
- The plugin can be proposed as a Solana AI Kit skill or integration.

## Progressive disclosure

- Plugin shape and lifecycle: [plugin-architecture.md](references/plugin-architecture.md)
- Action schema and metadata design: [action-design.md](references/action-design.md)
- Tests, adapters, and release checklist: [testing-and-adapters.md](references/testing-and-adapters.md)
