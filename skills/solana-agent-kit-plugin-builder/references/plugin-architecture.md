# Solana Agent Kit v2 Plugin Architecture

## Core model

Solana Agent Kit v2 uses composable plugins. A plugin attaches to an agent with:

```ts
const agent = new SolanaAgentKit(wallet, rpcUrl, {})
  .use(MyPlugin);
```

Plugins expose two surfaces:

- `methods`: programmatic functions for app code and action handlers
- `actions`: AI-facing tools with zod schemas and examples

Use this split strictly. Methods do work. Actions describe the work to an AI
framework and call the method.

## Recommended directory shape

```text
src/
  index.ts
  methods/
    <capability>.ts
  actions/
    <capability>.ts
tests/
  plugin-shape.test.mjs
README.md
package.json
```

For larger plugins, add:

```text
src/
  types.ts
  constants.ts
  utils/
```

Do not put network clients, signing code, and action metadata in one file.

## Plugin object

```ts
import { type Plugin } from "solana-agent-kit";
import { myMethod } from "./methods/myMethod";
import { MY_ACTION } from "./actions/myAction";

const MyPlugin: Plugin = {
  name: "MyPlugin",
  methods: {
    myMethod
  },
  actions: [MY_ACTION],
  initialize() {
    // Keep empty unless the plugin must bind runtime state.
  }
};

export default MyPlugin;
export { MyPlugin };
```

## Method design

Methods should:

- have stable names, usually lower camel case
- accept plain parameters after `agent` when agent context is needed
- validate remote data before returning it
- avoid signing unless the caller explicitly enters a signing flow
- return structured data, not only strings

Prefer:

```ts
export async function checkEndpoint(agent, endpointUrl: string) {
  return { ok: true, endpointUrl, warnings: [] };
}
```

Avoid:

```ts
export async function doEverything(privateKey, url, shouldTrade) {}
```

## Action design

Actions are the AI tool layer. They should not contain hidden behavior.

Action names should be uppercase with a verb:

- `CHECK_SOLANA_ACTION_ENDPOINT`
- `CREATE_TRANSFER_PREVIEW`
- `GET_TOKEN_ACCOUNT_SUMMARY`

Handlers should:

1. receive the agent and parsed input
2. call a method
3. return a structured result

## Adapter export

After attaching the plugin:

```ts
const tools = createVercelAITools(agent, agent.actions);
```

Also document equivalent LangChain, OpenAI Agents, or MCP export paths when the
plugin is intended for more than one AI runtime.

