import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

export type AspectRatioProps = AspectRatioPrimitive.AspectRatioProps;

/**
 * Displays content within a desired ratio
 *
 * ```tsx
 * import { AspectRatio } from "@nayhoo/ui/aspect-ratio"
 * ```
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-aspect-ratio
 */
export const AspectRatio = (props: AspectRatioProps) => (
  <AspectRatioPrimitive.Root {...props} />
);
