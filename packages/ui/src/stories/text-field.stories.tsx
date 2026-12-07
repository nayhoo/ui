import { Box } from "@/components/box";
import { TextField } from "@/components/text-field";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/TextField",
  component: TextField,
  args: {
    placeholder: "Placeholder",
  },
} satisfies Meta<typeof TextField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

const sizes = ["1", "2", "3"] as const;

export const Sizes = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {sizes.map((size) => (
      <TextField key={size} placeholder={`Size ${size}`} size={size} />
    ))}
  </Box>
);

const variants = ["bordered", "ghost"] as const;

export const Variants = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {variants.map((variant) => (
      <TextField key={variant} variant={variant} placeholder={variant} />
    ))}
  </Box>
);

export const Error: Story = {
  args: {
    error: true,
    placeholder: "Error",
  },
};

export const FullWidth: Story = {
  parameters: {
    layout: "padded",
  },
  args: {
    fullWidth: true,
    placeholder: "Full width",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: "Disabled",
  },
};
