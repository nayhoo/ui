import { MenuContentVariants } from "@/theme/styles/menu.css";
import { overlay } from "@/theme/styles/overlay.css";
import { popoverContent } from "@/theme/styles/popover.css";
import { mergeClasses } from "@/utils/merge-classes";
import * as PopoverPrimitive from "@radix-ui/react-popover";

export type PopoverProps = PopoverPrimitive.PopoverProps;

/**
 * Displays rich content in a portal triggered by a button
 *
 * ```tsx
 * import { Popover } from "@nayhoo/ui/popover"
 * ```
 *
 * @example
 * <Popover>
 *  <PopoverTrigger asChild>
 *   <Button>Open popover</Button>
 *  </PopoverTrigger>
 *
 *  <PopoverContent>
 *   <Text>Popover content</Text>
 *  </PopoverContent>
 * </Popover>
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-popover
 */
export const Popover = PopoverPrimitive.Root;

export type PopoverTriggerProps = PopoverPrimitive.PopoverTriggerProps;

export const PopoverTrigger = PopoverPrimitive.Trigger;

export type PopoverContentPrimitiveProps =
  PopoverPrimitive.PopoverContentProps & MenuContentVariants;

export const PopoverContent = ({
  children,
  className,
  onOverlay,
  ...props
}: PopoverContentPrimitiveProps) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      sideOffset={4}
      {...props}
      className={mergeClasses(
        popoverContent({ onOverlay }),
        overlay,
        className,
      )}
    >
      {children}
    </PopoverPrimitive.Content>
  </PopoverPrimitive.Portal>
);

export type PopoverCloseProps = PopoverPrimitive.PopoverCloseProps;

export const PopoverClose = PopoverPrimitive.Close;
