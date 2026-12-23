import React, { forwardRef } from "react";
import { themeConfig } from "@/config/landingpanel/theme.config";
import { cn } from "@/lib/utils";

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "2xl" | "full";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  as?: React.ElementType;
}

const sizeClasses: Record<ContainerSize, string> = {
  sm: "max-w-[640px]",
  md: "max-w-[960px]",
  lg: "max-w-[1220px]",
  xl: "max-w-[1440px]",
  "2xl": "max-w-[1600px]",
  full: "max-w-full",
};

/** Shared page-width container aligned with LinkOnTap's layout gutters and breakpoints. */
export const Container = forwardRef<HTMLElement, ContainerProps>(
  ({ size = themeConfig.defaultContainerSize, as: Component = "div", children, className, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(
          "w-[92%] max-[960px]:portrait:w-[88%] max-[559px]:w-[88%] lg:w-[87%] mx-auto",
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
