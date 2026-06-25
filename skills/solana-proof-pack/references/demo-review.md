# Demo Review

## Three-minute demo path

A strong demo should show:

1. What problem the project solves.
2. One working user flow.
3. The Solana-specific proof.
4. Where the code lives.
5. What remains unfinished.

## Demo audit checklist

```text
Step | Expected result | Evidence | Failure mode | Fix
```

Check:

- install steps work
- app loads without secret env vars when possible
- test command is documented
- Solana network is labeled
- wallet/signing behavior is explicit
- screenshots match current UI
- README claims match demo behavior

## Common demo risks

- dead app URL
- missing env vars
- fake tx links
- devnet flow described as mainnet
- screenshots from an older version
- unsupported user/revenue claims
- no clear judge path in first minute

