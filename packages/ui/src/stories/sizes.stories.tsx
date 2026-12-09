import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badge";
import { Box } from "@/components/box";
import { Button } from "@/components/button";
import { Checkbox } from "@/components/checkbox";
import { IconButton } from "@/components/icon-button";
import { Link } from "@/components/link";
import { NavigationMenu } from "@/components/navigation-menu";
import { RadioGroup } from "@/components/radio-group";
import { Select } from "@/components/select";
import { Spinner } from "@/components/spinner";
import { Switch } from "@/components/switch";
import { Text } from "@/components/text";
import { TextField } from "@/components/text-field";
import { Meta } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Sizes",
  parameters: {
    layout: "padded",
  },
  tags: ["!dev"],
} satisfies Meta;

export default meta;

export const Size1 = () => (
  <Box align="center" display="flex" gap="2">
    <Badge size="1">Badge</Badge>
    <Checkbox size="1" />
    <RadioGroup size="1">
      <RadioGroup.Item value="default" />
    </RadioGroup>
    <Switch size="1" />
    <Avatar size="1" fallback="TK" />
    <Button size="1">Button</Button>
    <IconButton size="1">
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
    </IconButton>
    <Select>
      <Select.Trigger size="1">
        <Select.Value placeholder="Select" />
      </Select.Trigger>
      <Select.Content size="1">
        <Select.Item value="ninten">Ninten</Select.Item>
      </Select.Content>
    </Select>
    <NavigationMenu key="navigation-menu" size="1">
      <NavigationMenu.List>
        <NavigationMenu.Link>Home</NavigationMenu.Link>
        <NavigationMenu.Link>Projects</NavigationMenu.Link>
        <NavigationMenu.Link>Art</NavigationMenu.Link>
      </NavigationMenu.List>
    </NavigationMenu>
    <TextField size="1" placeholder="Text field" />
    <Link size="1">Link</Link>
    <Text size="1">Text</Text>
    <Spinner size="1" />
  </Box>
);

export const Size2 = () => (
  <Box align="center" display="flex" gap="2">
    <Badge size="2">Badge</Badge>
    <Checkbox size="2" />
    <RadioGroup size="2">
      <RadioGroup.Item value="default" />
    </RadioGroup>
    <Switch size="2" />
    <Avatar size="2" fallback="TK" />
    <Button size="2">Button</Button>
    <IconButton size="2">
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
    </IconButton>
    <Select>
      <Select.Trigger size="2">
        <Select.Value placeholder="Select" />
      </Select.Trigger>
      <Select.Content size="2">
        <Select.Item value="ninten">Ninten</Select.Item>
      </Select.Content>
    </Select>
    <NavigationMenu key="navigation-menu" size="2">
      <NavigationMenu.List>
        <NavigationMenu.Link>Home</NavigationMenu.Link>
        <NavigationMenu.Link>Projects</NavigationMenu.Link>
        <NavigationMenu.Link>Art</NavigationMenu.Link>
      </NavigationMenu.List>
    </NavigationMenu>
    <TextField size="2" placeholder="Text field" />
    <Link size="2">Link</Link>
    <Text size="2">Text</Text>
    <Spinner size="2" />
  </Box>
);

export const Size3 = () => (
  <Box align="center" display="flex" gap="2">
    <Avatar size="3" fallback="TK" />
    <Button size="3">Button</Button>
    <IconButton size="3">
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
    </IconButton>
    <NavigationMenu key="navigation-menu" size="3">
      <NavigationMenu.List>
        <NavigationMenu.Link>Home</NavigationMenu.Link>
        <NavigationMenu.Link>Projects</NavigationMenu.Link>
        <NavigationMenu.Link>Art</NavigationMenu.Link>
      </NavigationMenu.List>
    </NavigationMenu>
    <TextField size="3" placeholder="Text field" />
    <Link size="3">Link</Link>
    <Text size="3">Text</Text>
    <Spinner size="3" />
  </Box>
);
