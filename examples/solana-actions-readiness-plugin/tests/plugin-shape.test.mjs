import { readFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

const root = process.cwd();

const index = readFileSync(join(root, "src/index.ts"), "utf8");
const action = readFileSync(join(root, "src/actions/checkActionEndpoint.ts"), "utf8");
const method = readFileSync(join(root, "src/methods/checkActionEndpoint.ts"), "utf8");

assert.match(index, /name:\s*"SolanaActionsReadinessPlugin"/);
assert.match(index, /methods:\s*{/);
assert.match(index, /actions:\s*\[CHECK_SOLANA_ACTION_ENDPOINT\]/);
assert.match(action, /name:\s*"CHECK_SOLANA_ACTION_ENDPOINT"/);
assert.match(action, /z\.object/);
assert.match(action, /handler:\s*async/);
assert.match(method, /fetch\(/);
assert.doesNotMatch(method + action + index, /PRIVATE_KEY|seed phrase|signTransaction/i);

console.log("PASS: example plugin shape is valid");

