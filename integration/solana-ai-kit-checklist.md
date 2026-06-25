# Solana AI Kit Integration Checklist

## Suggested placement

For a full Solana AI Kit install:

```text
.claude/skills/solana-proof-pack/
  SKILL.md
  references/
  templates/
.claude/skills/solana-agent-kit-plugin-builder/
  SKILL.md
  references/
  templates/
```

For the plugin variant, include these as local bundled skills only if the
maintainers want to ship builder-workflow skills in the plugin. Otherwise list
them in the opt-in skill registry.

## Skill hub entries

Suggested entries for `.claude/skills/SKILL.md`:

```md
- [solana-proof-pack/SKILL.md](solana-proof-pack/SKILL.md) - Create judge-ready evidence packs for Solana grants, bounties, hackathons, and ecosystem submissions by mapping claims to public proof.
- [solana-agent-kit-plugin-builder/SKILL.md](solana-agent-kit-plugin-builder/SKILL.md) - Build Solana Agent Kit v2 plugins with typed methods, zod-backed actions, adapter exports, tests, and safety gates.
```

## Registry entries

Suggested entries for `skill-registry.json`:

```json
[
  {
    "name": "solana-proof-pack",
    "title": "Solana Proof Pack",
    "source": "Publish this package first, then use the public GitHub repository URL",
    "category": "builder-workflow",
    "tags": ["proof", "grants", "bounties", "hackathons", "evidence", "demo"],
    "install": "copy skills/solana-proof-pack into .claude/skills/",
    "license": "MIT",
    "notes": "Builder workflow skill for mapping claims to public Solana repo, test, demo, and on-chain evidence."
  },
  {
    "name": "solana-agent-kit-plugin-builder",
    "title": "Solana Agent Kit Plugin Builder",
    "source": "Publish this package first, then use the public GitHub repository URL",
    "category": "tooling",
    "tags": ["solana-agent-kit", "plugins", "actions", "zod", "vercel-ai", "langchain"],
    "install": "copy skills/solana-agent-kit-plugin-builder into .claude/skills/",
    "license": "MIT",
    "notes": "Developer workflow skill for creating Solana Agent Kit v2 plugins with methods/actions separation and safety gates."
  }
]
```

## Smoke prompts

```text
Use solana-proof-pack to create a judge-ready evidence pack for a Superteam
submission. Inputs: repo URL, demo URL, test command, deployed program ID, and
claimed features. Mark unproven claims.
```

```text
Use solana-agent-kit-plugin-builder to create a read-only plugin that checks a
Solana Actions endpoint for Blink readiness. Include one method, one action,
zod schema, Vercel AI export example, and a smoke test.
```

## Reviewer checklist

- The skills do not duplicate Solana Foundation's broad `solana-dev` skill.
- `solana-proof-pack` fills a narrow gap: verifiable submission packaging.
- `solana-agent-kit-plugin-builder` fills a narrow gap: Solana Agent Kit v2 plugin creation.
- Each skill has progressive references instead of one huge prompt.
- The package includes reusable templates.
- The package includes a generated plugin example.
- The package includes a proof-pack sample output.
- It has validation commands.
- It blocks unsafe signing, private-key flows, and fabricated evidence by default.
