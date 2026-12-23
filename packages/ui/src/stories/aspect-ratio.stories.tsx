import { AspectRatio } from "@/components/aspect-ratio";
import { Image } from "@/components/image";
import swampJPG from "@/stories/static/DSC00030.JPG";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

const meta = {
  title: "Components/AspectRatio",
  component: AspectRatio,
  parameters: {
    layout: "padded",
  },
  args: {
    children: (
      <Image
        alt="The swamp"
        src={swampJPG}
        style={{ height: "100%", objectFit: "cover", width: "100%" }}
      />
    ),
  },
  argTypes: {
    ratio: {
      control: "number",
      type: "number",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("img", { name: "The swamp" })).toBeVisible();
  },
} satisfies Meta<typeof AspectRatio>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

export const ClassicPhoto: Story = {
  args: {
    ratio: 3 / 2,
  },
};

export const Anamorphic: Story = {
  args: {
    ratio: 2.39 / 1,
  },
};

export const Flat: Story = {
  args: {
    ratio: 1.85 / 1,
  },
};

export const Standard: Story = {
  args: {
    ratio: 4 / 3,
  },
};

export const Ultrawide: Story = {
  args: {
    ratio: 21 / 9,
  },
};

export const Vertical: Story = {
  args: {
    ratio: 9 / 16,
  },
};

export const Widescreen: Story = {
  args: {
    ratio: 16 / 9,
  },
};
