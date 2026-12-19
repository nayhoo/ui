import { theme } from "@/theme/themes/theme-contract.css";
import { style } from "@vanilla-extract/css";

export const card = style({
  backgroundColor: theme.color.background.surface.raised,
  borderWidth: theme.border.width.default,
  borderStyle: theme.border.style.default,
  borderColor: theme.color.border.default,
  borderRadius: theme.radii[2],
  display: "block",
  padding: theme.space[4],

  selectors: {
    "&[href]": {
      textDecoration: "none",
      transition: "border-color 100ms",
      willChange: "border-color",
    },
    "&[href]:hover": {
      borderColor: theme.color.border.brand,
      cursor: "pointer",
    },
  },
});
