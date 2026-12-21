import React from "react";
import Container, { type ContainerSize } from "@/components/common/Container/Container";
import { themeConfig } from "@/config/landingpanel/theme.config";
import { cn } from "@/lib/utils";

export type FooterVariant = "ivory" | "white" | "paper" | "navy";
export type FooterSize = "sm" | "md" | "lg";

export interface FooterSocialLink {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export interface FooterGroup {
  heading: string;
  links: readonly (readonly [label: string, url?: string])[];
}

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  variant?: FooterVariant;
  size?: FooterSize;
  brand?: React.ReactNode;
  tagline?: string;
  socialLinks?: readonly FooterSocialLink[];
  groups: readonly FooterGroup[];
  copyright: string;
  topBanner?: React.ReactNode;
  afterTagline?: React.ReactNode;
  aboutId?: string;
  containerSize?: ContainerSize;
}

const variantStyles: Record<
  FooterVariant,
  { root: string; heading: string; muted: string; divider: string; socialHover: string }
> = {
  ivory: {
    root: "bg-ivory text-ink [&_.brand]:text-navy",
    heading: "text-navy",
    muted: "text-navy",
    divider: "border-navy/12",
    socialHover: "text-navy hover:bg-paper",
  },
  white: {
    root: "bg-white text-ink [&_.brand]:text-navy",
    heading: "text-navy",
    muted: "text-navy",
    divider: "border-navy/12",
    socialHover: "text-navy hover:bg-ivory",
  },
  paper: {
    root: "bg-paper text-ink [&_.brand]:text-navy",
    heading: "text-navy",
    muted: "text-navy",
    divider: "border-navy/12",
    socialHover: "text-navy hover:bg-ivory",
  },
  navy: {
    root: "bg-navy text-paper [&_.brand]:text-paper",
    heading: "text-white",
    muted: "text-sky",
    divider: "border-white/15",
    socialHover: "text-paper hover:bg-white/10",
  },
};

const sizeStyles: Record<FooterSize, { columns: string; bottom: string }> = {
  sm: {
    columns: "py-9 gap-y-6 gap-x-3 min-[561px]:gap-6",
    bottom: "py-5 text-xs",
  },
  md: {
    columns: "py-10 min-[561px]:pt-[62px] min-[561px]:pb-[46px] gap-y-[26px] gap-x-3 min-[561px]:gap-8",
    bottom: "pt-6 pb-8 text-[length:var(--font-size-text-footer-bottom,13px)]",
  },
  lg: {
    columns: "py-16 min-[561px]:py-20 gap-y-8 gap-x-4 min-[561px]:gap-10",
    bottom: "py-8 text-sm",
  },
};

/** Shared site footer controlled via variant, size, and containerSize props. */
export function Footer({
  variant = themeConfig.defaultFooterVariant,
  size = themeConfig.defaultFooterSize,
  brand,
  tagline,
  socialLinks = [],
  groups,
  copyright,
  topBanner,
  afterTagline,
  aboutId = "about",
  containerSize = themeConfig.defaultContainerSize,
  className,
  ...props
}: FooterProps) {
  const styles = variantStyles[variant];
  const spacing = sizeStyles[size];

  return (
    <footer className={cn(styles.root, className)} {...props}>
      {topBanner}
      <Container
        size={containerSize}
        className={cn(
          "grid grid-cols-2 min-[561px]:grid-cols-[1fr_1fr_1.4fr] min-[941px]:grid-cols-[1.5fr_1fr_1fr_1.25fr] font-[family-name:var(--font-body)] text-[length:var(--font-size-text-footer,14px)] font-medium",
          spacing.columns,
          socialLinks.length > 0 && "pb-5 min-[561px]:pb-6"
        )}
      >
        <div
          id={aboutId}
          className="col-span-2 min-[561px]:col-span-full min-[941px]:col-span-1"
        >
          <div className="w-fit">{brand}</div>
          {tagline && (
            <p className="my-4 text-[length:var(--font-size-text-footer-tagline,15px)] max-w-none min-[941px]:max-w-[28ch]">
              {tagline}
            </p>
          )}
          {afterTagline}
        </div>
        {groups.map((group) => (
          <div
            key={group.heading}
            className="group last:col-span-2 min-[561px]:last:col-span-1"
          >
            <h3 className={cn("mb-[18px] text-base", styles.heading)}>
              {group.heading}
            </h3>
            <ul className="space-y-[13px] group-last:grid group-last:grid-cols-2 group-last:gap-x-3 group-last:gap-y-[13px] group-last:space-y-0 min-[561px]:group-last:block min-[561px]:group-last:space-y-[13px]">
              {group.links.map(([label, url]) => (
                <li key={label}>
                  {url ? (
                    <a href={url} className="hover:underline underline-offset-4">
                      {label}
                    </a>
                  ) : (
                    <span>
                      {label}{" "}
                      <small className={cn("block min-[561px]:inline text-[10px] whitespace-nowrap", styles.muted)}>
                        Coming soon
                      </small>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      {socialLinks.length > 0 && (
        <Container
          size={containerSize}
          className="flex justify-end pb-3"
        >
          <div className="flex items-center gap-1 -mr-2">
            {socialLinks.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={cn(
                  "grid size-[38px] place-items-center rounded-full transition-colors",
                  styles.socialHover
                )}
              >
                {icon}
              </a>
            ))}
          </div>
        </Container>
      )}
      <Container
        size={containerSize}
        className={cn("border-t", styles.divider, spacing.bottom)}
      >
        {copyright}
      </Container>
    </footer>
  );
}

export default Footer;
