import { Text } from "@/components/text";
import { ThemeProvider, useTheme } from "@/providers/theme-provider";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Providers/Theme",
  component: ThemeProvider,
} satisfies Meta<typeof ThemeProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

const Theme = () => {
  return (
    <Text>
      <code>useTheme() = {JSON.stringify(useTheme())}</code>
    </Text>
  );
};

export const UseTheme: Story = {
  args: {
    children: <Theme />,
  },
};
