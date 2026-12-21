"use client";

import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/common/Button/Button";
import Card from "@/components/common/Card/Card";
import Container from "@/components/common/Container/Container";
import { miniFAQ } from "@/content/LandingPanel/Home/miniFAQ";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface MiniFAQProps {
  heading?: string;
  questions?: readonly FAQItem[];
  supportLink?: string;
  supportUrl?: string;
  showButton?: boolean;
  id?: string;
}

export default function MiniFAQ({
  heading = miniFAQ.heading,
  questions = miniFAQ.questions,
  supportLink = miniFAQ.link,
  supportUrl = miniFAQ.supportUrl,
  showButton = true,
  id = "support",
}: MiniFAQProps) {
  const section = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>(questions[0]?.id ?? null);

  useEffect(() => {
    const root = section.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("faq-visible");
        observer.unobserve(entry.target);
      }
    });
    root.querySelectorAll(".faq-heading, .faq-item").forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={section}
      id={id}
      className="bg-white pt-[clamp(48px,5vw,80px)] pb-[clamp(56px,6vw,96px)]"
      aria-labelledby={`${id}-faq-title`}
    >
      <Container>
        <div className="faq-heading flex flex-nowrap items-center justify-between gap-3 sm:gap-6 max-[1023px]:gap-4">
          <h2
            id={`${id}-faq-title`}
            className="text-[length:var(--font-size-title-faq,clamp(32px,3.8vw,52px))] leading-[1.08] tracking-[-0.035em]"
          >
            {heading}
          </h2>
          {showButton && (
            <ButtonLink
              variant="secondary"
              href={supportUrl}
              className="no-underline shrink-0 ml-auto max-sm:!h-10 max-sm:!w-auto max-sm:!px-4 max-sm:!text-xs"
            >
              {supportLink}
            </ButtonLink>
          )}
        </div>
        <ul className="mt-16 grid gap-2 max-[639px]:mt-10">
          {questions.map(({ id: itemId, question, answer }) => {
            const expanded = open === itemId;
            return (
              <Card
                as="li"
                key={itemId}
                variant="ivory"
                size="none"
                width="full"
                radius="md"
                className="faq-item border border-navy/14 shadow-none transition-[border-color] duration-200 hover:border-sky [&:has([aria-expanded='true'])]:border-sky"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`faq-${id}-${itemId}`}
                    onClick={() => setOpen(expanded ? null : itemId)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 px-[28px] py-[26px] text-left text-[length:var(--font-size-title-faq-question,clamp(18px,1.8vw,22px))] leading-[1.3] font-semibold text-navy max-[639px]:gap-4 max-[639px]:px-5"
                  >
                    {question}
                    <span className="faq-icon relative size-4 shrink-0 text-navy" aria-hidden />
                  </button>
                </h3>
                <div id={`faq-${id}-${itemId}`} className="faq-answer" aria-hidden={!expanded}>
                  <div className="overflow-hidden">
                    <p className="px-[28px] pb-[28px] text-[length:var(--font-size-desc-faq,16px)] leading-[1.6] font-normal text-ink/75 max-[639px]:pr-[36px] max-[639px]:pl-5">
                      {answer}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
