import { Box } from "@/components/box";
import { Select } from "@/components/select";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

const meta = {
  title: "Components/Select",
  component: Select,
  subcomponents: {
    "Select.Trigger": Select.Trigger,
    "Select.Value": Select.Value,
    "Select.Content": Select.Content,
    "Select.Item": Select.Item,
    "Select.Group": Select.Group,
    "Select.Label": Select.Label,
    "Select.Separator": Select.Separator,
  },
  args: {
    children: (
      <>
        <Select.Trigger>
          <Select.Value placeholder="Select an item" />
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            <Select.Label>Fruits</Select.Label>
            <Select.Item value="apple">Apple</Select.Item>
            <Select.Item value="banana">Banana</Select.Item>
            <Select.Item value="blueberry">Blueberry</Select.Item>
            <Select.Item value="grapes">Grapes</Select.Item>
            <Select.Item value="pineapple">Pineapple</Select.Item>
          </Select.Group>

          <Select.Separator />

          <Select.Group>
            <Select.Label>Vegetables</Select.Label>
            <Select.Item value="aubergine">Aubergine</Select.Item>
            <Select.Item value="broccoli">Broccoli</Select.Item>
            <Select.Item value="carrot" disabled>
              Carrot
            </Select.Item>
            <Select.Item value="courgette">Courgette</Select.Item>
            <Select.Item value="leek">Leek</Select.Item>
          </Select.Group>
        </Select.Content>
      </>
    ),
  },
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  play: async ({ canvasElement }) => {
    const trigger =
      canvasElement.querySelector<HTMLElement>('[role="combobox"]');

    await expect(trigger).not.toBeNull();
    await userEvent.click(trigger!);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
};

const sizes = ["1", "2"] as const;

export const Sizes = () => {
  return (
    <Box align="center" display="flex" gap="2" wrap="wrap">
      {sizes.map((size) => (
        <Select key={size}>
          <Select.Trigger size={size}>
            <Select.Value placeholder={`Size ${size}`} />
          </Select.Trigger>
          <Select.Content size={size}>
            <Select.Group>
              <Select.Label>Fruits</Select.Label>
              <Select.Item value="apple">Apple</Select.Item>
              <Select.Item value="banana">Banana</Select.Item>
              <Select.Item value="blueberry">Blueberry</Select.Item>
              <Select.Item value="grapes">Grapes</Select.Item>
              <Select.Item value="pineapple">Pineapple</Select.Item>
            </Select.Group>

            <Select.Separator />

            <Select.Group>
              <Select.Label>Vegetables</Select.Label>
              <Select.Item value="aubergine">Aubergine</Select.Item>
              <Select.Item value="broccoli">Broccoli</Select.Item>
              <Select.Item value="carrot" disabled>
                Carrot
              </Select.Item>
              <Select.Item value="courgette">Courgette</Select.Item>
              <Select.Item value="leek">Leek</Select.Item>
            </Select.Group>
          </Select.Content>
        </Select>
      ))}
    </Box>
  );
};

const variants = ["bordered", "ghost"] as const;

export const Variants = () => {
  return (
    <Box align="center" display="flex" gap="2" wrap="wrap">
      {variants.map((variant) => (
        <Select key={variant}>
          <Select.Trigger variant={variant}>
            <Select.Value placeholder={variant} />
          </Select.Trigger>
          <Select.Content>
            <Select.Group>
              <Select.Label>Fruits</Select.Label>
              <Select.Item value="apple">Apple</Select.Item>
              <Select.Item value="banana">Banana</Select.Item>
              <Select.Item value="blueberry">Blueberry</Select.Item>
              <Select.Item value="grapes">Grapes</Select.Item>
              <Select.Item value="pineapple">Pineapple</Select.Item>
            </Select.Group>

            <Select.Separator />

            <Select.Group>
              <Select.Label>Vegetables</Select.Label>
              <Select.Item value="aubergine">Aubergine</Select.Item>
              <Select.Item value="broccoli">Broccoli</Select.Item>
              <Select.Item value="carrot" disabled>
                Carrot
              </Select.Item>
              <Select.Item value="courgette">Courgette</Select.Item>
              <Select.Item value="leek">Leek</Select.Item>
            </Select.Group>
          </Select.Content>
        </Select>
      ))}
    </Box>
  );
};

export const Popper = () => {
  return (
    <Select>
      <Select.Trigger>
        <Select.Value placeholder="Popper" />
      </Select.Trigger>
      <Select.Content position="popper">
        <Select.Group>
          <Select.Label>Fruits</Select.Label>
          <Select.Item value="apple">Apple</Select.Item>
          <Select.Item value="banana">Banana</Select.Item>
          <Select.Item value="blueberry">Blueberry</Select.Item>
          <Select.Item value="grapes">Grapes</Select.Item>
          <Select.Item value="pineapple">Pineapple</Select.Item>
        </Select.Group>

        <Select.Separator />

        <Select.Group>
          <Select.Label>Vegetables</Select.Label>
          <Select.Item value="aubergine">Aubergine</Select.Item>
          <Select.Item value="broccoli">Broccoli</Select.Item>
          <Select.Item value="carrot" disabled>
            Carrot
          </Select.Item>
          <Select.Item value="courgette">Courgette</Select.Item>
          <Select.Item value="leek">Leek</Select.Item>
        </Select.Group>
      </Select.Content>
    </Select>
  );
};
