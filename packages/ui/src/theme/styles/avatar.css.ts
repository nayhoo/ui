import { homemadeRecipe } from "@/lib/homemade-recipe.css";
import { theme } from "@/theme/themes/theme-contract.css";
import { style } from "@vanilla-extract/css";
import { HomemadeRecipeVariants } from "homemade-recipes";

export const avatarImage = style({
  display: "flex",
  height: "100%",
  objectFit: "cover",
  verticalAlign: "middle",
  width: "100%",
});

export const avatar = homemadeRecipe({
  base: {
    alignItems: "center",
    backgroundColor: theme.color.background.surface.raised,
    borderRadius: theme.radii[2],
    color: theme.color.text.default,
    display: "flex",
    flexShrink: 0,
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
    userSelect: "none",
    verticalAlign: "middle",

    selectors: {
      "&::before": {
        borderWidth: theme.border.width.default,
        borderStyle: theme.border.style.default,
        borderColor: theme.color.border.default,
        borderRadius: "inherit",
        bottom: 0,
        content: '""',
        left: 0,
        position: "absolute",
        right: 0,
        top: 0,
      },
    },
  },

  variants: {
    /** @default 2 */
    size: {
      "1": {
        height: theme.space[5],
        width: theme.space[5],
      },
      "2": {
        height: theme.space[6],
        width: theme.space[6],
      },
      "3": {
        height: theme.space[7],
        width: theme.space[7],
      },
    },
    /** @default false */
    round: {
      true: {
        borderRadius: theme.radii.full,
      },
    },
    /** @default false */
    inactive: {
      true: {
        opacity: ".4",
      },
    },
    /** @default false */
    interactive: {
      true: {
        selectors: {
          "&::after": {
            backgroundColor: "rgba(0, 0, 0, 0.08)",
            bottom: "0",
            content: '""',
            left: "0",
            opacity: "0",
            pointerEvents: "none",
            position: "absolute",
            right: "0",
            top: "0",
            transition: "opacity 100ms linear",
          },
          "&:hover": {
            // cursor: "pointer", // TODO: as a theme token
          },
          "&:hover::after": {
            opacity: "1",
          },
          '&[data-state="open"]::after': {
            backgroundColor: "rgba(0, 0, 0, 0.12)",
            opacity: "1",
          },
        },
      },
    },
  },
  defaultVariants: {
    size: "2",
    round: false,
    inactive: false,
    interactive: false,
  },
});

export type AvatarVariants = NonNullable<HomemadeRecipeVariants<typeof avatar>>;
