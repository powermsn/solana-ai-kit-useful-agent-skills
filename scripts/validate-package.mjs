import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

const requiredFiles = [
  "README.md",
  "SUBMISSION.md",
  "LICENSE",
  "PUBLISHING.md",
  "commands/proof-pack.md",
  "commands/demo-audit.md",
  "skills/solana-proof-pack/SKILL.md",
  "skills/solana-proof-pack/references/evidence-pack.md",
  "skills/solana-proof-pack/references/onchain-proof.md",
  "skills/solana-proof-pack/references/demo-review.md",
  "skills/solana-proof-pack/references/submission-checklist.md",
  "skills/solana-proof-pack/templates/proof-pack.template.md",
  "skills/solana-agent-kit-plugin-builder/SKILL.md",
  "skills/solana-agent-kit-plugin-builder/references/plugin-architecture.md",
  "skills/solana-agent-kit-plugin-builder/references/action-design.md",
  "skills/solana-agent-kit-plugin-builder/references/testing-and-adapters.md",
  "skills/solana-agent-kit-plugin-builder/templates/index.template.ts",
  "skills/solana-agent-kit-plugin-builder/templates/action.template.ts",
  "skills/solana-agent-kit-plugin-builder/templates/method.template.ts",
  "examples/proof-pack-sample/sample-output.md",
  "examples/solana-actions-readiness-plugin/package.json",
  "examples/solana-actions-readiness-plugin/tsconfig.json",
  "examples/solana-actions-readiness-plugin/src/index.ts",
  "examples/solana-actions-readiness-plugin/src/actions/checkActionEndpoint.ts",
  "examples/solana-actions-readiness-plugin/src/methods/checkActionEndpoint.ts",
  "examples/solana-actions-readiness-plugin/tests/plugin-shape.test.mjs",
  "integration/solana-ai-kit-checklist.md",
  "integration/solana-ai-kit.patch.md"
];

const requiredProofPackPhrases = [
  "name: solana-proof-pack",
  "Use when",
  "Claim-evidence map",
  "unproven",
  "public evidence",
  "No fabrication"
];

const requiredPluginBuilderPhrases = [
  "name: solana-agent-kit-plugin-builder",
  "Use when",
  "Plugin fit gate",
  "methods",
  "actions",
  "zod",
  "createVercelAITools",
  "Safety gates"
];

const requiredExamplePhrases = [
  "name: \"SolanaActionsReadinessPlugin\"",
  "methods:",
  "actions:",
  "CHECK_SOLANA_ACTION_ENDPOINT",
  "z.object"
];

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
}

for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) {
    fail(`missing ${file}`);
  }
}

const proofPackPath = join(root, "skills/solana-proof-pack/SKILL.md");
if (existsSync(proofPackPath)) {
  const proofPack = readFileSync(proofPackPath, "utf8");
  for (const phrase of requiredProofPackPhrases) {
    if (!proofPack.includes(phrase)) {
      fail(`solana-proof-pack SKILL.md missing phrase: ${phrase}`);
    }
  }
}

const pluginBuilderPath = join(root, "skills/solana-agent-kit-plugin-builder/SKILL.md");
if (existsSync(pluginBuilderPath)) {
  const pluginBuilder = readFileSync(pluginBuilderPath, "utf8");
  for (const phrase of requiredPluginBuilderPhrases) {
    if (!pluginBuilder.includes(phrase)) {
      fail(`solana-agent-kit-plugin-builder SKILL.md missing phrase: ${phrase}`);
    }
  }
}

const examplePath = join(root, "examples/solana-actions-readiness-plugin/src/index.ts");
if (existsSync(examplePath)) {
  const actionPath = join(root, "examples/solana-actions-readiness-plugin/src/actions/checkActionEndpoint.ts");
  const example = [
    readFileSync(examplePath, "utf8"),
    existsSync(actionPath) ? readFileSync(actionPath, "utf8") : ""
  ].join("\n");
  for (const phrase of requiredExamplePhrases) {
    if (!example.includes(phrase)) {
      fail(`example plugin missing phrase: ${phrase}`);
    }
  }
}

if (!process.exitCode) {
  console.log("PASS: submission package shape is valid");
}
