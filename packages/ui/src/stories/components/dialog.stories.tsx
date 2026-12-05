import { Button } from "@/components/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/dialog";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  subcomponents: {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogBody,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  },
  args: {
    children: (
      <>
        <DialogTrigger asChild>
          <Button>Open dialog</Button>
        </DialogTrigger>

        <DialogContent size="1">
          <DialogHeader>
            <DialogTitle>Title</DialogTitle>
          </DialogHeader>

          <DialogBody>
            <DialogDescription>Description</DialogDescription>
          </DialogBody>

          <DialogFooter>
            <DialogClose asChild>
              <Button>Cancel</Button>
            </DialogClose>

            <Button sentiment="brand" variant="solid">
              Submit
            </Button>
          </DialogFooter>
        </DialogContent>
      </>
    ),
  },
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};
