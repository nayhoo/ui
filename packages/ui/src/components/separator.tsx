import { separator } from "@/theme/styles/separator.css";
import { mergeClasses } from "@/utils/merge-classes";
import * as SeparatorPrimitive from "@radix-ui/react-separator";

export type SeparatorProps = SeparatorPrimitive.SeparatorProps;

/**
 * Visually or semantically separates content
 *
 * ```tsx
 * import { Separator } from "@nayhoo/ui/separator"
 * ```
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-separator
 */
export const Separator = ({
  children,
  className,
  ...props
}: SeparatorProps) => {
  return (
    <SeparatorPrimitive.Root
      {...props}
      className={mergeClasses(separator, className)}
    >
      {children}
    </SeparatorPrimitive.Root>
  );
};
