import {
  menuContent,
  MenuContentVariants,
  menuItem,
  menuLabel,
  menuSeparator,
} from "@/theme/styles/menu.css";
import { overlay } from "@/theme/styles/overlay.css";
import { mergeClasses } from "@/utils/merge-classes";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";

// TODO RadioGroup, RadioItem, ItemIndicator, CheckboxItem, Sub

export type DropdownMenuProps = DropdownMenuPrimitive.DropdownMenuProps;

/**
 * Menu representing a set of actions, triggered by a button
 *
 * ```tsx
 * import { DropdownMenu } from "@nayhoo/ui/dropdown-menu"
 * ```
 * 
 * @example
  <DropdownMenu>
    <DropdownMenu.Trigger asChild>
      <IconButton round>
        <HamburgerMenu />
      </IconButton>
    </DropdownMenu.Trigger>

    <DropdownMenu.Content size={size}>
      <DropdownMenu.Item>
        New Tab <div>⌘+T</div>
      </DropdownMenu.Item>
      <DropdownMenu.Item>
        New Window <div>⌘+N</div>
      </DropdownMenu.Item>
      <DropdownMenu.Item disabled>
        New Private Window <div>⇧+⌘+N</div>
      </DropdownMenu.Item>

      <DropdownMenu.Separator />

      <DropdownMenu.Item>
        Show Bookmarks <div>⌘+B</div>
      </DropdownMenu.Item>
      <DropdownMenu.Item>Show Full URLs</DropdownMenu.Item>

      <DropdownMenu.Separator />

      <DropdownMenu.Label>People</DropdownMenu.Label>
      <DropdownMenu.Item>Pedro Duarte</DropdownMenu.Item>
      <DropdownMenu.Item>Colm Tuite</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu>
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-dropdownmenu
 */
const DropdownMenu = (props: DropdownMenuProps) => (
  <DropdownMenuPrimitive.Root {...props} />
);

export type DropdownMenuTriggerProps =
  DropdownMenuPrimitive.DropdownMenuTriggerProps;

const DropdownMenuTrigger = (props: DropdownMenuTriggerProps) => (
  <DropdownMenuPrimitive.Trigger {...props} />
);

export type DropdownMenuContentProps =
  DropdownMenuPrimitive.DropdownMenuContentProps &
    MenuContentVariants & {
      size?: "1" | "2";
    };

const DropdownMenuContent = ({
  children,
  className,
  onOverlay,
  size = "2",
  ...props
}: DropdownMenuContentProps) => {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        sideOffset={4}
        {...props}
        className={mergeClasses(menuContent({ onOverlay }), overlay, className)}
        data-size={size}
      >
        {children}
      </DropdownMenuPrimitive.Content>
    </DropdownMenuPrimitive.Portal>
  );
};

export type DropdownMenuItemProps = DropdownMenuPrimitive.DropdownMenuItemProps;

const DropdownMenuItem = ({ className, ...props }: DropdownMenuItemProps) => {
  return (
    <DropdownMenuPrimitive.Item
      {...props}
      className={mergeClasses(menuItem, className)}
    />
  );
};

export type DropdownMenuGroupProps =
  DropdownMenuPrimitive.DropdownMenuGroupProps;

const DropdownMenuGroup = (props: DropdownMenuGroupProps) => (
  <DropdownMenuPrimitive.Group {...props} />
);

export type DropdownMenuLabelProps =
  DropdownMenuPrimitive.DropdownMenuLabelProps;

const DropdownMenuLabel = ({ className, ...props }: DropdownMenuLabelProps) => {
  return (
    <DropdownMenuPrimitive.Label
      {...props}
      className={mergeClasses(menuLabel, className)}
    />
  );
};

export type DropdownMenuSeparatorProps =
  DropdownMenuPrimitive.DropdownMenuSeparatorProps;

const DropdownMenuSeparator = ({
  className,
  ...props
}: DropdownMenuSeparatorProps) => {
  return (
    <DropdownMenuPrimitive.Separator
      {...props}
      className={mergeClasses(menuSeparator, className)}
    />
  );
};

DropdownMenu.Content = DropdownMenuContent;
DropdownMenu.Group = DropdownMenuGroup;
DropdownMenu.Item = DropdownMenuItem;
DropdownMenu.Label = DropdownMenuLabel;
DropdownMenu.Separator = DropdownMenuSeparator;
DropdownMenu.Trigger = DropdownMenuTrigger;

export { DropdownMenu };
