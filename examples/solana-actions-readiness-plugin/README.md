# Solana Actions Readiness Plugin

Example plugin for the `solana-agent-kit-plugin-builder` skill.

## What it does

This plugin checks whether a public Solana Actions endpoint returns metadata
that a Blink client can use. It is read-only and does not sign or send
transactions.

## Install

```bash
npm install
```

## Test

```bash
npm test
```

## Usage

```ts
import { SolanaAgentKit, createVercelAITools } from "solana-agent-kit";
import SolanaActionsReadinessPlugin from "./src";

const agent = new SolanaAgentKit(wallet, rpcUrl, {})
  .use(SolanaActionsReadinessPlugin);

const tools = createVercelAITools(agent, agent.actions);
```

## Safety

- no private key handling
- no transaction signing
- no mainnet sending
- validates endpoint metadata only
