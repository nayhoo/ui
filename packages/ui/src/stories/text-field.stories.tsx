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
  <Box align="center" display="flex" gap="2">
    {sizes.map((size) => (
      <TextField key={size} placeholder={`Size ${size}`} size={size} />
    ))}
  </Box>
);

const cursors = ["text", "default"] as const;

export const Cursors = () => (
  <Box align="center" display="flex" gap="2">
    {cursors.map((cursor) => (
      <TextField
        key={cursor}
        cursor={cursor}
        placeholder={`Cursor ${cursor}`}
      />
    ))}
  </Box>
);

const variants = ["bordered", "ghost"] as const;

export const Variants = () => (
  <Box align="center" display="flex" gap="2">
    {variants.map((variant) => (
      <TextField
        key={variant}
        variant={variant}
        placeholder={`Variant ${variant}`}
      />
    ))}
  </Box>
);

export const Error: Story = {
  args: {
    error: true,
    placeholder: "Error",
  },
};
