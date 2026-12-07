import {
  navigationMenu,
  navigationMenuLink,
  navigationMenuList,
} from "@/theme/styles/navigation-menu.css";
import { mergeClasses } from "@/utils/merge-classes";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";

export type NavigationMenuProps =
  NavigationMenuPrimitive.NavigationMenuProps & {
    /** @default "2" */
    size?: "1" | "2";
  };

/**
 * A collection of links for navigating websites
 *
 * ```tsx
 * import { NavigationMenu } from "@nayhoo/ui/navigation-menu"
 * ```
 * 
 * @example
  <NavigationMenu.List>
    <NavigationMenu.Link href="/">Home</NavigationMenu.Link>
    <NavigationMenu.Link active href="/projects">Projects</NavigationMenu.Link>
    <NavigationMenu.Link href="/blog">Blog</NavigationMenu.Link>
    <NavigationMenu.Link href="/art">Art</NavigationMenu.Link>
  </NavigationMenu.List>
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-navigation-menu
 */
const NavigationMenu = ({
  className,
  size = "2",
  ...props
}: NavigationMenuProps) => (
  <NavigationMenuPrimitive.Root
    {...props}
    className={mergeClasses(navigationMenu, className)}
    data-size={size}
  />
);

export type NavigationMenuListProps =
  NavigationMenuPrimitive.NavigationMenuListProps;

const NavigationMenuList = ({
  className,
  ...props
}: NavigationMenuPrimitive.NavigationMenuListProps) => {
  return (
    <NavigationMenuPrimitive.List
      {...props}
      className={mergeClasses(navigationMenuList, className)}
    />
  );
};

export type NavigationMenuLinkProps =
  NavigationMenuPrimitive.NavigationMenuLinkProps;

const NavigationMenuLink = ({
  className,
  ...props
}: NavigationMenuPrimitive.NavigationMenuLinkProps) => {
  return (
    <NavigationMenuPrimitive.Item>
      <NavigationMenuPrimitive.Link
        {...props}
        className={mergeClasses(navigationMenuLink, className)}
      />
    </NavigationMenuPrimitive.Item>
  );
};

NavigationMenu.List = NavigationMenuList;
NavigationMenu.Link = NavigationMenuLink;

export { NavigationMenu };
