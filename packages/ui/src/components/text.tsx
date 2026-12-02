import { text, TextVariants } from "@/theme/styles/text.css";
import { ComponentProps } from "@/types/component-props";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import { Slot } from "@radix-ui/react-slot";

const defaultElement = "p";

export type TextProps = ComponentProps<typeof defaultElement, TextVariants>;

/**
 * Primary component for displaying text
 *
 * ```tsx
 * import { Text } from "@nayhoo/ui/text"
 * ```
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-text
 */
export const Text = ({ asChild, children, className, ...props }: TextProps) => {
  const [variants, rest] = extractVariantsFromProps(props, ...text.variants());
  const Comp = asChild ? Slot : defaultElement;

  return (
    <Comp className={mergeClasses(text(variants), className)} {...rest}>
      {children}
    </Comp>
  );
};
