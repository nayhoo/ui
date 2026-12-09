import { Box } from "@/components/box";
import { Button } from "@/components/button";
import {
  ToastAction,
  ToastCard,
  ToastProvider,
  useToast,
} from "@/providers/toast-provider";
import type { Meta, StoryObj } from "@storybook/react-vite";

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
