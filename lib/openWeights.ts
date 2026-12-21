// Model versions whose weights are published, by `model_version`. The home
// splits its cards into two tabs on this (app/BoardTabs.tsx): open weights,
// selected by default, and closed weights (decided 2026-12-17/19). What
// counts is whether the weights are public, not how this project reached the
// model: deepseek-flash and kimi-k3.1-pro were measured through their makers'
// own APIs and still go here. A version not listed counts as closed, so a new
// open-weight model has to be added by hand.
export const OPEN_WEIGHT_VERSIONS = new Set([
  "amazon-ergo-1.0",
  "deepseek-flash",
  "kimi-k3.1-pro",
  "mistralai-mistral-5-flash",
  "mistralai-mistral-5-nano",
  "nvidia-nemotron-3.5-super-vl",
  "qwen-qwen3.8-27b",
  "thinkingmachines-inkling-2-mini",
]);

export const isOpenWeight = (modelVersion: string) => OPEN_WEIGHT_VERSIONS.has(modelVersion);
