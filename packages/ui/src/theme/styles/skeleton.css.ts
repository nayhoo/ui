import { homemadeRecipe } from "@/lib/homemade-recipe.css";
import { pulse } from "@/theme/animations/pulse.css";
import { theme } from "@/theme/themes/theme-contract.css";
import { globalStyle } from "@vanilla-extract/css";
import { HomemadeRecipeVariants } from "homemade-recipes";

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
      "&::before": {
        borderColor: "transparent !important",
        color: "transparent !important",
      },
      "&::after": {
        animationDirection: "alternate",
        animationDuration: "500ms",
        animationIterationCount: "infinite",
        animationName: `${pulse}`,
        animationTimingFunction: "ease-in-out",
        backgroundColor: `${theme.color.background.ghost.pressed} !important`,
        borderColor: "transparent !important",
        bottom: 0,
        color: "transparent !important",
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
    /** @default false */
    text: {
      true: {
        borderRadius: theme.radii[2],
        transform: "scale(1, 0.6)",
        width: "fit-content",
      },
    },
  },

  defaultVariants: {
    text: false,
  },
});

export type SkeletonVariants = NonNullable<
  HomemadeRecipeVariants<typeof skeleton>
>;

globalStyle(`${skeleton.classNames.base} > *`, {
  visibility: "hidden",
});
