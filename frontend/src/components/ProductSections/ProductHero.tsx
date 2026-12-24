import { ButtonLink } from "@/components/Button/Button";
import Container from "@/components/Container/Container";
import { HighlightedTextHero } from "@/components/HighlightedTextHero/HighlightedTextHero";
import DownloadApp from "./DownloadApp";

interface ProductHeroProps {
  content: {
    badge: string;
    accessibleHeadline: string;
    topLines: readonly string[];
    highlightedText: string;
    bottomLines: readonly string[];
    description: string;
    included: string;
    order?: string;
    download?: string;
    href?: string;
    howItWorks: string;
  };
}

export default function ProductHero({ content }: ProductHeroProps) {
  return (
    <section
      className="flex min-h-[calc(100svh-clamp(72px,5.6vw,94px))] flex-col justify-center bg-white py-10 sm:py-12 max-[760px]:min-h-[calc(100svh-66px)]"
      aria-label={content.badge}
    >
      <Container>
        <HighlightedTextHero
          //badge={content.badge}
          accessibleHeadline={content.accessibleHeadline}
          topLines={content.topLines}
          highlightedText={content.highlightedText}
          bottomLines={content.bottomLines}
          actions={
            <div className="text-center">
              <p className="mx-auto max-w-[58ch] text-description leading-relaxed text-balance">{content.description}</p>
              <p className="mt-3 mb-7 text-body font-semibold text-navy">{content.included}</p>
              <div className="flex flex-wrap justify-center gap-3 max-[960px]:[&_:is(a,button)]:h-11 max-[960px]:[&_:is(a,button)]:px-3 max-[960px]:[&_:is(a,button)]:text-caption">
                {content.download ? (
                  <DownloadApp label={content.download} />
                ) : (
                  <ButtonLink href="#materials" className="w-auto px-6">{content.order}</ButtonLink>
                )}
                <ButtonLink href={content.href ?? "#how-it-works"} variant="outlined" className="w-auto px-6">{content.howItWorks}</ButtonLink>
              </div>
            </div>
          }
          className="max-w-none py-6 sm:py-8"
        />
      </Container>
    </section>
  );
}
