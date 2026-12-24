import { Box } from "@/components/box";
import { Separator } from "@/components/separator";
import { Text } from "@/components/text";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

const meta = {
  title: "Components/Separator",
  component: Separator,
  parameters: {
    layout: "padded",
  },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-orientation], [role="separator"]'),
    ).toBeInTheDocument();
  },
} satisfies Meta<typeof Separator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

export const Horizontal = () => {
  return (
    <Box>
      <Text>Item 1</Text>
      <Separator decorative style={{ margin: "15px 0" }} />
      <Text>Item 2</Text>
      <Separator decorative style={{ margin: "15px 0" }} />
      <Text>Item 3</Text>
    </Box>
  );
};

export const Vertical = () => {
  return (
    <Box display="flex" style={{ height: 20 }}>
      <Text>Item 1</Text>
      <Separator
        decorative
        orientation="vertical"
        style={{ margin: "0 15px" }}
      />
      <Text>Item 2</Text>
      <Separator
        decorative
        orientation="vertical"
        style={{ margin: "0 15px" }}
      />
      <Text>Item 3</Text>
    </Box>
  );
};
