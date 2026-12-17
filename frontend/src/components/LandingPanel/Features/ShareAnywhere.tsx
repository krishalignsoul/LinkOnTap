import { MarqueeLogoScroller } from "@/components/ui/marquee-logo-scroller";
import { sharing } from "@/constants/LandingPanel/Features/sharing";

export default function ShareAnywhere() {
  return (
    <div className="share-anywhere">
      <MarqueeLogoScroller
        title={sharing.title}
        description={sharing.description}
        logos={sharing.apps.map(({ Icon, ...app }) => ({
          ...app,
          icon: <Icon className={`share-${app.alt.toLowerCase()}`} />,
        }))}
      >
        <ul className="share-devices">
          {sharing.devices.map(({ Icon, title, description }) => (
            <li key={title}>
              <Icon size={26} aria-hidden />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </MarqueeLogoScroller>
    </div>
  );
}
