import { type Meta, type StoryObj } from "@storybook/react-vite";
import { CatalogTemplate } from "./catalog.stories.template";

type Story = StoryObj<typeof CatalogTemplate>;

export default {
  title: "Catalog",
} satisfies Meta<typeof CatalogTemplate>;

export const Catalog: Story = {
  render: () => <CatalogTemplate />,
  parameters: {
    layout: "padded",
  },
  tags: ["!dev"],
};
