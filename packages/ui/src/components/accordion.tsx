import {
  accordion,
  accordionContent,
  accordionContentText,
  accordionHeader,
  accordionItem,
  accordionTrigger,
  chevron,
} from "@/theme/styles/accordion.css";
import { mergeClasses } from "@/utils/merge-classes";
import * as AccordionPrimitive from "@radix-ui/react-accordion";

export type AccordionProps = Omit<
  AccordionPrimitive.AccordionSingleProps,
  "type" // pinned to 'single'
>;

/**
 * A vertically stacked set of interactive headings that each reveal an associated section of content
 *
 * ```tsx
 * import { Accordion } from "@nayhoo/ui/accordion"
 * ```
 * 
 * @example
 * <Accordion>
    <Accordion.Item value="item-1">
      <Accordion.Trigger>What is an accordion?</Accordion.Trigger>
      <Accordion.Content>
        An accordion is a vertically stacked set of interactive headings that each
        contain a title, content snippet, or thumbnail representing a section of
        content. The headings function as controls that enable users to reveal or
        hide their associated sections of content.
      </Accordion.Content>
    </Accordion.Item>
  </Accordion>;
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-accordion
 */
const Accordion = ({ className, ...props }: AccordionProps) => (
  <AccordionPrimitive.Root
    {...props}
    className={mergeClasses(accordion, className)}
    type="single"
  />
);

export type AccordionContentProps = AccordionPrimitive.AccordionContentProps;

const AccordionContent = ({
  children,
  className,
  ...props
}: AccordionPrimitive.AccordionContentProps) => (
  <AccordionPrimitive.Content
    {...props}
    className={mergeClasses(accordionContent, className)}
  >
    <div className={accordionContentText}>{children}</div>
  </AccordionPrimitive.Content>
);

export type AccordionItemProps = AccordionPrimitive.AccordionItemProps;

const AccordionItem = ({
  className,
  ...props
}: AccordionPrimitive.AccordionItemProps) => (
  <AccordionPrimitive.Item
    {...props}
    className={mergeClasses(accordionItem, className)}
  />
);

export type AccordionTriggerProps = AccordionPrimitive.AccordionTriggerProps;

const AccordionTrigger = ({
  children,
  className,
  ...props
}: AccordionPrimitive.AccordionTriggerProps) => (
  <AccordionPrimitive.Header className={accordionHeader}>
    <AccordionPrimitive.Trigger
      {...props}
      className={mergeClasses(accordionTrigger, className)}
    >
      {children}

      <svg
        aria-hidden
        width="15"
        height="15"
        viewBox="0 0 15 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={chevron}
      >
        <path
          d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
        ></path>
      </svg>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
);

Accordion.Content = AccordionContent;
Accordion.Trigger = AccordionTrigger;
Accordion.Item = AccordionItem;

export { Accordion };
