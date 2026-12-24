import { Box } from "@/components/box";
import { NavigationMenu } from "@/components/navigation-menu";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

const meta = {
  title: "Components/NavigationMenu",
  component: NavigationMenu,
  subcomponents: {
    "NavigationMenu.List": NavigationMenu.List,
    "NavigationMenu.Link": NavigationMenu.Link,
  },
  args: {
    children: (
      <>
        <NavigationMenu.List>
          <NavigationMenu.Link href="/">Home</NavigationMenu.Link>
          <NavigationMenu.Link href="/">Projects</NavigationMenu.Link>
          <NavigationMenu.Link href="/">Art</NavigationMenu.Link>
        </NavigationMenu.List>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const navigations = canvasElement.querySelectorAll("nav");
    await expect(navigations.length).toBeGreaterThan(0);
  },
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

export const Sizes = () => {
  return (
    <Box align="center" display="flex" gap="2" wrap="wrap">
      <NavigationMenu size="1">
        <NavigationMenu.List>
          <NavigationMenu.Link href="/">Home</NavigationMenu.Link>
          <NavigationMenu.Link href="/">Projects</NavigationMenu.Link>
          <NavigationMenu.Link href="/">Art</NavigationMenu.Link>
        </NavigationMenu.List>
      </NavigationMenu>

      <NavigationMenu size="2">
        <NavigationMenu.List>
          <NavigationMenu.Link href="/">Home</NavigationMenu.Link>
          <NavigationMenu.Link href="/">Projects</NavigationMenu.Link>
          <NavigationMenu.Link href="/">Art</NavigationMenu.Link>
        </NavigationMenu.List>
      </NavigationMenu>

      <NavigationMenu size="3">
        <NavigationMenu.List>
          <NavigationMenu.Link href="/">Home</NavigationMenu.Link>
          <NavigationMenu.Link href="/">Projects</NavigationMenu.Link>
          <NavigationMenu.Link href="/">Art</NavigationMenu.Link>
        </NavigationMenu.List>
      </NavigationMenu>
    </Box>
  );
};

/** Spans the full width of the container */
export const Vertical: Story = {
  parameters: {
    layout: "padded",
  },
  args: {
    orientation: "vertical",
  },
};

/** `active` on the `NavigationMenu.Link` can be used to identify the link as the currently active page */
export const Active = () => {
  return (
    <NavigationMenu>
      <NavigationMenu.List>
        <NavigationMenu.Link href="/">Home</NavigationMenu.Link>
        <NavigationMenu.Link href="/">Projects</NavigationMenu.Link>
        <NavigationMenu.Link active href="/">
          Art
        </NavigationMenu.Link>
      </NavigationMenu.List>
    </NavigationMenu>
  );
};
