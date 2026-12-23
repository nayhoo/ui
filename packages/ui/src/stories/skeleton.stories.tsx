import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badge";
import { Box } from "@/components/box";
import { Button } from "@/components/button";
import { Checkbox } from "@/components/checkbox";
import { Heading } from "@/components/heading";
import { IconButton } from "@/components/icon-button";
import { Link } from "@/components/link";
import { RadioGroup } from "@/components/radio-group";
import { Skeleton } from "@/components/skeleton";
import { Switch } from "@/components/switch";
import { Text } from "@/components/text";
import { TextField } from "@/components/text-field";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[aria-busy="true"]'),
    ).toBeInTheDocument();
  },
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  args: {
    children: "Skeleton",
    rounded: true,
  },
};

export const Avatars = () => {
  return (
    <Box align="center" direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton>
          <Avatar size="1" fallback="TK" />
        </Skeleton>
        <Skeleton>
          <Avatar size="2" fallback="TK" />
        </Skeleton>
        <Skeleton>
          <Avatar size="3" fallback="TK" />
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton loaded>
          <Avatar size="1" fallback="TK" />
        </Skeleton>
        <Skeleton loaded>
          <Avatar size="2" fallback="TK" />
        </Skeleton>
        <Skeleton loaded>
          <Avatar size="3" fallback="TK" />
        </Skeleton>
      </Box>
    </Box>
  );
};

export const Badges = () => {
  return (
    <Box align="center" direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton>
          <Badge size="1">Badge</Badge>
        </Skeleton>
        <Skeleton>
          <Badge size="2">Badge</Badge>
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton loaded>
          <Badge size="1">Badge</Badge>
        </Skeleton>
        <Skeleton loaded>
          <Badge size="2">Badge</Badge>
        </Skeleton>
      </Box>
    </Box>
  );
};

export const Buttons = () => {
  return (
    <Box align="center" direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton>
          <Button size="1">Button</Button>
        </Skeleton>
        <Skeleton>
          <Button size="2">Button</Button>
        </Skeleton>
        <Skeleton>
          <Button size="3">Button</Button>
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton loaded>
          <Button size="1">Button</Button>
        </Skeleton>
        <Skeleton loaded>
          <Button size="2">Button</Button>
        </Skeleton>
        <Skeleton loaded>
          <Button size="3">Button</Button>
        </Skeleton>
      </Box>
    </Box>
  );
};

export const Checkboxes = () => {
  return (
    <Box align="center" direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton>
          <Checkbox size="1" />
        </Skeleton>
        <Skeleton>
          <Checkbox size="2" />
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton loaded>
          <Checkbox size="1" />
        </Skeleton>
        <Skeleton loaded>
          <Checkbox size="2" />
        </Skeleton>
      </Box>
    </Box>
  );
};

export const Headings = () => {
  return (
    <Box align="center" direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton rounded>
          <Heading as="h1">Heading</Heading>
        </Skeleton>
        <Skeleton rounded>
          <Heading as="h2">Heading</Heading>
        </Skeleton>
        <Skeleton rounded>
          <Heading as="h3">Heading</Heading>
        </Skeleton>
        <Skeleton rounded>
          <Heading as="h4">Heading</Heading>
        </Skeleton>
        <Skeleton rounded>
          <Heading as="h5">Heading</Heading>
        </Skeleton>
        <Skeleton rounded>
          <Heading as="h6">Heading</Heading>
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton loaded rounded>
          <Heading as="h1">Heading</Heading>
        </Skeleton>
        <Skeleton loaded rounded>
          <Heading as="h2">Heading</Heading>
        </Skeleton>
        <Skeleton loaded rounded>
          <Heading as="h3">Heading</Heading>
        </Skeleton>
        <Skeleton loaded rounded>
          <Heading as="h4">Heading</Heading>
        </Skeleton>
        <Skeleton loaded rounded>
          <Heading as="h5">Heading</Heading>
        </Skeleton>
        <Skeleton loaded rounded>
          <Heading as="h6">Heading</Heading>
        </Skeleton>
      </Box>
    </Box>
  );
};

const RightArrowIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
    ></path>
  </svg>
);

export const IconButtons = () => {
  return (
    <Box align="center" direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton>
          <IconButton size="1">
            <RightArrowIcon />
          </IconButton>
        </Skeleton>
        <Skeleton>
          <IconButton size="2">
            <RightArrowIcon />
          </IconButton>
        </Skeleton>
        <Skeleton>
          <IconButton size="3">
            <RightArrowIcon />
          </IconButton>
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton loaded>
          <IconButton size="1">
            <RightArrowIcon />
          </IconButton>
        </Skeleton>
        <Skeleton loaded>
          <IconButton size="2">
            <RightArrowIcon />
          </IconButton>
        </Skeleton>
        <Skeleton loaded>
          <IconButton size="3">
            <RightArrowIcon />
          </IconButton>
        </Skeleton>
      </Box>
    </Box>
  );
};

export const Links = () => {
  return (
    <Box align="center" direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton rounded>
          <Link size="1">Link</Link>
        </Skeleton>
        <Skeleton rounded>
          <Link size="2">Link</Link>
        </Skeleton>
        <Skeleton rounded>
          <Link size="3">Link</Link>
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton loaded rounded>
          <Link size="1">Link</Link>
        </Skeleton>
        <Skeleton loaded rounded>
          <Link size="2">Link</Link>
        </Skeleton>
        <Skeleton loaded rounded>
          <Link size="3">Link</Link>
        </Skeleton>
      </Box>
    </Box>
  );
};

export const RadioGroups = () => {
  return (
    <Box align="center" direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <RadioGroup size="1">
          <Skeleton>
            <RadioGroup.Item value="default" />
          </Skeleton>
        </RadioGroup>

        <RadioGroup size="2">
          <Skeleton>
            <RadioGroup.Item value="default" />
          </Skeleton>
        </RadioGroup>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <RadioGroup size="1">
          <Skeleton loaded>
            <RadioGroup.Item value="default" />
          </Skeleton>
        </RadioGroup>

        <RadioGroup size="2">
          <Skeleton loaded>
            <RadioGroup.Item value="default" />
          </Skeleton>
        </RadioGroup>
      </Box>
    </Box>
  );
};

export const Switches = () => {
  return (
    <Box align="center" direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton>
          <Switch size="1" />
        </Skeleton>
        <Skeleton>
          <Switch size="2" />
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton loaded>
          <Switch size="1" />
        </Skeleton>
        <Skeleton loaded>
          <Switch size="2" />
        </Skeleton>
      </Box>
    </Box>
  );
};

// TODO: ::after doesn't work with text fields
export const TextFields = () => {
  return (
    <Box align="center" direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton>
          <TextField size="1" />
        </Skeleton>
        <Skeleton>
          <TextField size="2" />
        </Skeleton>
        <Skeleton>
          <TextField size="3" />
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton loaded>
          <TextField size="1" />
        </Skeleton>
        <Skeleton loaded>
          <TextField size="2" />
        </Skeleton>
        <Skeleton loaded>
          <TextField size="3" />
        </Skeleton>
      </Box>
    </Box>
  );
};

export const Texts = () => {
  return (
    <Box align="center" direction="column" display="flex" gap="2">
      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton rounded>
          <Text size="1">Text</Text>
        </Skeleton>
        <Skeleton rounded>
          <Text size="2">Text</Text>
        </Skeleton>
        <Skeleton rounded>
          <Text size="3">Text</Text>
        </Skeleton>
        <Skeleton rounded>
          <Text size="4">Text</Text>
        </Skeleton>
        <Skeleton rounded>
          <Text size="5">Text</Text>
        </Skeleton>
        <Skeleton rounded>
          <Text size="6">Text</Text>
        </Skeleton>
        <Skeleton rounded>
          <Text size="7">Text</Text>
        </Skeleton>
        <Skeleton rounded>
          <Text size="8">Text</Text>
        </Skeleton>
        <Skeleton rounded>
          <Text size="9">Text</Text>
        </Skeleton>
      </Box>

      <Box align="center" display="flex" gap="2" wrap="wrap">
        <Skeleton loaded rounded>
          <Text size="1">Text</Text>
        </Skeleton>
        <Skeleton loaded rounded>
          <Text size="2">Text</Text>
        </Skeleton>
        <Skeleton loaded rounded>
          <Text size="3">Text</Text>
        </Skeleton>
        <Skeleton loaded rounded>
          <Text size="4">Text</Text>
        </Skeleton>
        <Skeleton loaded rounded>
          <Text size="5">Text</Text>
        </Skeleton>
        <Skeleton loaded rounded>
          <Text size="6">Text</Text>
        </Skeleton>
        <Skeleton loaded rounded>
          <Text size="7">Text</Text>
        </Skeleton>
        <Skeleton loaded rounded>
          <Text size="8">Text</Text>
        </Skeleton>
        <Skeleton loaded rounded>
          <Text size="9">Text</Text>
        </Skeleton>
      </Box>
    </Box>
  );
};
