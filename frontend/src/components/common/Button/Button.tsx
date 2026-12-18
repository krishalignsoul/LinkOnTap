import React, { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { themeConfig } from "@/config/theme.config";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outlined" | "secondary" | "underline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-navy text-white border border-navy hover:bg-ink hover:border-ink",

  outlined:
    "bg-transparent text-navy border-2 border-navy hover:bg-ink hover:text-white hover:border-ink",

  secondary:
    "bg-white text-navy border border-navy/15 hover:bg-sky hover:text-ink hover:border-sky",

  underline:
    "bg-transparent text-navy border-0 border-b border-current !h-auto !px-0 pb-0.5 rounded-none hover:opacity-70 inline-flex",

  ghost:
    "bg-transparent text-navy border border-transparent hover:bg-paper",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs gap-2",
  md: "h-11 px-6 text-sm gap-2.5",
  lg: "h-12 px-8 text-base gap-3",
  xl: "h-14 px-10 text-base gap-3.5",
};

const spinnerSizes: Record<ButtonSize, string> = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
  xl: "size-5",
};

/** Shared button class generator used by both Button and ButtonLink. */
export function getButtonClassName({
  variant = themeConfig.defaultButtonVariant,
  size = themeConfig.defaultButtonSize,
  fullWidth = false,
  disabled = false,
  className,
}: ButtonStyleOptions = {}) {
  const isUnderline = variant === "underline";

  return cn(
    "inline-flex items-center justify-center font-extrabold tracking-tight transition-colors duration-200 ease-in-out cursor-pointer select-none rounded-full",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy",
    variantStyles[variant] || variantStyles.primary,
    !isUnderline && sizeStyles[size],
    fullWidth && "w-full",
    disabled && "opacity-50 cursor-not-allowed pointer-events-none",
    className
  );
}

/** Reusable LinkOnTap button supporting variants, sizes, icons, and loading state. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = themeConfig.defaultButtonVariant,
      size = themeConfig.defaultButtonSize,
      isLoading = false,
      loadingText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled = false,
      className,
      type = "button",
      ...props
    },
    ref
  ) => {
    const isInteractive = !disabled && !isLoading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={!isInteractive}
        aria-disabled={!isInteractive}
        aria-busy={isLoading}
        className={getButtonClassName({
          variant,
          size,
          fullWidth,
          disabled: !isInteractive,
          className,
        })}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 aria-hidden="true" className={cn("shrink-0 animate-spin", spinnerSizes[size])} />
            <span>{loadingText ?? children}</span>
          </>
        ) : (
          <>
            {leftIcon && (
              <span className="inline-flex shrink-0 items-center">{leftIcon}</span>
            )}
            {children && <span>{children}</span>}
            {rightIcon && (
              <span className="inline-flex shrink-0 items-center">{rightIcon}</span>
            )}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

/** Anchor element styled identically to Button so CTA links stay in sync with Button.tsx. */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  (
    {
      children,
      variant = themeConfig.defaultButtonVariant,
      size = themeConfig.defaultButtonSize,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <a
        ref={ref}
        className={getButtonClassName({ variant, size, fullWidth, className })}
        {...props}
      >
        {leftIcon && (
          <span className="inline-flex shrink-0 items-center">{leftIcon}</span>
        )}
        {children && <span>{children}</span>}
        {rightIcon && (
          <span className="inline-flex shrink-0 items-center">{rightIcon}</span>
        )}
      </a>
    );
  }
);

ButtonLink.displayName = "ButtonLink";

export default Button;
