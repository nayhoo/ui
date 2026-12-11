import { skeleton, SkeletonVariants } from "@/theme/styles/skeleton.css";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import React from "react";
import { Box } from "./box";

export type SkeletonProps = React.ComponentProps<"div"> & {
  loaded?: boolean;
} & SkeletonVariants;

/**
 * Replaces content with same shape placeholder that indicates a loading state
 *
 * ```tsx
 * import { Skeleton } from "@nayhoo/ui/skeleton"
 * ```
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-skeleton
 */
export const Skeleton = ({
  children,
  className,
  loaded = false,
  ...props
}: SkeletonProps) => {
  if (loaded) {
    return <>{children}</>;
  }

  const [variants, rest] = extractVariantsFromProps(
    props,
    ...skeleton.variants(),
  );

  return (
    <Box
      asChild
      aria-busy
      tabIndex={-1}
      {...rest}
      className={mergeClasses(skeleton(variants), className)}
    >
      {!React.isValidElement(children) ? <span>{children}</span> : children}
    </Box>
  );
};
