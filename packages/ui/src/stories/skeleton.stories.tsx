import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badge";
import { Box } from "@/components/box";
import { Button } from "@/components/button";
import { Checkbox } from "@/components/checkbox";
import { Heading } from "@/components/heading";
import { IconButton } from "@/components/icon-button";
import { Link } from "@/components/link";
import { Skeleton } from "@/components/skeleton";
import { Switch } from "@/components/switch";
import { Text } from "@/components/text";
import { TextField } from "@/components/text-field";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  args: {
    style: {
      height: "50px",
      width: "50px",
    },
  },
};

const elements = [
  <Avatar key="avatar" />,
  <Badge key="badge">Badge</Badge>,
  <Button key="button">Button</Button>,
  <Checkbox key="checkbox" />,
  <Heading key="heading">Heading</Heading>,
  <IconButton key="icon-button"></IconButton>,
  <Link key="link">Link</Link>,
  <Switch key="switch" />,
  <TextField key="text-field" />,
  <Text key="text">Text</Text>,
] as const;

export const Elements = () => {
  return (
    <Box align="center" display="flex" gap="2" wrap="wrap">
      {elements.map((element, i) => (
        <Skeleton key={i}>{element}</Skeleton>
      ))}
    </Box>
  );
};
