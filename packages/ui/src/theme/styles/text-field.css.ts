import { homemadeRecipe } from "@/lib/homemade-recipe.css";
import { theme } from "@/theme/themes/theme-contract.css";
import { globalStyle } from "@vanilla-extract/css";
import { HomemadeRecipeVariants } from "homemade-recipes";

export const textField = homemadeRecipe({
  base: {
    alignItems: "center",
    borderWidth: theme.border.width.default,
    borderStyle: theme.border.style.default,
    borderRadius: theme.radii[2],
    display: "flex",

    selectors: {
      "&[data-disabled]": {
        opacity: 0.4,
        cursor: "not-allowed",
      },
    },
  },

  variants: {
    /** @default bordered */
    variant: {
      bordered: {
        backgroundColor: theme.color.background.ghost.default,
        borderColor: theme.color.border.neutral,
      },
      ghost: {
        backgroundColor: theme.color.background.ghost.default,
        borderColor: theme.color.border.ghost,
      },
    },
  },
  defaultVariants: {
    variant: "bordered",
  },
});

globalStyle(`${textField.classNames.base}:has(input:focus-visible)`, {
  outlineColor: theme.color.border.focused,
  outlineStyle: theme.border.style.focused,
  outlineWidth: theme.border.width.focused,
  outlineOffset: "2px",
});

globalStyle(`${textField.classNames.base}:has(input[data-invalid])`, {
  borderColor: theme.color.border.negative,
});

export type TextFieldVariants = NonNullable<
  HomemadeRecipeVariants<typeof textField>
>;

export const input = homemadeRecipe({
  base: {
    appearance: "none",
    background: "none",
    border: "none",
    color: theme.color.text.default,
    fontFamily: theme.fontFamily.text,

    selectors: {
      [`${textField.classNames.base}[data-disabled] &`]: {
        pointerEvents: "none",
      },
    },
  },

  variants: {
    /** @default 2 */
    size: {
      "1": {
        fontSize: theme.fontSize[1],
        letterSpacing: theme.letterSpacing[1],
        lineHeight: theme.lineHeight[1],
        paddingLeft: theme.space[2],
        paddingRight: theme.space[2],
        height: theme.space[5],
        selectors: {
          "&:-webkit-autofill::first-line": {
            fontSize: theme.fontSize[1],
          },
        },
      },
      "2": {
        fontSize: theme.fontSize[2],
        letterSpacing: theme.letterSpacing[2],
        lineHeight: theme.lineHeight[2],
        paddingLeft: theme.space[3],
        paddingRight: theme.space[3],
        height: theme.space[6],
        selectors: {
          "&:-webkit-autofill::first-line": {
            fontSize: theme.fontSize[2],
          },
        },
      },
      "3": {
        fontSize: theme.fontSize[3],
        letterSpacing: theme.letterSpacing[3],
        lineHeight: theme.lineHeight[3],
        paddingLeft: theme.space[4],
        paddingRight: theme.space[4],
        height: theme.space[7],
        selectors: {
          "&:-webkit-autofill::first-line": {
            fontSize: theme.fontSize[3],
          },
        },
      },
    },
    /**
     * @default false
     */
    fullWidth: {
      true: {
        width: "100%",
      },
    },
  },
  defaultVariants: {
    size: "2",
    fullWidth: false,
  },
});

export type InputVariants = NonNullable<HomemadeRecipeVariants<typeof input>>;

export const slotLeft = homemadeRecipe({
  base: {
    display: "flex",
    flexShrink: 0,

    selectors: {
      [`${textField.classNames.base}[data-disabled] &`]: {
        pointerEvents: "none",
      },
    },
  },

  variants: {
    /** @default 2 */
    size: {
      "1": {
        marginLeft: theme.space[1],
      },
      "2": {
        marginLeft: theme.space[2],
      },
      "3": {
        marginLeft: theme.space[3],
      },
    },
  },
  defaultVariants: {
    size: "2",
  },
});

export const slotRight = homemadeRecipe({
  base: {
    display: "flex",
    flexShrink: 0,

    selectors: {
      [`${textField.classNames.base}[data-disabled] &`]: {
        pointerEvents: "none",
      },
    },
  },

  variants: {
    /** @default 2 */
    size: {
      "1": {
        marginRight: theme.space[1],
      },
      "2": {
        marginRight: theme.space[2],
      },
      "3": {
        marginRight: theme.space[3],
      },
    },
  },
  defaultVariants: {
    size: "2",
  },
});
