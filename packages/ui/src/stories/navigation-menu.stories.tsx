import { Box } from "@/components/box";
import { NavigationMenu } from "@/components/navigation-menu";
import type { Meta, StoryObj } from "@storybook/react-vite";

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
          <NavigationMenu.Link>Home</NavigationMenu.Link>
          <NavigationMenu.Link active>Projects</NavigationMenu.Link>
          <NavigationMenu.Link>Blog</NavigationMenu.Link>
          <NavigationMenu.Link>Art</NavigationMenu.Link>
        </NavigationMenu.List>
      </>
    ),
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
          <NavigationMenu.Link>Home</NavigationMenu.Link>
          <NavigationMenu.Link active>Projects</NavigationMenu.Link>
          <NavigationMenu.Link>Blog</NavigationMenu.Link>
          <NavigationMenu.Link>Art</NavigationMenu.Link>
        </NavigationMenu.List>
      </NavigationMenu>

      <NavigationMenu size="2">
        <NavigationMenu.List>
          <NavigationMenu.Link>Home</NavigationMenu.Link>
          <NavigationMenu.Link active>Projects</NavigationMenu.Link>
          <NavigationMenu.Link>Blog</NavigationMenu.Link>
          <NavigationMenu.Link>Art</NavigationMenu.Link>
        </NavigationMenu.List>
      </NavigationMenu>
    </Box>
  );
};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
  },
};
