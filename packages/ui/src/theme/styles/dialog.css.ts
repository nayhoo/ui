import { homemadeRecipe } from "@/lib/homemade-recipe.css";
import { overlay } from "@/theme/styles/overlay.css";
import { theme } from "@/theme/themes/theme-contract.css";
import { keyframes, style } from "@vanilla-extract/css";
import { HomemadeRecipeVariants } from "homemade-recipes";

const hide = keyframes({
  "0%": { backdropFilter: "blur(4px)" },
  "100%": { backdropFilter: "blur(0)" },
});

const show = keyframes({
  "0%": { backdropFilter: "blur(0)" },
  "100%": { backdropFilter: "blur(4px)" },
});

const contentShow = keyframes({
  "0%": {
    opacity: 0,
    transform: "translate(-50%, -48%) scale(.96)",
  },
  "100%": {
    opacity: 1,
    transform: "translate(-50%, -50%) scale(1)",
  },
});

const contentHide = keyframes({
  "0%": {
    opacity: 1,
    transform: "translate(-50%, -50%) scale(1)",
  },
  "100%": {
    opacity: 0,
    transform: "translate(-50%, -48%) scale(.96)",
  },
});

export const dialogContent = homemadeRecipe({
  base: [
    overlay,
    {
      left: "50%",
      marginTop: "-5vh",
      maxHeight: "85vh",
      minWidth: 200,
      overflow: "auto",
      position: "fixed",
      top: "50%",
      transform: "translate(-50%, -50%)",
      willChange: "opacity,transform",
      zIndex: theme.zIndex[5],
      width: "100%",

      selectors: {
        '&[data-state="open"]': {
          animation: `${contentShow} 100ms forwards`,
        },
        '&[data-state="closed"]': {
          animation: `${contentHide} 100ms forwards`,
        },
      },
    },
  ],

  variants: {
    /** @default 1 */
    size: {
      "1": {
        maxWidth: "430px",
      },
      "2": {
        maxWidth: "715px",
      },
      "3": {
        maxWidth: "1145px",
      },
      "4": {
        maxWidth: "none",
      },
    },
  },
  defaultVariants: {
    size: "1",
  },
});

export type DialogContentVariants = HomemadeRecipeVariants<
  typeof dialogContent
>;

export const dialogFooter = style({
  backgroundColor: theme.color.background.surface.overlay,
  borderTopWidth: theme.border.width.default,
  borderTopStyle: theme.border.style.default,
  borderTopColor: theme.color.border.default,
  bottom: 0,
  padding: theme.space[2],
  position: "sticky",
  zIndex: theme.zIndex[5],
});

export const dialogHeader = style({
  backgroundColor: theme.color.background.surface.overlay,
  borderBottomWidth: theme.border.width.default,
  borderBottomStyle: theme.border.style.default,
  borderBottomColor: theme.color.border.default,
  padding: theme.space[2],
  position: "sticky",
  top: 0,
  zIndex: theme.zIndex[5],
});

export const dialogBody = style({
  padding: `${theme.space[4]} ${theme.space[4]} ${theme.space[5]} ${theme.space[4]}`,
});

export const dialogOverlay = style({
  bottom: 0,
  left: 0,
  position: "fixed",
  right: 0,
  top: 0,
  willChange: "backdrop-filter",
  zIndex: theme.zIndex[5],

  selectors: {
    '&[data-state="open"]': {
      animation: `${show} 100ms forwards`,
    },
    '&[data-state="closed"]': {
      animation: `${hide} 100ms forwards`,
    },
  },
});
