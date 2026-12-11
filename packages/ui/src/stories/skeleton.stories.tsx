import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badge";
import { Box } from "@/components/box";
import { Button } from "@/components/button";
import { Checkbox } from "@/components/checkbox";
import { Heading } from "@/components/heading";
import { IconButton } from "@/components/icon-button";
import { Link } from "@/components/link";
import { RadioGroup } from "@/components/radio-group";
import { Skeleton, SkeletonProps } from "@/components/skeleton";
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

export const Elements = ({ ...args }: SkeletonProps) => {
  return (
    <Box direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton {...args}>
          <Avatar size="1" fallback="TK" />
        </Skeleton>
        <Skeleton {...args}>
          <Avatar size="2" fallback="TK" />
        </Skeleton>
        <Skeleton {...args}>
          <Avatar size="3" fallback="TK" />
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton {...args}>
          <Badge size="1">Badge</Badge>
        </Skeleton>
        <Skeleton {...args}>
          <Badge size="2">Badge</Badge>
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton {...args}>
          <Button size="1">Button</Button>
        </Skeleton>
        <Skeleton {...args}>
          <Button size="2">Button</Button>
        </Skeleton>
        <Skeleton {...args}>
          <Button size="3">Button</Button>
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton {...args}>
          <Checkbox size="1" />
        </Skeleton>
        <Skeleton {...args}>
          <Checkbox size="2" />
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton {...args} text>
          <Heading as="h1">Heading</Heading>
        </Skeleton>
        <Skeleton {...args} text>
          <Heading as="h2">Heading</Heading>
        </Skeleton>
        <Skeleton {...args} text>
          <Heading as="h3">Heading</Heading>
        </Skeleton>
        <Skeleton {...args} text>
          <Heading as="h4">Heading</Heading>
        </Skeleton>
        <Skeleton {...args} text>
          <Heading as="h5">Heading</Heading>
        </Skeleton>
        <Skeleton {...args} text>
          <Heading as="h6">Heading</Heading>
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton {...args}>
          <IconButton size="1">{/* Icon */}</IconButton>
        </Skeleton>
        <Skeleton {...args}>
          <IconButton size="2">{/* Icon */}</IconButton>
        </Skeleton>
        <Skeleton {...args}>
          <IconButton size="3">{/* Icon */}</IconButton>
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton {...args} text>
          <Link size="1">Link</Link>
        </Skeleton>
        <Skeleton {...args} text>
          <Link size="2">Link</Link>
        </Skeleton>
        <Skeleton {...args} text>
          <Link size="3">Link</Link>
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <RadioGroup size="1">
          <Skeleton {...args}>
            <RadioGroup.Item value="default" />
          </Skeleton>
        </RadioGroup>

        <RadioGroup size="2">
          <Skeleton {...args}>
            <RadioGroup.Item value="default" />
          </Skeleton>
        </RadioGroup>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton {...args}>
          <Switch size="1" />
        </Skeleton>
        <Skeleton {...args}>
          <Switch size="2" />
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton {...args}>
          <TextField size="1" />
        </Skeleton>
        <Skeleton {...args}>
          <TextField size="2" />
        </Skeleton>
        <Skeleton {...args}>
          <TextField size="3" />
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton {...args} text>
          <Text size="1">Text</Text>
        </Skeleton>
        <Skeleton {...args} text>
          <Text size="2">Text</Text>
        </Skeleton>
        <Skeleton {...args} text>
          <Text size="3">Text</Text>
        </Skeleton>
        <Skeleton {...args} text>
          <Text size="4">Text</Text>
        </Skeleton>
        <Skeleton {...args} text>
          <Text size="5">Text</Text>
        </Skeleton>
        <Skeleton {...args} text>
          <Text size="6">Text</Text>
        </Skeleton>
        <Skeleton {...args} text>
          <Text size="7">Text</Text>
        </Skeleton>
        <Skeleton {...args} text>
          <Text size="8">Text</Text>
        </Skeleton>
        <Skeleton {...args} text>
          <Text size="9">Text</Text>
        </Skeleton>
      </Box>

      <Box>
        <Skeleton {...args} text>
          Standalone
        </Skeleton>
      </Box>
    </Box>
  );
};
