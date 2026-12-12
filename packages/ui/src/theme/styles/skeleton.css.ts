import { homemadeRecipe } from "@/lib/homemade-recipe.css";
import { pulse } from "@/theme/animations/pulse.css";
import { theme } from "@/theme/themes/theme-contract.css";
import { globalStyle } from "@vanilla-extract/css";
import { HomemadeRecipeVariants } from "homemade-recipes";

// TODO: border on some elements not pulsing
// TODO: see if can auto border radius text elements

export const skeleton = homemadeRecipe({
  base: {
    backgroundColor: `${theme.color.background.ghost.hovered} !important`,
    borderColor: "transparent !important",
    boxShadow: "none",
    color: "transparent !important",
    overflow: "hidden",
    pointerEvents: "none",
    position: "relative",
    userSelect: "none",

    selectors: {
      "&::after": {
        animationDirection: "alternate",
        animationDuration: "500ms",
        animationIterationCount: "infinite",
        animationName: `${pulse}`,
        animationTimingFunction: "ease-in-out",
        backgroundColor: `${theme.color.background.ghost.pressed} !important`,
        bottom: 0,
        content: '""',
        left: 0,
        position: "absolute",
        right: 0,
        top: 0,
        zIndex: 1,
      },
    },
  },

  variants: {
    /**
     * Overrides the inherited `border-radius` of the wrapped component. Ideal for text elements
     * @default false
     */
    rounded: {
      true: {
        borderRadius: theme.radii[2],
      },
    },
  },

  defaultVariants: {
    rounded: false,
  },
});

export type SkeletonVariants = NonNullable<
  HomemadeRecipeVariants<typeof skeleton>
>;

globalStyle(`${skeleton.classNames.base} > *`, {
  visibility: "hidden",
});
