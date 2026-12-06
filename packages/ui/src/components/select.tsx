import {
  menuContent,
  MenuContentVariants,
  menuItem,
  menuLabel,
  menuSeparator,
} from "@/theme/styles/menu.css";
import { overlay } from "@/theme/styles/overlay.css";
import {
  itemIndicator,
  scrollButton,
  selectTrigger,
  SelectTriggerVariants,
} from "@/theme/styles/select.css";
import { mergeClasses } from "@/utils/merge-classes";
import * as SelectPrimitive from "@radix-ui/react-select";

export type SelectProps = SelectPrimitive.SelectProps;

/**
 * Displays a list of options for the user to pick from, triggered by a button
 *
 * ```tsx
 * import { Select } from "@nayhoo/ui/select"
 * ```
 *
 * @example
 * <Select>
    <Select.Trigger>
      <Select.Value placeholder="Select an item" />
    </Select.Trigger>
    <Select.Content>
      <Select.Group>
        <Select.Label>Fruits</Select.Label>
        <Select.Item value="apple">Apple</Select.Item>
        <Select.Item value="banana">Banana</Select.Item>
        <Select.Item value="blueberry">Blueberry</Select.Item>
        <Select.Item value="grapes">Grapes</Select.Item>
        <Select.Item value="pineapple">Pineapple</Select.Item>
      </Select.Group>

      <Select.Separator />

      <Select.Group>
        <Select.Label>Vegetables</Select.Label>
        <Select.Item value="aubergine">Aubergine</Select.Item>
        <Select.Item value="broccoli">Broccoli</Select.Item>
        <Select.Item value="carrot" disabled>
          Carrot
        </Select.Item>
        <Select.Item value="courgette">Courgette</Select.Item>
        <Select.Item value="leek">Leek</Select.Item>
      </Select.Group>
    </Select.Content>
  </Select>
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-select
 */
const Select = (props: SelectProps) => <SelectPrimitive.Root {...props} />;

export type SelectTriggerProps = SelectPrimitive.SelectTriggerProps &
  SelectTriggerVariants;

const SelectTrigger = ({
  children,
  className,
  size,
  variant,
  ...props
}: SelectTriggerProps) => {
  return (
    <SelectPrimitive.Trigger
      {...props}
      asChild
      className={mergeClasses(selectTrigger({ size, variant }), className)}
    >
      <SelectPrimitive.Icon>
        {children}

        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          ></path>
        </svg>
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
};

export type SelectValueProps = SelectPrimitive.SelectValueProps;

const SelectValue = (props: SelectValueProps) => (
  <SelectPrimitive.Value {...props} />
);

export type SelectContentProps = SelectPrimitive.SelectContentProps &
  MenuContentVariants & { size?: "1" | "2" };

const SelectContent = ({
  children,
  className,
  onOverlay,
  size = "2",
  ...props
}: SelectContentProps) => {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        sideOffset={4}
        {...props}
        className={mergeClasses(menuContent({ onOverlay }), overlay, className)}
        data-size={size}
      >
        <SelectPrimitive.ScrollUpButton className={scrollButton}>
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.13523 8.84197C3.3241 9.04343 3.64052 9.05363 3.84197 8.86477L7.5 5.43536L11.158 8.86477C11.3595 9.05363 11.6759 9.04343 11.8648 8.84197C12.0536 8.64051 12.0434 8.32409 11.842 8.13523L7.84197 4.38523C7.64964 4.20492 7.35036 4.20492 7.15803 4.38523L3.15803 8.13523C2.95657 8.32409 2.94637 8.64051 3.13523 8.84197Z"
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
            ></path>
          </svg>
        </SelectPrimitive.ScrollUpButton>

        <SelectPrimitive.Viewport>{children}</SelectPrimitive.Viewport>

        <SelectPrimitive.ScrollDownButton className={scrollButton}>
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
            ></path>
          </svg>
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
};

export type SelectItemProps = SelectPrimitive.SelectItemProps;

const SelectItem = ({ children, className, ...props }: SelectItemProps) => {
  return (
    <SelectPrimitive.Item
      {...props}
      className={mergeClasses(menuItem, className)}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>

      <SelectPrimitive.ItemIndicator className={itemIndicator}>
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.4669 3.72684C11.7558 3.91574 11.8369 4.30308 11.648 4.59198L7.39799 11.092C7.29783 11.2452 7.13556 11.3467 6.95402 11.3699C6.77247 11.3931 6.58989 11.3355 6.45446 11.2124L3.70446 8.71241C3.44905 8.48022 3.43023 8.08494 3.66242 7.82953C3.89461 7.57412 4.28989 7.55529 4.5453 7.78749L6.75292 9.79441L10.6018 3.90792C10.7907 3.61902 11.178 3.53795 11.4669 3.72684Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          ></path>
        </svg>
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
};

export type SelectGroupProps = SelectPrimitive.SelectGroupProps;

const SelectGroup = (props: SelectGroupProps) => (
  <SelectPrimitive.Group {...props} />
);

export type SelectLabelProps = SelectPrimitive.SelectLabelProps;

const SelectLabel = ({ className, ...props }: SelectLabelProps) => {
  return (
    <SelectPrimitive.Label
      {...props}
      className={mergeClasses(menuLabel, className)}
    />
  );
};

export type SelectSeparatorProps = SelectPrimitive.SelectSeparatorProps;

const SelectSeparator = ({ className, ...props }: SelectSeparatorProps) => {
  return (
    <SelectPrimitive.Separator
      {...props}
      className={mergeClasses(menuSeparator, className)}
    />
  );
};

Select.Content = SelectContent;
Select.Group = SelectGroup;
Select.Item = SelectItem;
Select.Label = SelectLabel;
Select.Separator = SelectSeparator;
Select.Trigger = SelectTrigger;
Select.Value = SelectValue;

export { Select };
