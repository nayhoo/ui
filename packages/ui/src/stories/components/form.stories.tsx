import { Box } from "@/components/box";
import { Button } from "@/components/button";
import { Form } from "@/components/form";
import { Link } from "@/components/link";
import { TextField } from "@/components/text-field";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Components/Form",
  component: Form,
  subcomponents: {
    "Form.Control": Form.Control,
    "Form.Field": Form.Field,
    "Form.Label": Form.Label,
    "Form.Message": Form.Message,
    "Form.Submit": Form.Submit,
  },
  args: {
    children: (
      <>
        <Form.Field name="username">
          <Box align="baseline" display="flex" justify="between" gap="2">
            <Form.Label>Email or Username</Form.Label>
            <Form.Message match="valueMissing">
              This field is required
            </Form.Message>
          </Box>
          <Form.Control asChild>
            <TextField required type="text" />
          </Form.Control>
        </Form.Field>

        <Form.Field name="password">
          <Box align="baseline" display="flex" justify="between" gap="2">
            <Form.Label>Password</Form.Label>
            <Form.Message match="valueMissing">
              This field is required
            </Form.Message>
          </Box>
          <Form.Control asChild>
            <TextField required type="password" />
          </Form.Control>
        </Form.Field>

        <Link size="1">Forget password?</Link>

        <Form.Submit asChild>
          <Button fullWidth sentiment="brand" variant="solid">
            Log in
          </Button>
        </Form.Submit>
      </>
    ),
    onSubmit: (e) => {
      e.preventDefault();
    },
    style: {
      minWidth: "240px",
    },
  },
} satisfies Meta<typeof Form>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const submit = canvas.getByRole("button", { name: "Log in" });

    await userEvent.click(submit);
    await expect(canvas.getAllByText("This field is required")).toHaveLength(2);
  },
};
