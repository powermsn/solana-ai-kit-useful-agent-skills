# Superteam Earn Submission

## Title

Solana AI Kit Useful Agent Skills: Proof Pack + Plugin Builder

## Short description

PR-ready two-skill package for Solana AI Kit.

1. `solana-proof-pack`: helps builders create judge-ready evidence packs for
   grants, bounties, hackathons, and ecosystem submissions.
2. `solana-agent-kit-plugin-builder`: helps builders create Solana Agent Kit v2
   plugins with typed methods, zod-backed actions, adapter export, tests, and
   safety gates.

## Submission text

This is a complete agent skill package, not just a prompt.

The first skill, `solana-proof-pack`, helps Solana builders turn their work into
a credible submission package:

- map every claim to public evidence
- collect repo commits, program IDs, explorer links, tx signatures, test output,
  deployment status, demo links, screenshots, and usage metrics
- create a judge-ready evidence report
- mark unsupported claims clearly instead of inventing proof
- produce a demo-audit checklist before submitting

The second skill, `solana-agent-kit-plugin-builder`, helps builders create
Solana Agent Kit v2 plugins with a repeatable production workflow:

- design the plugin boundary
- separate programmatic `methods` from AI-facing `actions`
- write zod schemas and action examples
- add Vercel AI, LangChain, OpenAI Agents, and MCP adapter notes
- add smoke tests and safety gates
- package the result so Solana AI Kit can review and include it

The package includes:

- `skills/solana-proof-pack/SKILL.md`
- `skills/solana-agent-kit-plugin-builder/SKILL.md`
- two optional command docs: `commands/proof-pack.md` and `commands/demo-audit.md`
- proof-pack references and output template
- focused reference docs for plugin architecture, action design, testing, and adapters
- reusable TypeScript templates
- a generated example plugin: `solana-actions-readiness-plugin`
- a sample proof-pack output
- validation scripts
- a Solana AI Kit integration checklist and registry entry

Why it should be added:

Solana AI Kit is strongest when it helps agents produce useful Solana software,
not just explain Solana concepts. The proof-pack skill improves the quality of
builder submissions, grants, and bounty applications by forcing public evidence.
The plugin-builder skill helps the ecosystem create more typed, reviewable,
adapter-ready Solana Agent Kit plugins. Together they make Solana AI Kit more
useful for both shipping and proving real work.

## Suggested demo script

1. Open the repository.
2. Run `npm run validate`.
3. Open `skills/solana-proof-pack/SKILL.md`.
4. Use this prompt in an agentic coding tool:

   ```text
   Use solana-proof-pack to create a judge-ready evidence pack for this bounty
   submission. Inputs: repo URL, demo URL, test command, and claimed features.
   Mark unproven claims.
   ```

5. Show `examples/proof-pack-sample/sample-output.md`.
6. Open `skills/solana-agent-kit-plugin-builder/SKILL.md`.
7. Use this prompt in an agentic coding tool:

   ```text
   Use the solana-agent-kit-plugin-builder skill to build a read-only plugin
   that checks a Solana Actions endpoint for Blink readiness.
   ```

8. Show the generated plugin shape:
   - `src/index.ts`
   - `src/methods/checkActionEndpoint.ts`
   - `src/actions/checkActionEndpoint.ts`
9. Run:

   ```bash
   cd examples/solana-actions-readiness-plugin
   npm install
   npm test
   npm run typecheck
   ```

10. Show `integration/solana-ai-kit-checklist.md` as proof that this can be
    dropped into Solana AI Kit's skill system.

## Links to include on Superteam

- GitHub repository: https://github.com/powermsn/solana-ai-kit-useful-agent-skills
- Commit URL: https://github.com/powermsn/solana-ai-kit-useful-agent-skills/commit/3061e06
- Main skill path: https://github.com/powermsn/solana-ai-kit-useful-agent-skills/blob/main/skills/solana-proof-pack/SKILL.md
- Technical skill path: https://github.com/powermsn/solana-ai-kit-useful-agent-skills/blob/main/skills/solana-agent-kit-plugin-builder/SKILL.md
- Integration checklist path: https://github.com/powermsn/solana-ai-kit-useful-agent-skills/blob/main/integration/solana-ai-kit-checklist.md
- Optional demo video: add a Loom/YouTube link if recorded.
