import { Box } from "@/components/box";
import { Button } from "@/components/button";
import { DropdownMenu } from "@/components/dropdown-menu";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Components/DropdownMenu",
  component: DropdownMenu,
  subcomponents: {
    "DropdownMenu.Trigger": DropdownMenu.Trigger,
    "DropdownMenu.Content": DropdownMenu.Content,
    "DropdownMenu.Item": DropdownMenu.Item,
    "DropdownMenu.Group": DropdownMenu.Group,
    "DropdownMenu.Label": DropdownMenu.Label,
    "DropdownMenu.Separator": DropdownMenu.Separator,
  },
  args: {
    children: (
      <>
        <DropdownMenu>
          <DropdownMenu.Trigger asChild>
            <Button variant="ghost">File</Button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Content>
            <DropdownMenu.Item>
              New Tab <div>⌘+T</div>
            </DropdownMenu.Item>
            <DropdownMenu.Item>
              New Window <div>⌘+N</div>
            </DropdownMenu.Item>
            <DropdownMenu.Item disabled>
              New Private Window <div>⇧+⌘+N</div>
            </DropdownMenu.Item>

            <DropdownMenu.Separator />

            <DropdownMenu.Item>
              Save <div>⌘+S</div>
            </DropdownMenu.Item>
            <DropdownMenu.Item>
              Save as <div>⇧+⌘+S</div>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
      </>
    ),
  },
} satisfies Meta<typeof DropdownMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "File" }));
    await expect(
      within(document.body).findByText("New Tab"),
    ).resolves.toBeInTheDocument();
  },
};

const sizes = ["1", "2"] as const;

export const Sizes = () => {
  return (
    <Box align="center" display="flex" gap="2" wrap="wrap">
      {sizes.map((size) => (
        <DropdownMenu key={size}>
          <DropdownMenu.Trigger asChild>
            <Button size={size} variant="ghost">
              File
            </Button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Content size={size}>
            <DropdownMenu.Item>
              New Tab <div>⌘+T</div>
            </DropdownMenu.Item>
            <DropdownMenu.Item>
              New Window <div>⌘+N</div>
            </DropdownMenu.Item>
            <DropdownMenu.Item disabled>
              New Private Window <div>⇧+⌘+N</div>
            </DropdownMenu.Item>

            <DropdownMenu.Separator />

            <DropdownMenu.Item>
              Save <div>⌘+S</div>
            </DropdownMenu.Item>
            <DropdownMenu.Item>
              Save as <div>⇧+⌘+S</div>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
      ))}
    </Box>
  );
};
