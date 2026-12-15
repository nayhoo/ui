import {
  input,
  InputVariants,
  slotLeft,
  slotRight,
  textField,
  TextFieldVariants,
} from "@/theme/styles/text-field.css";
import { ComponentProps } from "@/types/component-props";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import { Box } from "./box";

export type TextFieldProps = Omit<ComponentProps<"input">, "size"> &
  TextFieldVariants &
  InputVariants & {
    leftSlot?: React.ReactNode;
    rightSlot?: React.ReactNode;
  };

/**
 * Captures user input
 *
 * ```tsx
 * import { TextField } from "@nayhoo/ui/text-field"
 * ```
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-textfield
 */
export const TextField = ({
  asChild,
  className,
  disabled,
  leftSlot,
  rightSlot,
  size,
  fullWidth,
  ...props
}: TextFieldProps) => {
  const [variants, rest] = extractVariantsFromProps(
    props,
    ...textField.variants(),
  );

  return (
    <Box
      className={mergeClasses(textField(variants), className)}
      data-disabled={disabled}
    >
      {leftSlot && <Box className={slotLeft({ size })}>{leftSlot}</Box>}

      <input
        className={input({ size, fullWidth })}
        disabled={disabled}
        {...rest}
      />

      {rightSlot && <Box className={slotRight({ size })}>{rightSlot}</Box>}
    </Box>
  );
};
