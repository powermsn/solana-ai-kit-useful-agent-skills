---
name: solana-proof-pack
description: Creates judge-ready evidence packs for Solana grants, bounties, hackathons, and ecosystem submissions by mapping claims to public repo, test, deployment, demo, and on-chain proof. Use when preparing Superteam Earn submissions, grant applications, hackathon demos, bounty deliverables, or any Solana builder proof package.
license: MIT
compatibility: Solana apps, programs, grants, bounties, hackathons
metadata:
  user-invocable: true
---

# Solana Proof Pack

## What this skill is for

Use this skill to turn a Solana builder project into a credible evidence pack.
The goal is to help judges, sponsors, and reviewers verify what was actually
shipped.

## No fabrication

Never invent:

- users
- TVL
- transaction volume
- audits
- grants
- partnerships
- mainnet deployments
- test results
- screenshots

If a claim is not proven by public evidence, mark it as `unproven`.

## Operating procedure

### 1. Collect inputs

Ask for or inspect:

- repo URL
- commit SHA or branch
- README claims
- demo URL or video
- deployed program ID, app URL, or package link
- transaction signatures or explorer links
- test/build command and output
- screenshots
- analytics links
- bounty/grant judging criteria

### 2. Build a Claim-evidence map

Create a table:

```text
Claim | Evidence | Status | Risk | Fix before submit
```

Statuses:

- `proven`: public evidence directly supports it
- `partially proven`: evidence exists but is incomplete
- `unproven`: claim should be removed or softened
- `risky`: claim may mislead judges or users

### 3. Verify on-chain proof

Use public explorers and RPC-readable identifiers only:

- program IDs
- transaction signatures
- token mints
- accounts
- deployment slots
- verified source links when available

Do not request private keys or wallet credentials.

See [onchain-proof.md](references/onchain-proof.md).

### 4. Review demo quality

Check whether a reviewer can reproduce the key flow in under 3 minutes:

- install/setup
- run app or open demo
- see the core Solana action
- inspect proof links
- understand what is not yet shipped

See [demo-review.md](references/demo-review.md).

### 5. Produce final pack

Use [proof-pack.template.md](templates/proof-pack.template.md).

Required sections:

- executive summary
- claim-evidence map
- on-chain proof
- repo/test proof
- demo script
- unsupported claims
- risk notes
- next fixes

## Output style

Be concise and evidence-first. Do not write marketing copy until proof is mapped.

## Progressive disclosure

- Evidence pack structure: [evidence-pack.md](references/evidence-pack.md)
- On-chain proof: [onchain-proof.md](references/onchain-proof.md)
- Demo review: [demo-review.md](references/demo-review.md)
- Submission checklist: [submission-checklist.md](references/submission-checklist.md)
