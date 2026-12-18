import React, { forwardRef } from "react";
import { themeConfig } from "@/config/theme.config";
import { cn } from "@/lib/utils";

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "2xl" | "full";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  as?: React.ElementType;
}

const sizeClasses: Record<ContainerSize, string> = {
  sm: "max-w-[var(--container-sm)]",
  md: "max-w-[var(--container-md)]",
  lg: "max-w-[var(--container-lg)]",
  xl: "max-w-[var(--container-xl)]",
  "2xl": "max-w-[var(--container-2xl)]",
  full: "max-w-full",
};

/** Shared page-width container aligned with LinkOnTap's layout gutters and breakpoints. */
export const Container = forwardRef<HTMLElement, ContainerProps>(
  ({ size = themeConfig.defaultContainerSize, as: Component = "div", children, className, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(
          "w-[var(--page-inset,92%)] mx-auto",
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Container.displayName = "Container";

export default Container;
