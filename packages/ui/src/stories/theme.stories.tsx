import { Box } from "@/components/box";
import { RadioGroup } from "@/components/radio-group";
import { Text } from "@/components/text";
import { ThemeProvider, useTheme } from "@/providers/theme-provider";
import { Theme } from "@/types/theme";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Providers/Theme",
  component: ThemeProvider,
} satisfies Meta<typeof ThemeProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

const ThemeRadioGroup = () => {
  const theme = useTheme();

  return (
    <RadioGroup
      value={theme.theme}
      onValueChange={(v) => theme.setTheme(v as Theme)}
    >
      <Box align="center" display="flex" gap="2">
        <RadioGroup.Item id="r1" value="system" />
        <Text asChild color="subtle" weight="medium">
          <label htmlFor="r1">System</label>
        </Text>
      </Box>

      <Box align="center" display="flex" gap="2">
        <RadioGroup.Item id="r2" value="light" />
        <Text asChild color="subtle" weight="medium">
          <label htmlFor="r2">Light</label>
        </Text>
      </Box>

      <Box align="center" display="flex" gap="2">
        <RadioGroup.Item id="r3" value="dark" />
        <Text asChild color="subtle" weight="medium">
          <label htmlFor="r3">Dark</label>
        </Text>
      </Box>
    </RadioGroup>
  );
};

export const UseTheme: Story = {
  args: {
    children: <ThemeRadioGroup />,
  },
};
