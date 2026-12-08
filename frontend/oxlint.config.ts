import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["typescript", "unicorn", "oxc", "react", "jsx-a11y", "vitest"],
  env: {
    browser: true,
    node: true,
  },
  settings: {
    react: {
      version: "19.3.1",
    },
  },
  ignorePatterns: ["dist/**", "src/generated/**"],
  options: {
    denyWarnings: true,
    reportUnusedDisableDirectives: "error",
  },
  jsPlugins: ["eslint-plugin-react-you-might-not-need-an-effect"],
  overrides: [
    {
      files: ["**/*.tsx"],
      rules: {
        "react-you-might-not-need-an-effect/no-derived-state": "error",
        "react-you-might-not-need-an-effect/no-chain-state-updates": "error",
        "react-you-might-not-need-an-effect/no-event-handler": "error",
        "react-you-might-not-need-an-effect/no-adjust-state-on-prop-change": "error",
        "react-you-might-not-need-an-effect/no-reset-all-state-on-prop-change": "error",
        "react-you-might-not-need-an-effect/no-pass-live-state-to-parent": "error",
        "react-you-might-not-need-an-effect/no-pass-data-to-parent": "error",
        "react-you-might-not-need-an-effect/no-external-store-subscription": "error",
        "react-you-might-not-need-an-effect/no-initialize-state": "error",
      },
    },
  ],
});
