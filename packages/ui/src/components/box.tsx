import { box, BoxVariants } from "@/theme/styles/box.css";
import { ComponentProps } from "@/types/component-props";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import { Slot } from "@radix-ui/react-slot";

const defaultElement = "div";

export type BoxProps = ComponentProps<typeof defaultElement, BoxVariants>;

/**
 * Foundation layout component
 *
 * ```tsx
 * import { Box } from "@nayhoo/ui/box"
 * ```
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-box
 */
export const Box = ({ asChild, children, className, ...props }: BoxProps) => {
  const [variants, rest] = extractVariantsFromProps(props, ...box.variants());
  const Comp = asChild ? Slot : defaultElement;

  return (
    <Comp {...rest} className={mergeClasses(box(variants), className)}>
      {children}
    </Comp>
  );
};
