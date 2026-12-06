import { Image } from "@/components/image";
import swampJPG from "@/stories/static/DSC00030.JPG";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Image",
  component: Image,
  args: {
    alt: "The swamp",
    src: swampJPG,
  },
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};
