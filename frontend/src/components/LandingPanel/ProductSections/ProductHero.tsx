import { ButtonLink } from "@/components/common/Button/Button";
import Container from "@/components/common/Container/Container";
import { HighlightedTextHero } from "@/components/common/HighlightedTextHero/HighlightedTextHero";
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
    <section className="bg-white py-10 sm:py-16" aria-label={content.badge}>
      <Container>
        <HighlightedTextHero
          badge={content.badge}
          accessibleHeadline={content.accessibleHeadline}
          topLines={content.topLines}
          highlightedText={content.highlightedText}
          bottomLines={content.bottomLines}
          actions={
            <div className="text-center">
              <p className="mx-auto max-w-[58ch] text-base leading-relaxed text-balance">{content.description}</p>
              <p className="mt-3 mb-7 text-sm font-semibold text-navy">{content.included}</p>
              <div className="flex flex-wrap justify-center gap-3 max-[960px]:[&_:is(a,button)]:h-11 max-[960px]:[&_:is(a,button)]:px-3 max-[960px]:[&_:is(a,button)]:text-xs">
                {content.download ? (
                  <DownloadApp label={content.download} />
                ) : (
                  <ButtonLink href="#materials" className="w-auto px-6">{content.order}</ButtonLink>
                )}
                <ButtonLink href={content.href ?? "#how-it-works"} variant="outlined" className="w-auto px-6">{content.howItWorks}</ButtonLink>
              </div>
            </div>
          }
          className="max-w-none py-14 sm:py-20"
        />
      </Container>
    </section>
  );
}
