import { Box } from "@/components/box";
import { Button } from "@/components/button";
import {
  Form,
  FormControl,
  FormField,
  FormLabel,
  FormMessage,
  FormSubmit,
} from "@/components/form";
import { Link } from "@/components/link";
import { TextField } from "@/components/text-field";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Form",
  component: Form,
  subcomponents: {
    FormControl,
    FormField,
    FormLabel,
    FormMessage,
    FormSubmit,
  },
  args: {
    children: (
      <>
        <FormField name="username">
          <Box align="baseline" display="flex" justify="between" gap="2">
            <FormLabel>Email or Username</FormLabel>
            <FormMessage match="valueMissing">
              This field is required
            </FormMessage>
          </Box>
          <FormControl asChild>
            <TextField required type="text" />
          </FormControl>
        </FormField>

        <FormField name="password">
          <Box align="baseline" display="flex" justify="between" gap="2">
            <FormLabel>Password</FormLabel>
            <FormMessage match="valueMissing">
              This field is required
            </FormMessage>
          </Box>
          <FormControl asChild>
            <TextField required type="password" />
          </FormControl>
        </FormField>

        <Link size="1">Forget password?</Link>

        <FormSubmit asChild>
          <Button fullWidth sentiment="brand" variant="solid">
            Log in
          </Button>
        </FormSubmit>
      </>
    ),
    onSubmit: (e) => {
      e.preventDefault();
    },
  },
} satisfies Meta<typeof Form>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};
