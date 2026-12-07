import { cn } from "@/lib/utils";
import type { ElementType, HTMLAttributes } from "react";

type TextVariant =
  | "h1"
  | "h2"
  | "h3"
  | "body"
  | "small"
  | "muted"
  | "label";

type TextSize = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
type TextWeight = "normal" | "medium" | "semibold" | "bold";

interface TextProps extends HTMLAttributes<HTMLElement> {
  variant?: TextVariant;
  as?: ElementType;
  size?: TextSize;
  weight?: TextWeight;
}

const variantStyles: Record<TextVariant, string> = {
  h1: "text-2xl font-bold tracking-tight text-slate-900",
  h2: "text-xl font-semibold tracking-tight",
  h3: "text-base font-semibold text-slate-900",
  body: "text-sm font-normal text-slate-700",
  small: "text-xs font-normal text-slate-600",
  muted: "text-sm text-slate-500",
  label: "text-sm font-medium text-slate-700",
};

const sizeStyles: Record<TextSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "!text-2xl",
  "3xl": "!text-3xl sm:!text-4xl",
  "4xl": "text-4xl",
};

const weightStyles: Record<TextWeight, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

const defaultElements: Record<TextVariant, ElementType> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  body: "p",
  small: "span",
  muted: "p",
  label: "label",
};

export function Text({
  variant = "body",
  as,
  size,
  weight,
  className,
  children,
  ...props
}: TextProps) {
  const Component = as ?? defaultElements[variant];

  return (
    <Component
      className={cn(
        variantStyles[variant],
        size && sizeStyles[size],
        weight && weightStyles[weight],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
