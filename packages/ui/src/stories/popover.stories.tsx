import { Box } from "@/components/box";
import { Button } from "@/components/button";
import { Popover } from "@/components/popover";
import { Text } from "@/components/text";
import { TextField } from "@/components/text-field";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Components/Popover",
  component: Popover,
  subcomponents: {
    "Popover.Trigger": Popover.Trigger,
    "Popover.Content": Popover.Content,
    "Popover.Close": Popover.Close,
  },
  args: {
    children: (
      <>
        <Popover.Trigger asChild>
          <Button>Open popover</Button>
        </Popover.Trigger>

        <Popover.Content>
          <Box direction="column" display="flex" gap="2">
            <Text color="subtle">Your Name, Please</Text>
            <TextField placeholder="Ninten" />
          </Box>
        </Popover.Content>
      </>
    ),
  },
} satisfies Meta<typeof Popover>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Open popover" });

    await userEvent.click(trigger);
    await expect(
      within(document.body).getByPlaceholderText("Ninten"),
    ).toBeInTheDocument();
  },
};
