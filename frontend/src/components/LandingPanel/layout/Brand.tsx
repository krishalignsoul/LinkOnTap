import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { siteConfig } from "@/config/landingpanel/site.config";

export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      className="brand flex items-center gap-[7px] max-[760px]:gap-[3px] font-[family-name:var(--font-heading)] text-[length:var(--font-size-title-brand,28px)] max-[760px]:text-[length:var(--font-size-title-brand-mobile,22px)] max-[360px]:text-[19px] font-black tracking-[-0.065em] text-paper [&_svg]:max-[760px]:w-[26px]"
      href={ROUTES.home}
      onClick={onClick}
    >
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" aria-hidden>
        <path d="M13 16l-6 6a6 6 0 0 0 9 9l6-6M23 20l6-6a6 6 0 0 0-9-9l-6 6M13 23l10-10"/>
      </svg>{siteConfig.name}
    </Link>
  );
}
