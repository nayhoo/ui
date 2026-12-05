import { Image } from "@/components/image";
import type { Meta, StoryObj } from "@storybook/react-vite";
import swampJPG from "../static/DSC00030.JPG";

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
