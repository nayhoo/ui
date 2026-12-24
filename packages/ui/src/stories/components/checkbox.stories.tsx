import { Box } from "@/components/box";
import { Checkbox } from "@/components/checkbox";
import { Form } from "@/components/form";
import { FormControl } from "@radix-ui/react-form";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole("checkbox");

    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
  },
};

const sizes = ["1", "2"] as const;

export const Sizes = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {sizes.map((size) => (
      <Checkbox key={size} size={size} />
    ))}
  </Box>
);

export const WithForm = () => {
  return (
    <Form>
      <Form.Field name="compact">
        <Box align="center" display="flex" gap="2">
          <FormControl asChild>
            <Checkbox />
          </FormControl>
          <Form.Label>Compact</Form.Label>
        </Box>
      </Form.Field>
    </Form>
  );
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Error = () => <Checkbox data-invalid />;
