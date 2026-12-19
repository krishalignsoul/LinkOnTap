import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Logo {
  icon: ReactNode;
  alt: string;
  description: string;
}

interface MarqueeLogoScrollerProps extends ComponentPropsWithoutRef<"section"> {
  title: string;
  description: string;
  logos: readonly Logo[];
  speed?: "normal" | "slow" | "fast";
}

export const MarqueeLogoScroller = forwardRef<HTMLElement, MarqueeLogoScrollerProps>(
  function MarqueeLogoScroller(
    { title, description, logos, speed = "normal", children, className, ...props }, ref
  ) {
    return (
      <section
        ref={ref}
        aria-label={title}
        className={cn(
          "m-auto w-[92%] max-[960px]:portrait:w-[88%] max-[559px]:w-[88%] lg:w-[87%] overflow-hidden text-navy [--divider:color-mix(in_srgb,var(--color-navy)_14%,transparent)] [--inset:clamp(20px,3.5vw,48px)]",
          className
        )}
        {...props}
      >
        <div className="grid grid-cols-[1.25fr_1fr] items-center gap-[var(--inset)] border-b border-[var(--divider)] py-[var(--inset)] max-[820px]:grid-cols-1 max-[820px]:gap-[18px]">
          <h2 className="text-[length:var(--font-size-title-section-compact,clamp(30px,3.2vw,46px))] text-balance">
            {title}
          </h2>
          <p className="text-[length:var(--font-size-desc-lead,clamp(16px,1.25vw,18px))] leading-[1.55] text-ink/73">
            {description}
          </p>
        </div>
        <div
          className="logo-marquee-window my-[var(--inset)] overflow-hidden [mask-image:linear-gradient(to_right,transparent,var(--color-ink)_7%_93%,transparent)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky"
          tabIndex={0}
          role="group"
          aria-label="Sharing apps"
        >
          <div className="logo-marquee-track flex w-max" data-speed={speed}>
            {[0, 1].map(copy => (
              <ul key={copy} aria-hidden={copy === 1} className="flex gap-4 pr-4">
                {logos.map(({ icon, alt, description }) => (
                  <li key={alt} className="w-[clamp(230px,21vw,268px)] px-4 py-3 text-center [&_svg]:mx-auto [&_svg]:mb-[10px] [&_svg]:text-[48px]">
                    <span aria-hidden>{icon}</span>
                    <strong>{alt}</strong>
                    <p className="mt-[5px] text-[length:var(--font-size-desc-caption,14px)] leading-[1.55] text-ink/73 text-pretty">
                      {description}
                    </p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        {children}
      </section>
    );
  }
);
