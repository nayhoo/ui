import { Box } from "@/components/box";
import { Form } from "@/components/form";
import { RadioGroup } from "@/components/radio-group";
import { Text } from "@/components/text";
import { FormControl } from "@radix-ui/react-form";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  args: {
    children: <RadioGroup.Item value="default" />,
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getByRole("radio");

    await userEvent.click(radio);
    await expect(radio).toBeChecked();
  },
};

const sizes = ["1", "2"] as const;

export const Sizes = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {sizes.map((size) => (
      <RadioGroup key={size} size={size}>
        <RadioGroup.Item id={`r${size}`} value="default" />
      </RadioGroup>
    ))}
  </Box>
);

export const WithForm = () => {
  return (
    <Form>
      <Form.Field name="default">
        <Form.Label>Theme</Form.Label>
        <FormControl asChild>
          <RadioGroup>
            <Box align="center" display="flex" gap="2">
              <RadioGroup.Item id="s1" value="system" />
              <Text asChild color="subtle" weight="medium">
                <label htmlFor="s1">System</label>
              </Text>
            </Box>

            <Box align="center" display="flex" gap="2">
              <RadioGroup.Item id="s2" value="light" />
              <Text asChild color="subtle" weight="medium">
                <label htmlFor="s2">Light</label>
              </Text>
            </Box>

            <Box align="center" display="flex" gap="2">
              <RadioGroup.Item id="s3" value="dark" />
              <Text asChild color="subtle" weight="medium">
                <label htmlFor="s3">Dark</label>
              </Text>
            </Box>
          </RadioGroup>
        </FormControl>
      </Form.Field>
    </Form>
  );
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Error = () => {
  return (
    <RadioGroup data-invalid>
      <RadioGroup.Item value="default" />
    </RadioGroup>
  );
};
