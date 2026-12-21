import { MarqueeLogoScroller } from "@/components/common/MarqueeLogoScroller/MarqueeLogoScroller";
import { sharing } from "@/content/LandingPanel/Features/sharing";

const brandColors: Record<string, string> = {
  whatsapp: "text-[#25d366]",
  instagram: "text-[#e1306c]",
  linkedin: "text-[#0a66c2]",
  facebook: "text-[#1877f2]",
  telegram: "text-[#229ed9]",
};

export default function ShareAnywhere() {
  return (
    <div className="bg-white pb-[clamp(32px,4vw,64px)]">
      <MarqueeLogoScroller
        title={sharing.title}
        description={sharing.description}
        logos={sharing.apps.map(({ Icon, ...app }) => ({
          ...app,
          icon: <Icon className={brandColors[app.alt.toLowerCase()] ?? ""} />,
        }))}
      >
        <ul className="grid grid-cols-2 gap-[var(--inset)] border-t border-[var(--divider)] py-[var(--inset)] max-[820px]:grid-cols-1 max-[820px]:gap-[18px]">
          {sharing.devices.map(({ Icon, title, description }) => (
            <li key={title} className="flex gap-[14px] [&_svg]:shrink-0">
              <Icon size={26} aria-hidden />
              <div>
                <h3>{title}</h3>
                <p className="mt-[5px] text-[length:var(--font-size-desc-caption,14px)] text-pretty">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </MarqueeLogoScroller>
    </div>
  );
}
