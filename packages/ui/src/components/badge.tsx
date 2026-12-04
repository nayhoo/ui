import { badge, BadgeVariants } from "@/theme/styles/badge.css";
import { ComponentProps } from "@/types/component-props";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import { Slot } from "@radix-ui/react-slot";

const defaultElement = "span";

export type BadgeProps = ComponentProps<
  typeof defaultElement,
  BadgeVariants & {
    /** @deprecated use `children` instead */
    label?: string;
  }
>;

/**
 * Compact elements that represent an input, attribute, or action
 *
 * ```tsx
 * import { Badge } from "@nayhoo/ui/badge"
 * ```
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-badge
 *
 *
 */
export const Badge = ({
  asChild,
  children,
  className,
  label,
  ...props
}: BadgeProps) => {
  const [variants, rest] = extractVariantsFromProps(props, ...badge.variants());
  const Comp = asChild ? Slot : defaultElement;

  return (
    <Comp {...rest} className={mergeClasses(badge(variants), className)}>
      {label ?? children}
    </Comp>
  );
};
