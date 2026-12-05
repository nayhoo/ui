import { Box } from "@/components/box";
import { Button } from "@/components/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/components/popover";
import { Text } from "@/components/text";
import { TextField } from "@/components/text-field";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Popover",
  component: Popover,
  subcomponents: {
    PopoverTrigger,
    PopoverContent,
    PopoverClose,
  },
  args: {
    children: (
      <>
        <PopoverTrigger asChild>
          <Button>Open popover</Button>
        </PopoverTrigger>

        <PopoverContent>
          <Box direction="column" display="flex" gap="2">
            <Text color="subtle">Your Name, Please</Text>
            <TextField placeholder="Ninten" />
          </Box>
        </PopoverContent>
      </>
    ),
  },
} satisfies Meta<typeof Popover>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};
