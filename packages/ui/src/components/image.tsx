import { image } from "@/theme/styles/image.css";
import { mergeClasses } from "@/utils/merge-classes";

export type ImageProps = Omit<React.ComponentProps<"img">, "alt" | "src"> & {
  alt: string;
  src: string;
};

/**
 * Semantic image element
 *
 * ```tsx
 * import { Image } from "@nayhoo/ui/image"
 * ```
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-image
 */
export const Image = ({
  alt,
  className,
  loading = "lazy",
  src,
  ...props
}: ImageProps) => {
  return (
    <img
      alt={alt}
      loading={loading}
      src={src}
      {...props}
      className={mergeClasses(image, className)}
    />
  );
};
