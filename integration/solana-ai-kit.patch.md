# Solana AI Kit Patch Notes

This is the concrete patch plan for maintainers. The files are already arranged
so they can be copied into Solana AI Kit.

## Copy files

```bash
cp -r skills/solana-proof-pack <solana-ai-kit>/.claude/skills/
cp -r skills/solana-agent-kit-plugin-builder <solana-ai-kit>/.claude/skills/
```

## Add skill hub entries

Append to `<solana-ai-kit>/.claude/skills/SKILL.md`:

```md
- [solana-proof-pack/SKILL.md](solana-proof-pack/SKILL.md) - Create judge-ready evidence packs for Solana grants, bounties, hackathons, and ecosystem submissions by mapping claims to public proof.
- [solana-agent-kit-plugin-builder/SKILL.md](solana-agent-kit-plugin-builder/SKILL.md) - Build Solana Agent Kit v2 plugins with typed methods, zod-backed actions, adapter exports, tests, and safety gates.
```

## Optional registry entries

Add to `.claude/skills/skill-registry.json` or the equivalent add-on catalog:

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

Replace the `source` values with the public GitHub repository URL after publishing.
