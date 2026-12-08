import { globalStyle, style } from "@vanilla-extract/css";
import { theme } from "../themes/theme-contract.css";

export const navigationMenu = style({
  display: "flex",
  justifyContent: "center",
  position: "relative",
});

globalStyle(`${navigationMenu} div`, {
  width: "100%",
});

export const navigationMenuList = style({
  display: "flex",
  justifyContent: "center",
  listStyle: "none",
  margin: "0",

  selectors: {
    "&[data-orientation='vertical']": {
      flexDirection: "column",
    },
  },
});

export const navigationMenuItem = style({
  position: "relative",
});

export const navigationMenuLink = style({
  alignItems: "center",
  backgroundColor: theme.color.background.ghost.default,
  borderRadius: theme.radii[2],
  color: theme.color.text.default,
  display: "inline-flex",
  flexShrink: 0,
  fontFamily: theme.fontFamily.text,
  fontVariantNumeric: "tabular-nums",
  fontWeight: theme.fontWeight.medium,
  justifyContent: "center",
  textDecoration: "none",
  transitionDuration: "100ms",
  transitionProperty: "background-color, color",
  userSelect: "none",

  selectors: {
    "&[data-active]": {
      color: theme.color.text.brand.default,
    },
    "&:hover": {
      backgroundColor: theme.color.background.ghost.hovered,
      color: theme.color.text.brand.hovered,
      cursor: "pointer",
    },
    "&:focus-visible": {
      outlineColor: theme.color.border.focused,
      outlineStyle: theme.border.style.focused,
      outlineWidth: theme.border.width.focused,
      outlineOffset: "2px",
    },
    [`${navigationMenu}[data-size='1'] &`]: {
      fontSize: theme.fontSize[1],
      letterSpacing: theme.letterSpacing[1],
      lineHeight: theme.lineHeight[1],
      paddingLeft: theme.space[2],
      paddingRight: theme.space[2],
      height: theme.space[5],
    },
    [`${navigationMenu}[data-size='2'] &`]: {
      fontSize: theme.fontSize[2],
      letterSpacing: theme.letterSpacing[2],
      lineHeight: theme.lineHeight[2],
      paddingLeft: theme.space[3],
      paddingRight: theme.space[3],
      height: theme.space[6],
    },
    [`${navigationMenu}[data-size='3'] &`]: {
      fontSize: theme.fontSize[3],
      letterSpacing: theme.letterSpacing[3],
      lineHeight: theme.lineHeight[3],
      paddingLeft: theme.space[4],
      paddingRight: theme.space[4],
      height: theme.space[7],
    },
  },
});
