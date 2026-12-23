import { ArrowRight, CheckCircle2, Mail, MessageSquare } from "lucide-react";
import { ButtonLink } from "@/components/Button/Button";
import Container from "@/components/Container/Container";
import { siteConfig } from "@/config/landingpanel/site.config";
import { quickSupportRedirect } from "@/content/LandingPanel/Contact/quickSupportRedirect";

export default function QuickSupportRedirect() {
  return (
    <section
      aria-labelledby="quick-support-redirect-heading"
      className="bg-white pb-[clamp(56px,7vw,96px)]"
    >
      <div className="relative grid grid-cols-[1.15fr_0.85fr] items-center gap-8 overflow-hidden bg-paper px-[clamp(28px,5vw,72px)] py-[clamp(36px,5vw,60px)] max-[900px]:grid-cols-1 max-[900px]:gap-10">
        <Container>
          <div className="relative z-1 max-w-[520px]">
            <h2
              id="quick-support-redirect-heading"
              className="font-[family-name:var(--font-heading)] text-[length:var(--font-size-title-section-compact,clamp(28px,3.2vw,44px))] font-bold leading-[1.1] tracking-[-0.03em] text-navy text-balance"
            >
              {quickSupportRedirect.headline}
            </h2>
            <p className="mt-3 max-w-[44ch] font-[family-name:var(--font-description)] text-[length:var(--font-size-desc-lead,clamp(16px,1.2vw,18px))] leading-[1.55] text-ink/80">
              {quickSupportRedirect.description}
            </p>
            <ButtonLink
              variant="outlined"
              href={siteConfig.supportUrl}
              rightIcon={<ArrowRight size={16} aria-hidden="true" />}
              className="mt-7 no-underline"
            >
              {quickSupportRedirect.buttonLabel}
            </ButtonLink>
          </div>
        </Container>

        <div
          aria-hidden="true"
          className="relative mx-auto h-[220px] w-full max-w-[360px] max-[900px]:h-[200px]"
        >
          <div className="absolute top-0 right-2 w-[178px] rotate-6 rounded-2xl border border-navy/10 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold text-navy/70">
              <CheckCircle2 size={15} className="text-sky" />
              Quick Reply
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight text-navy">
              1 Day
            </p>
            <div className="mt-3 space-y-2">
              <div className="h-1.5 w-full rounded-full bg-paper">
                <div className="h-full w-4/5 rounded-full bg-navy/70" />
              </div>
              <div className="h-1.5 w-2/3 rounded-full bg-paper" />
            </div>
          </div>

          <div className="absolute top-7 left-2 w-[184px] -rotate-6 rounded-2xl border border-navy/10 bg-sky/20 p-4 shadow-md backdrop-blur-xs">
            <div className="flex items-center gap-2 text-xs font-semibold text-navy">
              <MessageSquare size={15} />
              Support Topic
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-navy px-2.5 py-1 text-[11px] font-semibold text-white">
                Scanning
              </span>
              <span className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-medium text-navy">
                QR Card
              </span>
              <span className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-medium text-navy">
                Privacy
              </span>
            </div>
          </div>

          <div className="absolute right-6 bottom-0 w-[196px] rotate-3 rounded-2xl border border-navy/10 bg-white p-4 shadow-lg">
            <div className="flex items-center gap-2 text-xs font-semibold text-navy/70">
              <Mail size={15} className="text-navy" />
              Support Team
            </div>
            <p className="mt-1.5 text-lg font-bold tracking-tight text-navy">
              Ready to help
            </p>
            <div className="mt-3 rounded-xl border border-navy/10 bg-paper/60 px-3 py-2 text-[11px] font-medium text-ink/80">
              Message received — reply within 1 working day.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
