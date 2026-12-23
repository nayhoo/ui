import { Box } from "@/components/box";
import { Text } from "@/components/text";
import { theme } from "@/theme";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

const meta = {
  title: "Components/Text",
  component: Text,
  args: {
    children: "Text",
  },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector("p, span, div"),
    ).toBeInTheDocument();
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

const colors = [
  "default",
  "subtle",
  "positive",
  "caution",
  "negative",
  "inherit",
] as const;

export const Colors = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {colors.map((color) => (
      <Text key={color} color={color}>
        {color}
      </Text>
    ))}
  </Box>
);

/** Accessible text color on solid surfaces */
export const onSolid = () => {
  return (
    <Box style={{ background: theme.color.background.neutral.default }}>
      <Text color="onSolid">Accessible text</Text>
    </Box>
  );
};

const sizes = ["1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

export const Sizes = () => (
  <Box align="baseline" display="flex" gap="2" wrap="wrap">
    {sizes.map((size) => (
      <Text key={size} size={size}>
        Size {size}
      </Text>
    ))}
  </Box>
);

const weights = ["regular", "medium", "bold"] as const;

export const Weights = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {weights.map((weight) => (
      <Text key={weight} weight={weight}>
        {weight}
      </Text>
    ))}
  </Box>
);
