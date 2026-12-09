import { Box } from "@/components/box";
import { Text } from "@/components/text";
import { formLabel } from "@/theme/styles/form.css";
import { mergeClasses } from "@/utils/merge-classes";
import * as FormPrimitive from "@radix-ui/react-form";

export type FormProps = FormPrimitive.FormProps;

/**
 * Collect information from your users using validation rules
 *
 * ```tsx
 * import { Form } from "@nayhoo/ui/form"
 * ```
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-form
 */
const Form = (props: FormProps) => (
  <Box asChild display="grid" gap="2">
    <FormPrimitive.Root {...props} />
  </Box>
);

export type FormControlProps = FormPrimitive.FormControlProps;

const FormControl = (props: FormControlProps) => (
  <FormPrimitive.Control {...props} />
);

export type FormFieldProps = FormPrimitive.FormFieldProps;

const FormField = (props: FormFieldProps) => {
  return (
    <Box asChild display="flex" direction="column" gap="1">
      <FormPrimitive.Field {...props} />
    </Box>
  );
};

export type FormLabelProps = FormPrimitive.FormLabelProps;

const FormLabel = ({ className, ...props }: FormLabelProps) => {
  return (
    <Text asChild color="subtle" weight="medium">
      <FormPrimitive.Label
        {...props}
        className={mergeClasses(className, formLabel)}
      />
    </Text>
  );
};

export type FormMessageProps = FormPrimitive.FormMessageProps;

const FormMessage = (props: FormMessageProps) => {
  return (
    <Text asChild color="negative" size="1">
      <FormPrimitive.Message {...props} />
    </Text>
  );
};

export type FormSubmitProps = FormPrimitive.FormSubmitProps;

const FormSubmit = (props: FormSubmitProps) => (
  <FormPrimitive.Submit {...props} />
);

Form.Control = FormControl;
Form.Field = FormField;
Form.Label = FormLabel;
Form.Message = FormMessage;
Form.Submit = FormSubmit;

export { Form };
