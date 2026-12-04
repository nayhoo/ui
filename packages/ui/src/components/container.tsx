import { container, ContainerVariants } from "@/theme/styles/container.css";
import { ComponentProps } from "@/types/component-props";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import { Slot } from "@radix-ui/react-slot";

const defaultElement = "div";

export type ContainerProps = ComponentProps<
  typeof defaultElement,
  ContainerVariants
>;

/**
 * Page margin layout component
 *
 * ```tsx
 * import { Container } from "@nayhoo/ui/container"
 * ```
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-container
 */
export const Container = ({
  asChild,
  children,
  className,
  ...props
}: ContainerProps) => {
  const [variants, rest] = extractVariantsFromProps(
    props,
    ...container.variants(),
  );
  const Comp = asChild ? Slot : defaultElement;

  return (
    <Comp {...rest} className={mergeClasses(container(variants), className)}>
      {children}
    </Comp>
  );
};
