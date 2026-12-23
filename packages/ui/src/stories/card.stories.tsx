import { Card } from "@/components/card";
import { Heading } from "@/components/heading";
import { Text } from "@/components/text";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

const meta = {
  title: "Components/Card",
  component: Card,
  args: {
    children: (
      <>
        <Heading as="h6">Ninten</Heading>
        <Text>He lives together with his mother, his sisters and his dog.</Text>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Ninten" })).toBeVisible();
    await expect(canvas.getByText(/lives together with/i)).toBeVisible();
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

/** Use `asChild` with a nested `<a>` element */
export const LinkCard = () => {
  return (
    <Card asChild>
      <a href="/">
        <Heading as="h6">Ninten</Heading>
        <Text>He lives together with his mother, his sisters and his dog.</Text>
      </a>
    </Card>
  );
};
