import {
  checkbox,
  checkboxIndicator,
  CheckboxVariants,
} from "@/theme/styles/checkbox.css";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";

export type CheckboxProps = CheckboxPrimitive.CheckboxProps & CheckboxVariants;

/**
 * A control that allows the user to toggle between checked and not checked
 *
 * ```tsx
 * import { Checkbox } from "@nayhoo/ui/checkbox"
 * ```
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-checkbox
 */
export const Checkbox = ({ className, ...props }: CheckboxProps) => {
  const [variants, rest] = extractVariantsFromProps(
    props,
    ...checkbox.variants(),
  );

  return (
    <CheckboxPrimitive.Root
      {...rest}
      className={mergeClasses(checkbox(variants), className)}
    >
      <CheckboxPrimitive.CheckboxIndicator>
        <CheckIcon className={checkboxIndicator({ size: variants.size })} />
      </CheckboxPrimitive.CheckboxIndicator>
    </CheckboxPrimitive.Root>
  );
};
