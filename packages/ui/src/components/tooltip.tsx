import { Box } from "@/components/box";
import { Text } from "@/components/text";
import { theme } from "@/theme";
import {
  tooltipContent,
  TooltipContentVariants,
} from "@/theme/styles/tooltip.css";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

export type TooltipProps = TooltipPrimitive.TooltipProps &
  TooltipPrimitive.TooltipContentProps &
  TooltipContentVariants;

/**
 * A popup that displays supplementary information related to an element when the element receives keyboard focus or the mouse hovers over it
 *
 * ```tsx
 * import { Tooltip } from "@nayhoo/ui/tooltip"
 * ```
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-tooltip
 */
export function Tooltip({
  children,
  className,
  content,
  open,
  defaultOpen,
  onOpenChange,
  delayDuration,
  disableHoverableContent,
  ...props
}: TooltipProps) {
  const rootProps = {
    open,
    defaultOpen,
    onOpenChange,
    delayDuration,
    disableHoverableContent,
  };

  const [variants, rest] = extractVariantsFromProps(
    props,
    ...tooltipContent.variants(),
  );

  return (
    <TooltipPrimitive.Provider>
      <TooltipPrimitive.Root {...rootProps}>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            align="center"
            side="top"
            sideOffset={4}
            {...rest}
            className={mergeClasses(tooltipContent(variants), className)}
          >
            <Text color="inherit" size="1">
              {content}
            </Text>
            <Box>
              <TooltipPrimitive.Arrow
                width={11}
                height={5}
                style={{
                  fill: theme.color.background.surface.inverse,
                }}
              />
            </Box>
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
