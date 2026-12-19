import { Card } from "@/components/card";
import { Heading } from "@/components/heading";
import { Text } from "@/components/text";
import type { Meta, StoryObj } from "@storybook/react-vite";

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
