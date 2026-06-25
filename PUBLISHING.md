# Publishing Checklist

Use this after reviewing the package locally.

## Create the public repo

```bash
cd E:/MM/superteam-solana-ai-kit-useful-agent-skills
git init
git add .
git commit -m "Add Solana AI Kit useful agent skills"
gh repo create solana-ai-kit-useful-agent-skills --public --source . --push
```

If `gh` is unavailable, create a public GitHub repo in the browser and run:

```bash
git remote add origin https://github.com/<your-user>/solana-ai-kit-useful-agent-skills.git
git branch -M main
git push -u origin main
```

## Record public proof

After pushing, collect:

- repository URL
- commit SHA
- `npm run validate` output
- `npm test` output from `examples/solana-actions-readiness-plugin`
- `npm run typecheck` output from `examples/solana-actions-readiness-plugin`
- optional demo video URL

## Superteam fields

Use `SUBMISSION.md` as the main text. Add links:

- repository URL
- commit URL
- `skills/solana-proof-pack/SKILL.md`
- `skills/solana-agent-kit-plugin-builder/SKILL.md`
- `integration/solana-ai-kit-checklist.md`
- optional demo video
