import { Box } from "@/components/box";
import { Container, ContainerProps } from "@/components/container";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Container",
  component: Container,
  parameters: {
    layout: "padded",
  },
  args: {
    style: {
      height: "200px",
      outline: "1px solid #0000ff",
    },
  },
} satisfies Meta<typeof Container>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

const sizes = ["1", "2", "3", "4"] as const;

export const Sizes = (args: ContainerProps) => (
  <Box align="center" direction="column" display="flex" gap="2">
    {sizes.map((size) => (
      <Container key={size} size={size} {...args} />
    ))}
  </Box>
);
