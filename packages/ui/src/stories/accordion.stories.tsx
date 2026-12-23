import { Accordion } from "@/components/accordion";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  subcomponents: {
    "Accordion.Content": Accordion.Content,
    "Accordion.Item": Accordion.Item,
    "Accordion.Trigger": Accordion.Trigger,
  },
  parameters: {
    layout: "padded",
  },
  args: {
    children: (
      <>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>What is an accordion?</Accordion.Trigger>
          <Accordion.Content>
            An accordion is a vertically stacked set of interactive headings
            that each contain a title, content snippet, or thumbnail
            representing a section of content. The headings function as controls
            that enable users to reveal or hide their associated sections of
            content.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="item-2">
          <Accordion.Trigger>How does it work?</Accordion.Trigger>
          <Accordion.Content>
            When a user clicks on a heading, the associated section of content
            either expands or collapses, allowing users to navigate through
            different sections of content without having to scroll through a
            long page.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="item-3">
          <Accordion.Trigger>When to use accordions?</Accordion.Trigger>
          <Accordion.Content>
            Accordions are useful when you have a lot of content to display in a
            limited space, such as FAQs, product details, or any information
            that can be organized into collapsible sections.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="item-4">
          <Accordion.Trigger>Accessibility considerations</Accordion.Trigger>
          <Accordion.Content>
            Accordions should be keyboard accessible, with proper ARIA
            attributes, and should provide clear visual indicators for
            expanded/collapsed states. Screen readers should be able to navigate
            through the accordion items and understand their current state.
          </Accordion.Content>
        </Accordion.Item>
      </>
    ),
    collapsible: true,
  },
} satisfies Meta<typeof Accordion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: "What is an accordion?",
    });

    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("data-state", "open");
  },
};
