import { spinner, SpinnerVariants } from "@/theme/styles/spinner.css";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";

export type SpinnerProps = React.ComponentProps<"div"> & SpinnerVariants;

/**
 * Animated loading indicator
 *
 * ```tsx
 * import { Spinner } from "@nayhoo/ui/spinner"
 * ```
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-spinner
 */
export const Spinner = ({ children, className, ...props }: SpinnerProps) => {
  const [variants, rest] = extractVariantsFromProps(
    props,
    ...spinner.variants(),
  );

  return (
    <div
      aria-label="Loading"
      role="status"
      {...rest}
      className={mergeClasses(spinner(variants), className)}
    >
      {children}
    </div>
  );
};
