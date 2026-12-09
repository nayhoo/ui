import {
  DocsContainer,
  DocsContainerProps,
} from "@storybook/addon-docs/blocks";
import type { Preview } from "@storybook/react-vite";
import { useEffect } from "react";
import { useDarkMode } from "storybook-dark-mode";
import { themes } from "storybook/theming";
import { ThemeProvider } from "../src/providers/theme-provider";
import { ToastProvider } from "../src/providers/toast-provider";
import "../src/theme";
// @ts-expect-error -- TODO
import DocumentationTemplate from "./DocumentationTemplate.mdx";

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const darkMode = useDarkMode();

  useEffect(() => {
    try {
      localStorage.setItem("nayhoo-theme", darkMode ? "dark" : "light");
    } catch (e) {
      // Unsupported
    }
  }, [darkMode]);

  return <ThemeProvider>{children}</ThemeProvider>;
}

const DocsWrapper = (props: DocsContainerProps) => {
  const darkMode = useDarkMode();

  return (
    <DocsContainer {...props} theme={darkMode ? themes.dark : themes.light} />
  );
};

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeWrapper>
        <ToastProvider>
          <Story />
        </ToastProvider>
      </ThemeWrapper>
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
      container: DocsWrapper,
    },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default preview;
