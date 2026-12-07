import { Box } from "@/components/box";
import { IconButton } from "@/components/icon-button";
import { theme } from "@/theme";
import {
  dialogBody,
  dialogContent,
  DialogContentVariants,
  dialogFooter,
  dialogHeader,
  dialogOverlay,
} from "@/theme/styles/dialog.css";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Heading } from "./heading";
import { Text } from "./text";

type DialogProps = DialogPrimitive.DialogProps;

/**
 * Modal dialog window displayed above the page
 *
 * ```tsx
 * import { Dialog } from "@nayhoo/ui/dialog"
 * ```
 *
 * @example
 *  <Dialog>
 *    <Dialog.Trigger asChild>
 *      <Button>Open dialog</Button>
 *    </Dialog.Trigger>
 *
 *    <Dialog.Content>
 *      <Dialog.Header>
 *        <Dialog.Title>Title</Dialog.Title>
 *      </Dialog.Header>
 *
 *      <Dialog.Body>
 *        <Dialog.Description>Description</Dialog.Description>
 *      </Dialog.Body>
 *
 *      <Dialog.Footer>
 *        <Dialog.Close asChild>
 *          <Button>Cancel</Button>
 *        </Dialog.Close>
 *
 *        <Button sentiment="brand" variant="solid">
 *          Submit
 *        </Button>
 *      </Dialog.Footer>
 *    </Dialog.Content>
 *  </Dialog>
 *
 * @see https://ui.nayhoo.com/?path=/docs/components-dialog
 */
const Dialog = (props: DialogProps) => <DialogPrimitive.Root {...props} />;

export type DialogCloseProps = DialogPrimitive.DialogCloseProps;

const DialogClose = (props: DialogCloseProps) => (
  <DialogPrimitive.Close {...props} />
);

export type DialogContentProps = DialogPrimitive.DialogContentProps &
  DialogContentVariants;

const DialogContent = ({
  children,
  className,
  ...props
}: DialogContentProps) => {
  const [variants, rest] = extractVariantsFromProps(
    props,
    ...dialogContent.variants(),
  );

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className={dialogOverlay} />
      <DialogPrimitive.Content
        {...rest}
        className={mergeClasses(dialogContent(variants), className)}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
};

export type DialogDescriptionProps = DialogPrimitive.DialogDescriptionProps;

const DialogDescription = (props: DialogDescriptionProps) => {
  return (
    <Text asChild color="subtle">
      <DialogPrimitive.Description {...props} />
    </Text>
  );
};

export type DialogFooterProps = {
  children: React.ReactNode;
};

const DialogFooter = ({ children }: DialogFooterProps) => {
  return (
    <Box className={dialogFooter} display="flex" gap="2" justify="end">
      {children}
    </Box>
  );
};

export type DialogBodyProps = {
  children: React.ReactNode;
};

const DialogBody = ({ children }: DialogBodyProps) => {
  return (
    <Box className={dialogBody} direction="column" display="flex" gap="4">
      {children}
    </Box>
  );
};

export type DialogHeaderProps = {
  children: React.ReactNode;
};

const DialogHeader = ({ children }: DialogHeaderProps) => {
  return (
    <Box align="center" className={dialogHeader} display="flex" gap="2">
      {children}

      <DialogClose asChild>
        <IconButton
          aria-label="Close"
          style={{ marginLeft: "auto" }}
          variant="ghost"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z"
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
            ></path>
          </svg>
        </IconButton>
      </DialogClose>
    </Box>
  );
};

export type DialogTitleProps = DialogPrimitive.DialogTitleProps;

const DialogTitle = (props: DialogTitleProps) => {
  return (
    <Box style={{ marginLeft: theme.space[2] }}>
      <Heading as="h5" asChild>
        <DialogPrimitive.Title {...props} />
      </Heading>
    </Box>
  );
};

export type DialogTriggerProps = DialogPrimitive.DialogTriggerProps;

const DialogTrigger = (props: DialogTriggerProps) => (
  <DialogPrimitive.Trigger {...props} />
);

Dialog.Body = DialogBody;
Dialog.Close = DialogClose;
Dialog.Content = DialogContent;
Dialog.Description = DialogDescription;
Dialog.Footer = DialogFooter;
Dialog.Header = DialogHeader;
Dialog.Title = DialogTitle;
Dialog.Trigger = DialogTrigger;

export { Dialog };
