import { Spinner } from "@/components/spinner";
import { Text } from "@/components/text";
import { ButtonVariants, button, buttonIcon } from "@/theme/styles/button.css";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import { Slot } from "@radix-ui/react-slot";

export type ButtonProps = React.ComponentProps<"button"> &
  ButtonVariants &
  (
    | {
        leftIcon?: React.ReactNode;
        rightIcon?: never;
      }
    | {
        leftIcon?: never;
        rightIcon?: React.ReactNode;
      }
  );

/**
 * Primary UI component for user interaction
 *
 * ```tsx
 * import { Button } from "@nayhoo/ui/button"
 * ```
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-button
 */
export const Button = ({
  children,
  className,
  disabled,
  leftIcon,
  rightIcon,
  ...props
}: ButtonProps) => {
  const [variants, rest] = extractVariantsFromProps(
    props,
    ...button.variants(),
  );

  const isLoading = Boolean(variants.loading);

  const isDisabled = disabled || isLoading;

  return (
    <button
      {...rest}
      className={mergeClasses(button(variants), className)}
      disabled={isDisabled}
      aria-disabled={isDisabled}
    >
      {isLoading && !rightIcon && <Spinner size={variants.size} />}
      {!isLoading && leftIcon && (
        <Slot className={buttonIcon({ size: variants.size })}>{leftIcon}</Slot>
      )}

      <Text asChild color="inherit" size={variants.size}>
        <span>{children}</span>
      </Text>

      {isLoading && rightIcon && <Spinner size={variants.size} />}
      {!isLoading && rightIcon && (
        <Slot className={buttonIcon({ size: variants.size })}>{rightIcon}</Slot>
      )}
    </button>
  );
};
