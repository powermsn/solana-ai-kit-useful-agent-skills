import { type Plugin } from "solana-agent-kit";
import { METHOD_NAME } from "./methods/METHOD_FILE.js";
import { ACTION_NAME } from "./actions/ACTION_FILE.js";

const PLUGIN_NAME: Plugin = {
  name: "PLUGIN_NAME",
  methods: {
    METHOD_NAME
  },
  actions: [ACTION_NAME],
  initialize(_agent) {
    // Keep this empty unless the plugin must bind runtime state.
  }
};

export default PLUGIN_NAME;
export { PLUGIN_NAME };
