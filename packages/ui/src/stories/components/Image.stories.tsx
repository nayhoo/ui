import { Image } from "@/components/image";
import swampJPG from "@/stories/static/DSC00030.JPG";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

const meta = {
  title: "Components/Image",
  component: Image,
  args: {
    alt: "The swamp",
    src: swampJPG,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("img", { name: "The swamp" })).toBeVisible();
  },
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};
