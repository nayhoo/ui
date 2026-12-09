import { Box } from "@/components/box";
import {
  radioGroup,
  radioGroupIndicator,
  radioGroupItem,
} from "@/theme/styles/radio-group.css";
import { mergeClasses } from "@/utils/merge-classes";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";

export type RadioGroupProps = RadioGroupPrimitive.RadioGroupProps & {
  /** @default "1" */
  size?: "1" | "2";
};

/**
 * A set of checkable buttons where no more than one of the buttons can be checked at a time
 *
 * ```tsx
 * import { RadioGroup } from "@nayhoo/ui/radio-group"
 * ```
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-radiogroup
 */
const RadioGroup = ({ className, size = "1", ...props }: RadioGroupProps) => {
  return (
    <RadioGroupPrimitive.Root
      {...props}
      className={mergeClasses(radioGroup, className)}
      data-size={size}
    />
  );
};

export type RadioGroupItemProps = RadioGroupPrimitive.RadioGroupItemProps;

const RadioGroupItem = ({ className, ...props }: RadioGroupItemProps) => {
  return (
    <Box align="center" display="flex" gap="2">
      <RadioGroupPrimitive.Item
        {...props}
        className={mergeClasses(radioGroupItem, className)}
      >
        <RadioGroupPrimitive.Indicator className={radioGroupIndicator} />
      </RadioGroupPrimitive.Item>
    </Box>
  );
};

RadioGroup.Item = RadioGroupItem;

export { RadioGroup };
