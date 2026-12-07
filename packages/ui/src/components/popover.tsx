import { MenuContentVariants } from "@/theme/styles/menu.css";
import { overlay, overlayMotion } from "@/theme/styles/overlay.css";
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
    <Popover.Trigger asChild>
      <Button>Open popover</Button>
    </Popover.Trigger>

    <Popover.Content>
      <Text>Popover content</Text>
    </Popover.Content>
  </Popover>
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-popover
 */
const Popover = (props: PopoverProps) => <PopoverPrimitive.Root {...props} />;

export type PopoverTriggerProps = PopoverPrimitive.PopoverTriggerProps;

const PopoverTrigger = (props: PopoverTriggerProps) => (
  <PopoverPrimitive.Trigger {...props} />
);

export type PopoverContentProps = PopoverPrimitive.PopoverContentProps &
  MenuContentVariants;

const PopoverContent = ({
  children,
  className,
  onOverlay,
  ...props
}: PopoverContentProps) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      sideOffset={4}
      {...props}
      className={mergeClasses(
        popoverContent({ onOverlay }),
        overlay,
        overlayMotion,
        className,
      )}
    >
      {children}
    </PopoverPrimitive.Content>
  </PopoverPrimitive.Portal>
);

export type PopoverCloseProps = PopoverPrimitive.PopoverCloseProps;

const PopoverClose = (props: PopoverCloseProps) => (
  <PopoverPrimitive.Close {...props} />
);

Popover.Close = PopoverClose;
Popover.Content = PopoverContent;
Popover.Trigger = PopoverTrigger;

export { Popover };
