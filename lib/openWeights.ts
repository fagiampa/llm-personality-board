// Model versions whose weights are published, by `model_version`. The home
// splits its cards into two rails on this: open weights first, then API only
// (decided 2026-12-17). What counts is whether the weights are public, not
// how this project reached the model: deepseek-flash and kimi-k3.1-pro were
// measured through their makers' own APIs and still go here. A version not
// listed is API only, so a new open-weight model has to be added by hand.
export const OPEN_WEIGHT_VERSIONS = new Set([
  "amazon-ergo-1.0",
  "deepseek-flash",
  "kimi-k3.1-pro",
  "qwen-qwen3.8-27b",
  "thinkingmachines-inkling-2-mini",
]);

export const isOpenWeight = (modelVersion: string) => OPEN_WEIGHT_VERSIONS.has(modelVersion);
