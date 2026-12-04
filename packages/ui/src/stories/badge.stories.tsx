import { Badge } from "@/components/badge";
import { Box } from "@/components/box";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: {
    children: "Badge",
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
  <Box columns="5" display="grid" gap="2">
    {sentiments.map((sentiment) => (
      <Badge
        key={sentiment}
        sentiment={sentiment}
        style={{ textTransform: "capitalize" }}
      >
        {sentiment}
      </Badge>
    ))}
  </Box>
);

const sizes = ["1", "2"] as const;

export const Sizes = () => (
  <Box align="center" display="flex" gap="2">
    {sizes.map((size) => (
      <Badge key={size} size={size}>
        Size {size}
      </Badge>
    ))}
  </Box>
);
