import { homemadeRecipe } from "@/lib/homemade-recipe.css";
import { theme } from "@/theme/themes/theme-contract.css";
import { style } from "@vanilla-extract/css";
import { HomemadeRecipeVariants } from "homemade-recipes";

export const avatarImage = style({
  borderRadius: "inherit",
  height: "100%",
  objectFit: "cover",
  width: "100%",
});

export const avatar = homemadeRecipe({
  base: {
    alignItems: "center",
    backgroundColor: theme.color.background.surface.raised,
    borderColor: theme.color.border.default,
    borderRadius: theme.radii[2],
    borderStyle: theme.border.style.default,
    borderWidth: theme.border.width.default,
    display: "inline-flex",
    flexShrink: 0,
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
    userSelect: "none",
    verticalAlign: "middle",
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
        borderRadius: theme.radii.round,
      },
    },
  },
  defaultVariants: {
    size: "2",
    round: false,
  },
});

export type AvatarVariants = NonNullable<HomemadeRecipeVariants<typeof avatar>>;
