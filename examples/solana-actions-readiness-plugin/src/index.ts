import { type Plugin } from "solana-agent-kit";
import { CHECK_SOLANA_ACTION_ENDPOINT } from "./actions/checkActionEndpoint.js";
import { checkActionEndpoint } from "./methods/checkActionEndpoint.js";

const SolanaActionsReadinessPlugin: Plugin = {
  name: "SolanaActionsReadinessPlugin",
  methods: {
    checkActionEndpoint
  },
  actions: [CHECK_SOLANA_ACTION_ENDPOINT],
  initialize(_agent) {
    // No runtime binding is required for this read-only checker.
  }
};

export default SolanaActionsReadinessPlugin;
export { SolanaActionsReadinessPlugin };
