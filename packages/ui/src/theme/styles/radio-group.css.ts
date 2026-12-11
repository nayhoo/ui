import { theme } from "@/theme/themes/theme-contract.css";
import { style } from "@vanilla-extract/css";

export const radioGroup = style({
  display: "flex",
  flexDirection: "column",
  gap: theme.space[2],

  selectors: {
    "&[data-orientation='horizontal']": {
      flexDirection: "row",
      gap: theme.space[4],
    },
  },
});

export const radioGroupItem = style({
  backgroundColor: theme.color.background.surface.default,
  borderColor: theme.color.border.neutral,
  borderRadius: theme.radii.round,
  borderStyle: theme.border.style.default,
  borderWidth: theme.border.width.default,
  height: theme.space[4],
  width: theme.space[4],
  display: "flex",
  flexShrink: 0,

  selectors: {
    "&:disabled": {
      opacity: 0.4,
      cursor: "not-allowed",
    },
    [`${radioGroup}[data-invalid] &`]: {
      borderColor: theme.color.border.negative,
    },
    "&:focus-visible": {
      outlineColor: theme.color.border.focused,
      outlineStyle: theme.border.style.focused,
      outlineWidth: theme.border.width.focused,
      outlineOffset: "2px",
    },
    [`${radioGroup}[data-size='1'] &`]: {
      width: theme.space[4],
      height: theme.space[4],
    },
    [`${radioGroup}[data-size='2'] &`]: {
      width: theme.space[5],
      height: theme.space[5],
    },
  },
});

export const radioGroupIndicator = style({
  alignItems: "center",
  display: "flex",
  height: "100%",
  justifyContent: "center",
  width: "100%",
  position: "relative",

  selectors: {
    "&::after": {
      backgroundColor: theme.color.background.brand.default,
      borderRadius: theme.radii.round,
      content: '""',
    },
    [`${radioGroup}[data-size='1'] &::after`]: {
      width: theme.space[3],
      height: theme.space[3],
    },
    [`${radioGroup}[data-size='2'] &::after`]: {
      width: theme.space[4],
      height: theme.space[4],
    },
  },
});
