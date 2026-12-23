import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  storySorts: [
    { order: ["Foundations", "Providers", "Components"] },
    { method: "alphabetical" },
  ],
  addons: [
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-vitest",
    // "storybook-dark-mode", // TODO: replace @storybook-community/storybook-dark-mode once v11 is supported
    "@storybook-community/storybook-dark-mode",
  ],
  framework: "@storybook/react-vite",
  docs: {
    defaultName: "Overview",
  },
  typescript: {
    reactDocgen: "react-docgen-typescript",
  },
};
export default config;
