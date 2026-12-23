import { Box } from "@/components/box";
import { Spinner } from "@/components/spinner";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  play: async ({ canvasElement }) => {
    const statuses = canvasElement.querySelectorAll('[role="status"]');
    await expect(statuses.length).toBeGreaterThan(0);
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

const sizes = ["1", "2", "3"] as const;

export const Sizes = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {sizes.map((size) => (
      <Spinner key={size} size={size} />
    ))}
  </Box>
);
