import { homemadeRecipe } from "@/lib/homemade-recipe.css";
import { theme } from "@/theme/themes/theme-contract.css";
import { HomemadeRecipeVariants } from "homemade-recipes";

export const container = homemadeRecipe({
  base: {
    flexShrink: 0,
    marginLeft: "auto",
    marginRight: "auto",
    paddingLeft: theme.space[5],
    paddingRight: theme.space[5],
    width: "100%",
  },

  variants: {
    /** @default 4 */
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
    size: "4",
  },
});

export type ContainerVariants = NonNullable<
  HomemadeRecipeVariants<typeof container>
>;
