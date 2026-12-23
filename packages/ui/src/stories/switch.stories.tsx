import { Box } from "@/components/box";
import { Switch } from "@/components/switch";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Components/Switch",
  component: Switch,
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const switchControl = canvas.getByRole("switch");

    await userEvent.click(switchControl);
    await expect(switchControl).toBeChecked();
  },
};

const sizes = ["1", "2"] as const;

export const Sizes = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {sizes.map((size) => (
      <Switch key={size} size={size} />
    ))}
  </Box>
);
