import { homemadeRecipe } from "@/lib/homemade-recipe.css";
import { theme } from "@/theme/themes/theme-contract.css";

export const popoverContent = homemadeRecipe({
  base: {
    padding: theme.space[2],
  },

  variants: {
    /** @default false */
    onOverlay: {
      true: {
        // +1 nice
        zIndex: `calc(${theme.zIndex[5]} + 1)`,
      },
      false: {
        zIndex: theme.zIndex[2],
      },
    },
  },

  defaultVariants: {
    onOverlay: false,
  },
});
