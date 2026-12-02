import { Image } from "@/components/image";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Image",
  component: Image,
  args: {
    alt: "Fire",
    src: "https://timkinsman.com/_next/static/media/fire.6b56eeac.jpeg",
  },
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};
