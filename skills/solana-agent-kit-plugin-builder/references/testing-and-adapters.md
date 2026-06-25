# Testing and Adapter Checklist

## Minimum tests

Every plugin should have tests that run without secrets:

- plugin has a non-empty `name`
- `methods` contains each expected method
- `actions` contains each expected action
- every action has `name`, `description`, `schema`, and `handler`
- no test requires a private key or mainnet transaction

## Adapter examples

### Vercel AI SDK

```ts
import { SolanaAgentKit, createVercelAITools } from "solana-agent-kit";
import MyPlugin from "./src";

const agent = new SolanaAgentKit(wallet, rpcUrl, {}).use(MyPlugin);
const tools = createVercelAITools(agent, agent.actions);
```

### LangChain

```ts
import { createLangchainTools } from "solana-agent-kit";

const tools = createLangchainTools(agent, agent.actions);
```

### OpenAI Agents SDK

```ts
import { createOpenAITools } from "solana-agent-kit";

const tools = createOpenAITools(agent, agent.actions);
```

## Security notes

For read-only plugins:

- do not request wallet access
- do not create transactions
- validate all remote response shapes

For transaction-building plugins:

- build previews first
- simulate before signing
- show fee payer, recipient, amount, token, cluster, and program IDs
- wait for explicit user approval
- never store wallet credentials

## Release checklist

- README explains what the plugin does in one paragraph.
- README includes install command.
- README includes `agent.use(MyPlugin)` example.
- README includes adapter export example.
- README includes validation command.
- README includes safety notes.
- Package has a clear license.
- Tests pass locally.

