import { Box } from "@/components/box";
import { Button } from "@/components/button";
import {
  ToastAction,
  ToastCard,
  ToastProvider,
  useToast,
} from "@/providers/toast-provider";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Providers/Toast",
  component: ToastProvider,
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

const ToastButtons = () => {
  const toast = useToast();

  return (
    <Box display="flex" gap="2" wrap="wrap">
      <Button
        onClick={() =>
          toast({
            title: "Event Created",
            description: "Sunday, November 24 at 9:00 AM",
            action: (
              <ToastAction asChild altText="Undo (Alt+U)">
                <Button sentiment="positive" size="1">
                  Undo
                </Button>
              </ToastAction>
            ),
          })
        }
      >
        Default
      </Button>
      <Button
        onClick={() =>
          toast.success({
            description: "Event has been created",
            action: (
              <ToastAction asChild altText="Undo (Alt+U)">
                <Button sentiment="positive" size="1">
                  Undo
                </Button>
              </ToastAction>
            ),
          })
        }
      >
        Success
      </Button>
      <Button
        onClick={() =>
          toast.error({
            description: "The event could not be created",
          })
        }
      >
        Error
      </Button>
    </Box>
  );
};

export const UseToast: Story = {
  args: {
    children: <ToastButtons />,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("button", { name: "Default" }));
    await expect(
      within(document.body).findByText("Event Created"),
    ).resolves.toBeInTheDocument();

    await userEvent.click(canvas.getByRole("button", { name: "Success" }));
    await expect(
      within(document.body).findByText("Event has been created"),
    ).resolves.toBeInTheDocument();

    await userEvent.click(canvas.getByRole("button", { name: "Error" }));
    await expect(
      within(document.body).findByText("The event could not be created"),
    ).resolves.toBeInTheDocument();

    await userEvent.click(
      within(document.body).getAllByRole("button", { name: "Close" }).at(-1)!,
    );
  },
};

export const Default = () => (
  <ToastCard
    toast={{
      status: "default",
      title: "Event Created",
      description: "Sunday, November 24 at 9:00 AM",
      action: (
        <ToastAction asChild altText="Undo (Alt+U)">
          <Button sentiment="positive" size="1">
            Undo
          </Button>
        </ToastAction>
      ),
    }}
  />
);

export const Success = () => (
  <ToastCard
    toast={{
      status: "success",
      description: "Event has been created",
      action: (
        <ToastAction asChild altText="Undo (Alt+U)">
          <Button sentiment="positive" size="1">
            Undo
          </Button>
        </ToastAction>
      ),
    }}
  />
);

export const Error = () => (
  <ToastCard
    toast={{
      status: "error",
      description: "The event could not be created",
    }}
  />
);
