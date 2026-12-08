import {
  navigationMenu,
  navigationMenuItem,
  navigationMenuLink,
  navigationMenuList,
} from "@/theme/styles/navigation-menu.css";
import { mergeClasses } from "@/utils/merge-classes";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";

export type NavigationMenuProps =
  NavigationMenuPrimitive.NavigationMenuProps & {
    /** @default "2" */
    size?: "1" | "2" | "3";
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
    <NavigationMenu.Link active href="/">Home</NavigationMenu.Link>
    <NavigationMenu.Link href="/projects">Projects</NavigationMenu.Link>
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
  children,
  className,
  ...props
}: NavigationMenuPrimitive.NavigationMenuLinkProps) => {
  return (
    <NavigationMenuPrimitive.Item className={navigationMenuItem}>
      <NavigationMenuPrimitive.Link
        {...props}
        className={mergeClasses(navigationMenuLink, className)}
      >
        <span style={{ position: "absolute", inset: 0 }} />
        {children}
      </NavigationMenuPrimitive.Link>
    </NavigationMenuPrimitive.Item>
  );
};

NavigationMenu.List = NavigationMenuList;
NavigationMenu.Link = NavigationMenuLink;

export { NavigationMenu };
