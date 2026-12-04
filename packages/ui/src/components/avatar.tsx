import { AvatarVariants, avatar, avatarImage } from "@/theme/styles/avatar.css";
import { extractVariantsFromProps } from "@/utils/extract-variants";
import { mergeClasses } from "@/utils/merge-classes";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import React from "react";
import { Text } from "./text";

export type AvatarProps = AvatarPrimitive.AvatarProps &
  AvatarVariants & {
    alt?: string;
    /**
     * fallback text if there is no image
     * @example "TK"
     */
    fallback?: React.ReactNode;
    src?: string;
  };

/**
 * Profile picture, user initials or fallback icon
 *
 * ```tsx
 * import { Avatar } from "@nayhoo/ui/avatar"
 * ```
 *
 * @see https://nayhoo.github.io/ui/?path=/docs/components-avatar
 */
export const Avatar = ({
  alt,
  className,
  fallback,
  src,
  ...props
}: AvatarProps) => {
  const [variants, rest] = extractVariantsFromProps(
    props,
    ...avatar.variants(),
  );

  return (
    <AvatarPrimitive.Avatar
      {...rest}
      className={mergeClasses(avatar(variants), className)}
    >
      <AvatarPrimitive.AvatarImage
        alt={alt}
        className={avatarImage}
        src={src}
      />

      <AvatarPrimitive.AvatarFallback asChild delayMs={600}>
        <Text size={variants.size}>{fallback}</Text>
      </AvatarPrimitive.AvatarFallback>
    </AvatarPrimitive.Avatar>
  );
};
