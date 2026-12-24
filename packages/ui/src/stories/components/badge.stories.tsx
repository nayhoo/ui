import { Badge } from "@/components/badge";
import { Box } from "@/components/box";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: {
    children: "Badge",
  },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("span")).toBeInTheDocument();
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

const sentiments = [
  "neutral",
  "brand",
  "positive",
  "caution",
  "negative",
] as const;

export const Sentiments = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {sentiments.map((sentiment) => (
      <Badge key={sentiment} sentiment={sentiment}>
        {sentiment}
      </Badge>
    ))}
  </Box>
);

const sizes = ["1", "2"] as const;

export const Sizes = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {sizes.map((size) => (
      <Badge key={size} size={size}>
        Size {size}
      </Badge>
    ))}
  </Box>
);
