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
      <section ref={ref} aria-label={title} className={cn("logo-marquee", className)} {...props}>
        <div className="logo-marquee-intro">
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="logo-marquee-window" tabIndex={0} role="group" aria-label="Sharing apps">
          <div className="logo-marquee-track" data-speed={speed}>
            {[0, 1].map(copy => (
              <ul key={copy} aria-hidden={copy === 1}>
                {logos.map(({ icon, alt, description }) => (
                  <li key={alt}>
                    <span aria-hidden>{icon}</span>
                    <strong>{alt}</strong>
                    <p>{description}</p>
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
