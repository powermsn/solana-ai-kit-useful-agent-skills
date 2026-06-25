# Evidence Pack Structure

## Evidence hierarchy

Prefer evidence in this order:

1. Public repo commit, release, or package.
2. Passing test/build output.
3. Deployed app URL or demo video.
4. Solana explorer link, program ID, tx signature, or token mint.
5. Public sponsor/judge criteria.
6. Screenshots only when the source cannot be linked directly.

## Claim-evidence map

Use this table for every important claim:

```text
Claim | Evidence | Status | Risk | Fix before submit
```

Examples:

- "The app deploys on devnet" -> program ID + tx signature -> proven
- "Users can mint" -> demo video only -> partially proven
- "Production ready" -> no tests/audit -> risky
- "Used by 1,000 users" -> no analytics -> unproven

## Language rules

Use:

- "demonstrates"
- "prototype"
- "devnet"
- "tested with"
- "public evidence"

Avoid unless proven:

- "production ready"
- "audited"
- "users"
- "revenue"
- "mainnet live"
- "secure"
- "guaranteed"

