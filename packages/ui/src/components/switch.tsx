import {
  _switch,
  switchThumb,
  SwitchThumbVariants,
  SwitchVariants,
} from "@/theme/styles/switch.css";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import * as SwitchPrimitive from "@radix-ui/react-switch";

type SwitchThumbProps = SwitchPrimitive.SwitchThumbProps & SwitchThumbVariants;

const SwitchThumb = ({ className, ...props }: SwitchThumbProps) => {
  const [variants, rest] = extractVariantsFromProps(
    props,
    ...switchThumb.variants(),
  );

  return (
    <SwitchPrimitive.Thumb
      {...rest}
      className={mergeClasses(switchThumb(variants), className)}
    />
  );
};

export type SwitchProps = SwitchPrimitive.SwitchProps & SwitchVariants;

/**
 * An alternative control to `Checkbox` that allows the user to toggle between checked and not checked
 *
 * ```tsx
 * import { Switch } from "@nayhoo/ui/switch"
 * ```
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-switch
 */
export const Switch = ({ className, ...props }: SwitchProps) => {
  const [variants, rest] = extractVariantsFromProps(
    props,
    ..._switch.variants(),
  );

  return (
    <SwitchPrimitive.Root
      {...rest}
      className={mergeClasses(_switch(variants), className)}
    >
      <SwitchThumb size={variants.size} />
    </SwitchPrimitive.Root>
  );
};
