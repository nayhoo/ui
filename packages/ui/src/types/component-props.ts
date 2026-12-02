export type ComponentProps<
  E extends React.ElementType,
  Variants = object,
> = Variants &
  React.ComponentProps<E> & {
    /** Changes the default rendered element for the one passed as a child, merging their props. */
    asChild?: boolean;
  };
