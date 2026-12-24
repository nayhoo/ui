import { Box } from "@/components/box";
import { Button } from "@/components/button";
import { Text } from "@/components/text";
import { ThemeProvider, useTheme } from "@/providers/theme-provider";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Providers/Theme",
  component: ThemeProvider,
} satisfies Meta<typeof ThemeProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

const Theme = () => {
  const { setTheme, theme } = useTheme();

  return (
    <Box direction="column" display="flex" gap="2">
      <Box display="flex" gap="2">
        <Button onClick={() => setTheme("light")}>Light theme</Button>
        <Button onClick={() => setTheme("dark")}>Dark theme</Button>
        <Button onClick={() => setTheme("system")}>System theme</Button>
      </Box>
      <Text>Current: {theme}</Text>
    </Box>
  );
};

export const UseTheme: Story = {
  args: {
    children: <Theme />,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("button", { name: "Dark theme" }));
    await expect(document.documentElement).toHaveClass("dark");

    await userEvent.click(canvas.getByRole("button", { name: "Light theme" }));
    await expect(document.documentElement).not.toHaveClass("dark");

    await userEvent.click(canvas.getByRole("button", { name: "System theme" }));
  },
};
