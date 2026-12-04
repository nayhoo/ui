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
 * Displays a menu to the user triggered by a button
 *
 * ```tsx
 * import { DropdownMenu } from "@nayhoo/ui/dropdown-menu"
 * ```
 * 
 * @example
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <IconButton round>
        <HamburgerMenu />
      </IconButton>
    </DropdownMenuTrigger>

    <DropdownMenuContent size={size}>
      <DropdownMenuItem>
        New Tab <div>⌘+T</div>
      </DropdownMenuItem>
      <DropdownMenuItem>
        New Window <div>⌘+N</div>
      </DropdownMenuItem>
      <DropdownMenuItem disabled>
        New Private Window <div>⇧+⌘+N</div>
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuItem>
        Show Bookmarks <div>⌘+B</div>
      </DropdownMenuItem>
      <DropdownMenuItem>Show Full URLs</DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuLabel>People</DropdownMenuLabel>
      <DropdownMenuItem>Pedro Duarte</DropdownMenuItem>
      <DropdownMenuItem>Colm Tuite</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-dropdownmenu
 */
export const DropdownMenu = DropdownMenuPrimitive.Root;

export type DropdownMenuTriggerProps =
  DropdownMenuPrimitive.DropdownMenuTriggerProps;

export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

export type DropdownMenuContentProps =
  DropdownMenuPrimitive.DropdownMenuContentProps &
    MenuContentVariants & {
      size?: "1" | "2";
    };

export const DropdownMenuContent = ({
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

export const DropdownMenuItem = ({
  className,
  ...props
}: DropdownMenuItemProps) => {
  return (
    <DropdownMenuPrimitive.Item
      {...props}
      className={mergeClasses(menuItem, className)}
    />
  );
};

export type DropdownMenuGroupProps =
  DropdownMenuPrimitive.DropdownMenuGroupProps;

export const DropdownMenuGroup = DropdownMenuPrimitive.Group;

export type DropdownMenuLabelProps =
  DropdownMenuPrimitive.DropdownMenuLabelProps;

export const DropdownMenuLabel = ({
  className,
  ...props
}: DropdownMenuLabelProps) => {
  return (
    <DropdownMenuPrimitive.Label
      {...props}
      className={mergeClasses(menuLabel, className)}
    />
  );
};

export type DropdownMenuSeparatorProps =
  DropdownMenuPrimitive.DropdownMenuSeparatorProps;

export const DropdownMenuSeparator = ({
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
