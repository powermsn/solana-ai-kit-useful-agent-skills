# Solana AI Kit Useful Agent Skills

PR-ready submission package for the Superteam Brasil bounty:
https://superteam.fun/earn/listing/skills/

## What this package does

This package contains two focused, PR-ready agent skills for Solana AI Kit:

1. `solana-proof-pack`: helps builders create judge-ready evidence packs for
   grants, bounties, hackathons, and ecosystem submissions.
2. `solana-agent-kit-plugin-builder`: helps builders create Solana Agent Kit v2
   plugins with typed methods, zod actions, adapters, tests, and safety gates.

The first skill is the strongest expected-value submission because it solves a
common founder and builder problem without colliding with crowded DeFi,
transaction landing, or generic security skills. The second skill adds technical
depth and makes the package useful for builders extending Solana Agent Kit.

## Skill 1: Solana Proof Pack

`solana-proof-pack` guides an agent through:

- mapping claims to public evidence
- collecting repo commits, program IDs, explorer links, tx signatures, test
  results, deployment status, demo links, screenshots, and metrics
- creating a judge-ready submission report
- marking unproven claims instead of fabricating proof
- producing a concise demo audit and next-action checklist

## Skill 2: Solana Agent Kit Plugin Builder

`solana-agent-kit-plugin-builder` guides an agent through:

- choosing whether a capability belongs in a Solana Agent Kit plugin
- designing a plugin boundary around methods and actions
- writing typed methods, zod schemas, and agent-facing action metadata
- exporting actions to Vercel AI, LangChain, OpenAI Agents, or MCP adapters
- adding smoke tests and safety checks before users sign anything
- packaging the plugin so it can be proposed for Solana AI Kit inclusion

## Why Solana AI Kit should include it

Solana AI Kit already aggregates high-signal Solana development agents, commands,
MCPs, and skills. These skills compound that work:

- `solana-proof-pack` improves submission quality by forcing public evidence,
  reproducible demos, and clear gaps.
- `solana-agent-kit-plugin-builder` improves integration quality by teaching
  repeatable plugin construction.

## Package contents

```text
.
|-- README.md
|-- SUBMISSION.md
|-- commands/
|   |-- demo-audit.md
|   `-- proof-pack.md
|-- package.json
|-- scripts/
|   `-- validate-package.mjs
|-- skills/
|   |-- solana-proof-pack/
|   |   |-- SKILL.md
|   |   |-- references/
|   |   |   |-- demo-review.md
|   |   |   |-- evidence-pack.md
|   |   |   |-- onchain-proof.md
|   |   |   `-- submission-checklist.md
|   |   `-- templates/
|   |       `-- proof-pack.template.md
|   `-- solana-agent-kit-plugin-builder/
|       |-- SKILL.md
|       |-- references/
|       |   |-- action-design.md
|       |   |-- plugin-architecture.md
|       |   `-- testing-and-adapters.md
|       `-- templates/
|           |-- action.template.ts
|           |-- index.template.ts
|           `-- method.template.ts
|-- examples/
|   |-- proof-pack-sample/
|   |   `-- sample-output.md
|   `-- solana-actions-readiness-plugin/
|       |-- README.md
|       |-- package.json
|       |-- src/
|       |   |-- actions/checkActionEndpoint.ts
|       |   |-- index.ts
|       |   `-- methods/checkActionEndpoint.ts
|       `-- tests/plugin-shape.test.mjs
`-- integration/
    `-- solana-ai-kit-checklist.md
```

## Install

Copy the skill folders into a local OpenAI Codex/Agent Skills directory:

```bash
cp -r skills/solana-proof-pack ~/.agents/skills/
cp -r skills/solana-agent-kit-plugin-builder ~/.agents/skills/
```

For a Solana AI Kit full install, the likely integration path is:

```bash
cp -r skills/solana-proof-pack <project>/.claude/skills/
cp -r skills/solana-agent-kit-plugin-builder <project>/.claude/skills/
```

For local legacy Codex setups that still read `~/.codex/skills`, copy the same
folders there as a fallback.

Then reference them from the Solana AI Kit skill hub or registry as local skill
candidates. See `integration/solana-ai-kit-checklist.md`.

## Demo

Proof-pack prompt:

```text
Use the solana-proof-pack skill to create a Superteam bounty evidence pack.
Inputs: repo URL, deployed program ID, demo URL, tx signatures, test command,
and screenshots. Mark unsupported claims explicitly.
```

Plugin-builder prompt:

```text
Use the solana-agent-kit-plugin-builder skill to create a Solana Agent Kit v2
plugin for a read-only Solana Actions endpoint readiness checker.
It should expose one method and one AI action, use zod schemas, avoid private
keys, and include a smoke test.
```

Plugin-builder expected output:

- a plugin `index.ts` with `name`, `methods`, and `actions`
- a method under `src/methods/`
- an action under `src/actions/`
- zod input schema
- examples for Vercel AI and LangChain export
- smoke tests that check plugin shape and action metadata

The included `examples/proof-pack-sample` shows the expected proof-pack output.
The included `examples/solana-actions-readiness-plugin` is the generated plugin
example the plugin-builder skill is intended to produce.

## Validation

Run package-level validation:

```bash
npm run validate
```

Run the example plugin shape test:

```bash
cd examples/solana-actions-readiness-plugin
npm test
```

Run the example TypeScript type check:

```bash
cd examples/solana-actions-readiness-plugin
npm install
npm run typecheck
```

These checks verify that the submission contains the required skill files,
reference links, templates, integration checklist, proof-pack sample, and example
plugin structure.

`npm run validate` also runs `skills-ref validate` against both skill folders.

## Security notes

The skills explicitly keep signing and transaction execution outside the default
path. When a plugin needs to create transactions, the agent must:

- default to localnet or devnet
- simulate before requesting a signature
- show the user recipient, amount, token, fee payer, cluster, and program IDs
- never request seed phrases or raw private keys
- keep wallet-provider signing separate from plugin generation

The proof-pack skill also forbids fabricated metrics, fake usage, fake audits,
and unsupported mainnet claims.

## Integration checklist

See `integration/solana-ai-kit-checklist.md` for:

- suggested placement inside Solana AI Kit
- skill hub entries
- registry entries
- smoke prompts
- reviewer checklist
