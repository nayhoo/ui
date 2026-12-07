import { theme } from "@/theme/themes/theme-contract.css";
import { keyframes, style } from "@vanilla-extract/css";

export const overlay = style({
  backgroundColor: theme.color.background.surface.overlay,
  borderWidth: theme.border.width.default,
  borderStyle: theme.border.style.default,
  borderColor: theme.color.border.default,
  borderRadius: theme.radii[2],
});

const contentShow = keyframes({
  "0%": {
    opacity: 0,
    transform: "scale(.96)",
  },
  "100%": {
    opacity: 1,
    transform: "scale(1)",
  },
});

const contentHide = keyframes({
  "0%": {
    opacity: 1,
    transform: "scale(1)",
  },
  "100%": {
    opacity: 0,
    transform: "scale(.96)",
  },
});

/** opt-in (don't want this on Select) */
export const overlayMotion = style({
  selectors: {
    '&[data-state="open"]': {
      animation: `${contentShow} 100ms forwards`,
    },
    '&[data-state="closed"]': {
      animation: `${contentHide} 100ms forwards`,
    },
  },
});
