import { DarkModeDocsContainer } from "@storybook-community/storybook-dark-mode/docs";
import type { Preview } from "@storybook/react-vite";
import { ThemeProvider } from "../src/providers/theme-provider";
import "../src/theme";
// @ts-expect-error -- TODO
import DocumentationTemplate from "./DocumentationTemplate.mdx";

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider>
        <Story />
      </ThemeProvider>
    ),
  ],
  parameters: {
    controls: {
      exclude: "asChild",
      // matchers: {
      //   color: /(background|color)$/i,
      //   date: /Date$/i,
      // },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
    backgrounds: { disable: true },
    darkMode: {
      current: "system",
      classTarget: "html",
      stylePreview: true,
    },
    docs: {
      page: DocumentationTemplate,
      container: DarkModeDocsContainer,
    },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default preview;
