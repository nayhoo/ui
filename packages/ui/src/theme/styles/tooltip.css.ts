import { homemadeRecipe } from "@/lib/homemade-recipe.css";
import { theme } from "@/theme/themes/theme-contract.css";
import { HomemadeRecipeVariants } from "homemade-recipes";

export const tooltipContent = homemadeRecipe({
  base: {
    color: theme.color.text.inverse,
    backgroundColor: theme.color.background.surface.inverse,
    borderRadius: theme.radii[1],
    padding: `${theme.space[1]} ${theme.space[2]}`,
    zIndex: theme.zIndex[1],
  },

  variants: {
    /** @default false */
    multiline: {
      true: {
        maxWidth: 250,
        pb: 7,
      },
    },
    /**
     * Nudges the indexing to be on top of overlay elements
     * @default false
     */
    onOverlay: {
      true: {
        // +1 nice
        zIndex: `calc(${theme.zIndex[5]} + 1)`,
      },
      false: {
        zIndex: theme.zIndex[1],
      },
    },
  },
  defaultVariants: {
    multiline: false,
    onOverlay: false,
  },
});

export type TooltipContentVariants = NonNullable<
  HomemadeRecipeVariants<typeof tooltipContent>
>;
