import { theme } from "@/theme/themes/theme-contract.css";
import { style } from "@vanilla-extract/css";

export const formLabel = style({
  selectors: {
    "&[data-disabled]": {
      color: theme.color.text.disabled,
    },
  },
});
