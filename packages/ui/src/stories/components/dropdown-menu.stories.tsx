import { Box } from "@/components/box";
import { Button } from "@/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/dropdown-menu";
import { IconButton } from "@/components/icon-button";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/DropdownMenu",
  component: DropdownMenu,
  subcomponents: {
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuSeparator,
  },
  args: {
    children: (
      <>
        <DropdownMenuTrigger asChild>
          <IconButton round>
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.5 3C1.22386 3 1 3.22386 1 3.5C1 3.77614 1.22386 4 1.5 4H13.5C13.7761 4 14 3.77614 14 3.5C14 3.22386 13.7761 3 13.5 3H1.5ZM1 7.5C1 7.22386 1.22386 7 1.5 7H13.5C13.7761 7 14 7.22386 14 7.5C14 7.77614 13.7761 8 13.5 8H1.5C1.22386 8 1 7.77614 1 7.5ZM1 11.5C1 11.2239 1.22386 11 1.5 11H13.5C13.7761 11 14 11.2239 14 11.5C14 11.7761 13.7761 12 13.5 12H1.5C1.22386 12 1 11.7761 1 11.5Z"
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
              ></path>
            </svg>
          </IconButton>
        </DropdownMenuTrigger>

        <DropdownMenuContent>
          <DropdownMenuItem>
            New Tab <div>⌘+T</div>
          </DropdownMenuItem>
          <DropdownMenuItem>
            New Window <div>⌘+N</div>
          </DropdownMenuItem>
          <DropdownMenuItem disabled>
            New Private Window <div>⇧+⌘+N</div>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem>
            Show Bookmarks <div>⌘+B</div>
          </DropdownMenuItem>
          <DropdownMenuItem>Show Full URLs</DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuLabel>People</DropdownMenuLabel>
          <DropdownMenuItem>Pedro Duarte</DropdownMenuItem>
          <DropdownMenuItem>Colm Tuite</DropdownMenuItem>
        </DropdownMenuContent>
      </>
    ),
  },
} satisfies Meta<typeof DropdownMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

const sizes = ["1", "2"] as const;

export const Sizes = () => {
  return (
    <Box align="center" display="flex" gap="2" wrap="wrap">
      {sizes.map((size) => (
        <DropdownMenu key={size}>
          <DropdownMenuTrigger asChild>
            <Button>Size {size}</Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent size={size}>
            <DropdownMenuItem>
              New Tab <div>⌘+T</div>
            </DropdownMenuItem>
            <DropdownMenuItem>
              New Window <div>⌘+N</div>
            </DropdownMenuItem>
            <DropdownMenuItem disabled>
              New Private Window <div>⇧+⌘+N</div>
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem>
              Show Bookmarks <div>⌘+B</div>
            </DropdownMenuItem>
            <DropdownMenuItem>Show Full URLs</DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuLabel>People</DropdownMenuLabel>
            <DropdownMenuItem>Pedro Duarte</DropdownMenuItem>
            <DropdownMenuItem>Colm Tuite</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </Box>
  );
};
