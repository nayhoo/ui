import { Avatar } from "@/components/avatar";
import { Box } from "@/components/box";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/dropdown-menu";
import { AvatarProps } from "@radix-ui/react-avatar";
import type { Meta, StoryObj } from "@storybook/react-vite";
import nintenPNG from "../static/ninten.png";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  args: {
    alt: "ninten",
    fallback: "N",
    src: nintenPNG,
  },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

export const Fallback: Story = {
  args: {
    src: undefined,
  },
};

const sizes = ["1", "2", "3"] as const;

export const Sizes = (args: AvatarProps) => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {sizes.map((size) => (
      <Avatar key={size} size={size} {...args} />
    ))}
  </Box>
);

export const Round: Story = {
  args: {
    round: true,
  },
};

export const Inactive: Story = {
  args: {
    inactive: true,
  },
};

export const Interactive = (args: AvatarProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar interactive {...args} />
      </DropdownMenuTrigger>

      <DropdownMenuContent size="1">
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
