import { Button } from "@/components/button";
import { Dialog } from "@/components/dialog";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  subcomponents: {
    "Dialog.Close": Dialog.Close,
    "Dialog.Content": Dialog.Content,
    "Dialog.Description": Dialog.Description,
    "Dialog.Footer": Dialog.Footer,
    "Dialog.Body": Dialog.Body,
    "Dialog.Header": Dialog.Header,
    "Dialog.Title": Dialog.Title,
    "Dialog.Trigger": Dialog.Trigger,
  },
  args: {
    children: (
      <>
        <Dialog.Trigger asChild>
          <Button>Open dialog</Button>
        </Dialog.Trigger>

        <Dialog.Content size="1">
          <Dialog.Header>
            <Dialog.Title>Title</Dialog.Title>
          </Dialog.Header>

          <Dialog.Body>
            <Dialog.Description>Description</Dialog.Description>
          </Dialog.Body>

          <Dialog.Footer>
            <Dialog.Close asChild>
              <Button>Cancel</Button>
            </Dialog.Close>

            <Button sentiment="brand" variant="solid">
              Submit
            </Button>
          </Dialog.Footer>
        </Dialog.Content>
      </>
    ),
  },
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const openButton = canvas.getByRole("button", { name: "Open dialog" });

    await userEvent.click(openButton);
    const dialog = await within(document.body).findByRole("dialog");
    await expect(dialog).toHaveAttribute("data-state", "open");

    await userEvent.click(
      within(document.body).getByRole("button", { name: "Cancel" }),
    );
  },
};
