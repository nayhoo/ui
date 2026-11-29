import type { Preview } from "@storybook/react-vite";
import { useEffect } from "react";
import { useDarkMode } from "storybook-dark-mode";
import { ThemeProvider } from "../dist/providers/theme-provider";
// @ts-expect-error -- TODO
import "../dist/theme/index.css";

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

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeWrapper>
        <Story />
      </ThemeWrapper>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
    darkMode: {
      current: "system",
      classTarget: "html",
      stylePreview: true,
    },
  },
};

export default preview;
